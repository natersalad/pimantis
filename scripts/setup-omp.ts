import * as fs from 'node:fs/promises'
import * as path from 'node:path'
import * as os from 'node:os'
import { detectStockInstall, prepareRuntime } from './omp-runtime'

const MARKER = '# pimantis-managed-omp-v1'
const projectDir = path.resolve(import.meta.dir, '..')

export interface InstallState {
  version: 1
  stockLauncher: string
  binPath: string
  cacheDir: string
  patchPath: string
  projectDir: string
}

export async function readInstallState(file: string): Promise<InstallState> {
  const value: unknown = await Bun.file(file).json()
  if (!value || typeof value !== 'object' || !('version' in value) || value.version !== 1) {
    throw new Error(`Invalid Pimantis OMP installation state: ${file}`)
  }
  for (const key of ['stockLauncher', 'binPath', 'cacheDir', 'patchPath', 'projectDir']) {
    const field: unknown = (value as Record<string, unknown>)[key]
    if (typeof field !== 'string' || !path.isAbsolute(field)) throw new Error(`Invalid ${key} in ${file}`)
  }
  return value as InstallState
}

function quote(value: string): string {
  return `'${value.replace(/'/g, `'\\''`)}'`
}

export function launcherScript(state: InstallState, statePath: string, bunPath = process.execPath): string {
  const safeCwd = path.join(path.dirname(statePath), 'launch-cwd')
  return `#!/bin/sh
${MARKER}
set -eu
original_cwd=$PWD
cd ${quote(safeCwd)}
target=$(${quote(bunPath)} ${quote(path.join(state.projectDir, 'scripts', 'omp-launch.ts'))} ${quote(statePath)} "$@")
cd "$original_cwd"
if [ "$target" = stock ]; then
  PATH=${quote(path.dirname(state.stockLauncher))}:"$PATH"
  export PATH
  exec ${quote(state.stockLauncher)} "$@"
fi
exec "$target" "$@"
`
}

async function existingFile(file: string): Promise<string | undefined> {
  try {
    const stat = await fs.lstat(file)
    if (stat.isSymbolicLink()) return '' // Never replace someone else's symlink.
    return await Bun.file(file).text()
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return undefined
    throw error
  }
}

export async function installLauncher(state: InstallState, statePath: string): Promise<void> {
  const previous = await existingFile(state.binPath)
  if (previous !== undefined && !previous.startsWith(`#!/bin/sh\n${MARKER}\n`)) {
    throw new Error(`Refusing to replace an unrelated launcher: ${state.binPath}`)
  }
  await fs.mkdir(path.join(path.dirname(statePath), 'launch-cwd'), { recursive: true })
  await fs.mkdir(path.dirname(state.binPath), { recursive: true })
  const text = launcherScript(state, statePath)
  if (previous === text) return
  const temporary = `${state.binPath}.pimantis-${crypto.randomUUID()}`
  try {
    await fs.writeFile(temporary, text, { flag: 'wx', mode: 0o755 })
    if (await existingFile(state.binPath) !== previous) throw new Error('OMP launcher changed during setup; nothing was replaced')
    await fs.rename(temporary, state.binPath)
  } finally {
    await fs.rm(temporary, { force: true })
  }
}

export async function uninstallLauncher(state: InstallState): Promise<void> {
  const contents = await existingFile(state.binPath)
  if (contents === undefined) return
  if (!contents.startsWith(`#!/bin/sh\n${MARKER}\n`)) {
    throw new Error(`Not removing an unrelated launcher: ${state.binPath}`)
  }
  await fs.unlink(state.binPath)
}

async function run(command: string[], cwd = projectDir, stockLauncher?: string): Promise<void> {
  const env = stockLauncher
    ? { ...process.env, PATH: `${path.dirname(stockLauncher)}${path.delimiter}${process.env.PATH ?? ''}` }
    : process.env
  const child = Bun.spawn(command, { cwd, env, stdin: 'inherit', stdout: 'inherit', stderr: 'inherit' })
  const code = await child.exited
  if (code !== 0) throw new Error(`${path.basename(command[0]!)} failed with exit ${code}`)
}

async function main(args: string[]): Promise<void> {
  let stateDir = process.env.PIMANTIS_OMP_STATE_DIR || path.join(process.env.XDG_DATA_HOME || path.join(os.homedir(), '.local', 'share'), 'pimantis', 'omp')
  let binPath: string | undefined
  let stockLauncher: string | undefined
  let uninstall = false
  for (let i = 0; i < args.length; i++) {
    const arg = args[i]
    if (arg === '--help' || arg === '-h') {
      console.log('Usage: bun run setup:omp [--stock /path/to/official/omp] [--bin /path/to/omp] [--state-dir /path] [--uninstall]\nInstalls a version-matched prompt-hook overlay; official OMP and its updater stay untouched.')
      return
    }
    if (arg === '--uninstall') { uninstall = true; continue }
    if (arg !== '--stock' && arg !== '--bin' && arg !== '--state-dir') throw new Error(`Unknown option: ${arg}`)
    const value = args[++i]
    if (!value || value.startsWith('--')) throw new Error(`${arg} requires a path`)
    if (arg === '--stock') stockLauncher = path.resolve(value)
    else if (arg === '--bin') binPath = path.resolve(value)
    else stateDir = path.resolve(value)
  }
  stateDir = path.resolve(stateDir)
  const statePath = path.join(stateDir, 'install.json')
  let previous: InstallState | undefined
  try { previous = await readInstallState(statePath) } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
  }
  if (uninstall) {
    if (!previous) throw new Error('No managed OMP installation was found')
    await uninstallLauncher(previous)
    console.log('Removed the Pimantis launcher. Normal omp now uses the official installation; settings and source work were kept.')
    return
  }
  binPath ??= previous?.binPath ?? path.join(os.homedir(), '.local', 'bin', 'omp')
  stockLauncher ??= previous?.stockLauncher ?? Bun.which('omp') ?? undefined
  if (!stockLauncher) throw new Error('Install official OMP first, then rerun setup')
  stockLauncher = path.resolve(stockLauncher)
  if (stockLauncher === binPath) throw new Error('Pass --stock with the official OMP launcher, not the managed launcher')
  // Validate ownership before building or changing settings.
  const existing = await existingFile(binPath)
  if (existing !== undefined && !existing.startsWith(`#!/bin/sh\n${MARKER}\n`)) throw new Error(`Refusing to replace an unrelated launcher: ${binPath}`)
  const install = await detectStockInstall(stockLauncher)
  const state: InstallState = {
    version: 1, stockLauncher, binPath,
    cacheDir: path.join(stateDir, 'runtimes'),
    patchPath: path.join(projectDir, 'patches', 'omp.patch'),
    projectDir,
  }
  await run([process.execPath, path.join(projectDir, 'scripts', 'build.ts')])
  const runtime = await prepareRuntime(install, state)
  await run([stockLauncher, 'plugin', 'link', projectDir], projectDir, stockLauncher)
  await run([path.join(runtime, 'scripts', 'omp'), 'config', 'set', 'extensionRenderers.assistantText', 'true'])
  await run([path.join(runtime, 'scripts', 'omp'), 'config', 'set', 'extensionRenderers.userMessages', 'true'])
  await fs.mkdir(stateDir, { recursive: true })
  const pending = path.join(stateDir, `install-${crypto.randomUUID()}.json`)
  try {
    await Bun.write(pending, `${JSON.stringify(state, null, 2)}\n`)
    await fs.rename(pending, statePath)
    await installLauncher(state, statePath)
  } finally {
    await fs.rm(pending, { force: true })
  }
  console.log(`Ready: ${binPath}\nOfficial OMP ${install.version} remains at ${stockLauncher}.\nUse omp normally; omp update uses the official updater.\nPrompt choices: /pimantis setup prompts\nUndo: bun run setup:omp --uninstall`)
}

if (import.meta.main) {
  main(process.argv.slice(2)).catch(error => {
    console.error(`Pimantis OMP setup: ${error instanceof Error ? error.message : String(error)}`)
    process.exitCode = 1
  })
}

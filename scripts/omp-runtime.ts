import { createHash } from 'node:crypto'
import { chmod, cp, mkdir, mkdtemp, readFile, realpath, rename, rm, stat, symlink, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'

export interface StockInstall {
  launcher: string
  packageDir: string
  modulesDir: string
  version: string
}

export interface RuntimeOptions {
  cacheDir: string
  patchPath: string
}

type PackageMetadata = { name?: string; version?: string; exports?: unknown }
const packageName = '@oh-my-pi/pi-coding-agent'
const requiredFiles = ['package.json', 'dist/cli.js', 'src/cli.ts', 'src/index.ts', 'src/cli-commands.ts', 'src/cli/profile-bootstrap.ts', 'scripts/omp', 'scripts/omp.ts']
const readyName = '.pimantis-ready.json'

async function assertLayout(packageDir: string): Promise<void> {
  for (const file of requiredFiles) {
    if (!(await stat(join(packageDir, file))).isFile()) throw new Error(`Missing OMP source file: ${file}`)
  }
}

export async function detectStockInstall(stockLauncher: string): Promise<StockInstall> {
  try {
    const launcher = await realpath(stockLauncher)
    if (basename(launcher) !== 'cli.js' || basename(dirname(launcher)) !== 'dist') {
      throw new Error('The launcher is not a published dist/cli.js installation')
    }
    const packageDir = dirname(dirname(launcher))
    const metadata: PackageMetadata = JSON.parse(await readFile(join(packageDir, 'package.json'), 'utf8'))
    if (metadata.name !== packageName || typeof metadata.version !== 'string' || !metadata.version) {
      throw new Error('Unexpected OMP package metadata')
    }
    await assertLayout(packageDir)
    let modulesDir = dirname(packageDir)
    while (basename(modulesDir) !== 'node_modules') {
      const parent = dirname(modulesDir)
      if (parent === modulesDir) throw new Error('No enclosing node_modules directory')
      modulesDir = parent
    }
    return { launcher: resolve(stockLauncher), packageDir, modulesDir, version: metadata.version }
  } catch (error) {
    throw new Error(`Cannot prepare Pimantis runtime: ${error instanceof Error ? error.message : error}. Install the official @oh-my-pi/pi-coding-agent npm package with its complete src/ and scripts/ layout; standalone binaries are not supported.`, { cause: error })
  }
}

export function resolveCommand(install: StockInstall, args: string[]): string {
  const require = createRequire(join(install.packageDir, 'package.json'))
  const bootstrap = require(join(install.packageDir, 'src/cli/profile-bootstrap.ts')) as {
    extractProfileFlags: (argv: readonly string[]) => { argv: string[] }
  }
  const commands = require(join(install.packageDir, 'src/cli-commands.ts')) as {
    resolveCliArgv: (argv: string[]) => { argv: string[] } | { error: string }
  }
  const resolved = commands.resolveCliArgv(bootstrap.extractProfileFlags([...args]).argv)
  if ('error' in resolved) throw new Error(resolved.error)
  if (!resolved.argv[0]) throw new Error('Official OMP parser returned no command')
  return resolved.argv[0]
}

async function gitApply(stage: string, patch: string, check: boolean): Promise<void> {
  const proc = Bun.spawn(['git', 'apply', ...(check ? ['--check'] : []), '-p3', '-'], {
    cwd: stage,
    stdin: new TextEncoder().encode(patch),
    stdout: 'pipe',
    stderr: 'pipe',
    env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null' },
  })
  const [code, , stderr] = await Promise.all([proc.exited, new Response(proc.stdout).text(), new Response(proc.stderr).text()])
  if (code !== 0) throw new Error(`OMP runtime patch ${check ? 'compatibility check' : 'application'} failed: ${stderr.trim()}`)
}

async function preflight(stage: string, version: string): Promise<void> {
  const cwd = await mkdtemp(join(tmpdir(), 'pimantis-omp-preflight-'))
  try {
    const proc = Bun.spawn([join(stage, 'scripts/omp'), '--version'], {
      cwd, stdin: 'ignore', stdout: 'pipe', stderr: 'pipe',
      env: { ...process.env, OMP_DEV_LAUNCH_DIR: cwd, PI_TIMING: '', OMP_JITDUMP: '', OMP_LAUNCH_CWD: cwd },
    })
    const timer = setTimeout(() => proc.kill('SIGKILL'), 30_000)
    try {
      const [code, stdout, stderr] = await Promise.all([proc.exited, new Response(proc.stdout).text(), new Response(proc.stderr).text()])
      const reportedVersion = stdout.trim()
      if (code !== 0 || (reportedVersion !== version && reportedVersion !== `omp/${version}`)) {
        throw new Error(`OMP runtime preflight failed (expected ${version}, exit ${code}): ${stdout.trim()} ${stderr.trim()}`)
      }
    } finally {
      clearTimeout(timer)
    }
  } finally {
    await rm(cwd, { recursive: true, force: true })
  }
}

export async function prepareRuntime(install: StockInstall, options: RuntimeOptions): Promise<string> {
  const packageDir = await realpath(install.packageDir)
  const modulesDir = await realpath(install.modulesDir)
  const patchBytes = await readFile(options.patchPath)
  const patchHash = createHash('sha256').update(patchBytes).digest('hex')
  const identity = JSON.stringify({ schema: 1, version: install.version, packageDir, modulesDir, patchHash })
  const key = `${install.version.replace(/[^a-zA-Z0-9._-]/g, '_')}-${createHash('sha256').update(identity).digest('hex')}`
  const cacheDir = resolve(options.cacheDir)
  const destination = join(cacheDir, key)
  const isReady = async (): Promise<boolean> => {
    try {
      if (await readFile(join(destination, readyName), 'utf8') !== identity) return false
      await assertLayout(destination)
      const metadata: PackageMetadata = JSON.parse(await readFile(join(destination, 'package.json'), 'utf8'))
      return metadata.version === install.version && metadata.name === packageName &&
        await realpath(join(destination, 'node_modules')) === modulesDir
    } catch { return false }
  }
  if (await isReady()) return destination
  await mkdir(cacheDir, { recursive: true })
  const stage = await mkdtemp(join(cacheDir, `.stage-${key}-`))
  try {
    await assertLayout(packageDir)
    const metadata: PackageMetadata = JSON.parse(await readFile(join(packageDir, 'package.json'), 'utf8'))
    if (metadata.name !== packageName || metadata.version !== install.version) throw new Error('Official OMP installation changed during runtime preparation; retry')
    // Keep this package's own metadata/exports and source in the same scope. In
    // particular, self-imports must resolve here, never via stock node_modules.
    await cp(packageDir, stage, { recursive: true, filter: source => basename(source) !== 'node_modules' && basename(source) !== readyName })
    await symlink(modulesDir, join(stage, 'node_modules'), 'dir')
    await gitApply(stage, patchBytes.toString('utf8'), true)
    await gitApply(stage, patchBytes.toString('utf8'), false)
    await assertLayout(stage)
    await chmod(join(stage, 'scripts/omp'), (await stat(join(stage, 'scripts/omp'))).mode | 0o111)
    await preflight(stage, install.version)
    await writeFile(join(stage, readyName), identity, { flag: 'wx' })
    try {
      await rename(stage, destination)
    } catch (error) {
      // Independent preparations can race. Only a fully validated winner is
      // reusable; an invalid cache is never used as a stale fallback.
      if (!(await isReady())) throw error
    }
    if (!(await isReady())) throw new Error('Finalized OMP runtime cache failed validation')
    return destination
  } finally {
    await rm(stage, { recursive: true, force: true })
  }
}

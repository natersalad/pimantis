import { afterEach, expect, test } from 'bun:test'
import * as fs from 'node:fs/promises'
import * as path from 'node:path'
import * as os from 'node:os'
import { installLauncher, launcherScript, readInstallState, uninstallLauncher, type InstallState } from '../scripts/setup-omp'

const directories: string[] = []
afterEach(async () => {
  await Promise.all(directories.splice(0).map(dir => fs.rm(dir, { recursive: true, force: true })))
})

async function fixture() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "pimantis-setup-' "))
  directories.push(root)
  const state: InstallState = {
    version: 1, stockLauncher: path.join(root, 'official', 'omp'),
    binPath: path.join(root, 'bin', 'omp'), cacheDir: path.join(root, 'runtimes'),
    patchPath: path.join(root, 'hook.patch'), projectDir: path.join(root, 'project'),
  }
  const statePath = path.join(root, 'state', 'install.json')
  await fs.mkdir(path.dirname(state.stockLauncher), { recursive: true })
  await fs.mkdir(path.join(state.projectDir, 'scripts'), { recursive: true })
  return { root, state, statePath }
}

test('installation is repeatable, executable, and reversible without deleting state or stock', async () => {
  const { state, statePath } = await fixture()
  await Bun.write(state.stockLauncher, 'official installation')
  await Bun.write(statePath, JSON.stringify(state))
  await installLauncher(state, statePath)
  const first = await Bun.file(state.binPath).text()
  expect(first).toBe(launcherScript(state, statePath))
  expect((await fs.stat(state.binPath)).mode & 0o111).toBe(0o111)
  await installLauncher(state, statePath)
  expect(await Bun.file(state.binPath).text()).toBe(first)
  expect(await readInstallState(statePath)).toEqual(state)
  await uninstallLauncher(state)
  await uninstallLauncher(state)
  expect(await Bun.file(state.binPath).exists()).toBe(false)
  expect(await Bun.file(state.stockLauncher).text()).toBe('official installation')
  expect(await Bun.file(statePath).exists()).toBe(true)
})

test('installation and removal refuse unrelated files and symlinks', async () => {
  const { state, statePath } = await fixture()
  await Bun.write(state.binPath, '#!/bin/sh\necho personal launcher\n')
  await expect(installLauncher(state, statePath)).rejects.toThrow('unrelated launcher')
  await expect(uninstallLauncher(state)).rejects.toThrow('unrelated launcher')
  expect(await Bun.file(state.binPath).text()).toContain('personal launcher')
  await fs.unlink(state.binPath)
  await Bun.write(state.stockLauncher, 'keep me')
  await fs.symlink(state.stockLauncher, state.binPath)
  await expect(installLauncher(state, statePath)).rejects.toThrow('unrelated launcher')
  await expect(uninstallLauncher(state)).rejects.toThrow('unrelated launcher')
  expect(await fs.readlink(state.binPath)).toBe(state.stockLauncher)
})

test('state validation refuses malformed or relative launcher paths', async () => {
  const { state, statePath } = await fixture()
  for (const bad of [{}, { ...state, version: 2 }, { ...state, stockLauncher: './omp' }]) {
    await Bun.write(statePath, JSON.stringify(bad))
    await expect(readInstallState(statePath)).rejects.toThrow('Invalid')
  }
})

test('wrapper preserves cwd, literal argv and exit status; only stock owns the update PATH', async () => {
  const { root, state, statePath } = await fixture()
  const runtimeLauncher = path.join(root, 'runtime', 'scripts', 'omp')
  const work = path.join(root, 'foreign project')
  await fs.mkdir(work)
  // A foreign Bun project must not execute its preload in the planner.
  await Bun.write(path.join(work, 'bunfig.toml'), 'preload = ["./must-not-run.ts"]\n')
  await Bun.write(path.join(work, 'must-not-run.ts'), 'throw new Error("FOREIGN PRELOAD EXECUTED")\n')
  const child = '#!/bin/sh\nprintf "%s\\n" "$PWD" "$(command -v omp)" "$@"\ncase "${1-}" in update) exit 23;; esac\n'
  await Bun.write(state.stockLauncher, child)
  await Bun.write(runtimeLauncher, child)
  await fs.chmod(state.stockLauncher, 0o755)
  await fs.chmod(runtimeLauncher, 0o755)
  await Bun.write(path.join(state.projectDir, 'scripts', 'omp-launch.ts'), `
    if (process.cwd() !== ${JSON.stringify(path.join(path.dirname(statePath), 'launch-cwd'))}) throw new Error('unsafe planner cwd')
    process.stdout.write(process.argv[3] === 'update' ? 'stock\\n' : ${JSON.stringify(runtimeLauncher + '\n')})
  `)
  await installLauncher(state, statePath)
  const argv = ['launch', 'spaces and tabs\there', '$HOME', '`no shell expansion`', '--', 'update']
  for (const args of [argv, ['update', '--check']]) {
    const proc = Bun.spawn([state.binPath, ...args], {
      cwd: work, env: { ...process.env, PATH: `${path.dirname(state.binPath)}:${process.env.PATH}` },
      stdout: 'pipe', stderr: 'pipe',
    })
    const [code, stdout, stderr] = await Promise.all([proc.exited, new Response(proc.stdout).text(), new Response(proc.stderr).text()])
    expect(stderr).toBe('')
    expect(stdout.trimEnd().split('\n')).toEqual([work, args[0] === 'update' ? state.stockLauncher : state.binPath, ...args])
    expect(code).toBe(args[0] === 'update' ? 23 : 0)
  }
})

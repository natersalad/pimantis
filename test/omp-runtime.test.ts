import { afterEach, expect, spyOn, test } from 'bun:test'
import { mkdir, mkdtemp, readFile, readdir, rm, stat, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { detectStockInstall, prepareRuntime, resolveCommand } from '../scripts/omp-runtime'
import { selectLauncher } from '../scripts/omp-launch'

const roots: string[] = []
afterEach(async () => { await Promise.all(roots.splice(0).map(root => rm(root, { recursive: true, force: true }))) })

async function fixture(version = '1.0.0', preflight = '') {
  const root = await mkdtemp(join(tmpdir(), 'pimantis-runtime-test-'))
  roots.push(root)
  const modulesDir = join(root, 'node_modules')
  const packageDir = join(modulesDir, '@oh-my-pi/pi-coding-agent')
  const files: Record<string, string> = {
    'package.json': JSON.stringify({ name: '@oh-my-pi/pi-coding-agent', version, type: 'module', exports: { '.': './src/index.ts', './marker': './src/marker.ts' } }),
    'dist/cli.js': '// stock compiled launcher\n',
    'dist/generated.json': '{"retained":true}\n',
    'src/cli.ts': '// synthetic source\n',
    'src/index.ts': 'export {}\n',
    'src/marker.ts': 'export const marker = "original"\n',
    'src/cli/profile-bootstrap.ts': 'export function extractProfileFlags(argv: string[]) { const i = argv.indexOf("--profile"); if (i < 0) return { argv }; if (!argv[i+1]) throw new Error("missing profile"); return { argv: [...argv.slice(0,i), ...argv.slice(i+2)] } }\n',
    'src/cli-commands.ts': 'export function resolveCliArgv(argv: string[]) { if (argv[0] === "bad") return {error:"bad command"}; return {argv: !argv.length || argv[0] === "--" || argv[0] === "--print" ? ["launch", ...argv] : argv} }\n',
    'scripts/omp.ts': '// preload\n',
    'scripts/omp': `#!/bin/sh\n[ "$#" = 1 ] && [ "$1" = --version ] || exit 9\n[ ! -f ./bunfig.toml ] || exit 10\n${preflight || `printf '%s\\n' '${version}'`}\n`,
    'node_modules/excluded.txt': 'must not be copied\n',
  }
  for (const [file, text] of Object.entries(files)) {
    await mkdir(join(packageDir, file, '..'), { recursive: true })
    await writeFile(join(packageDir, file), text)
  }
  const launcher = join(root, 'bin/omp')
  await mkdir(join(root, 'bin'))
  await symlink(join(packageDir, 'dist/cli.js'), launcher)
  const patchPath = join(root, 'runtime.patch')
  await writeFile(patchPath, 'diff --git a/packages/coding-agent/src/marker.ts b/packages/coding-agent/src/marker.ts\n--- a/packages/coding-agent/src/marker.ts\n+++ b/packages/coding-agent/src/marker.ts\n@@ -1 +1 @@\n-export const marker = "original"\n+export const marker = "patched"\n')
  return { root, packageDir, launcher, patchPath, cacheDir: join(root, 'cache'), install: await detectStockInstall(launcher) }
}

test('detects complete npm layout and preserves official launcher symlink ownership', async () => {
  const f = await fixture()
  expect(f.install.launcher).toBe(f.launcher)
  expect(f.install.packageDir).toBe(f.packageDir)
  expect(f.install.modulesDir).toBe(join(f.root, 'node_modules'))
  const binary = join(f.root, 'standalone')
  await writeFile(binary, 'binary')
  await expect(detectStockInstall(binary)).rejects.toThrow('standalone binaries are not supported')
  await rm(join(f.packageDir, 'scripts/omp.ts'))
  await expect(detectStockInstall(f.launcher)).rejects.toThrow('complete src/ and scripts/ layout')
})

test('patch cache is idempotent, retains generated assets and never edits official source', async () => {
  const f = await fixture()
  const runtime = await prepareRuntime(f.install, f)
  expect(await prepareRuntime(f.install, f)).toBe(runtime)
  expect(await readFile(join(runtime, 'src/marker.ts'), 'utf8')).toContain('patched')
  expect(await readFile(join(f.packageDir, 'src/marker.ts'), 'utf8')).toContain('original')
  expect(await readFile(join(runtime, 'dist/generated.json'), 'utf8')).toContain('retained')
  expect((await stat(join(runtime, 'scripts/omp'))).mode & 0o111).toBe(0o111)
  // The runtime retains its own package scope, including self-imports.
  await writeFile(join(runtime, 'src/probe.ts'), 'import { marker } from "@oh-my-pi/pi-coding-agent/marker"; console.log(marker)')
  const proc = Bun.spawn([process.execPath, join(runtime, 'src/probe.ts')], { cwd: f.root, stdout: 'pipe', stderr: 'pipe' })
  expect(await new Response(proc.stdout).text()).toBe('patched\n')
  expect(await proc.exited).toBe(0)
  expect((await readdir(f.cacheDir)).filter(name => name.startsWith('.stage-'))).toEqual([])
})

test('version and patch changes create independent caches; incompatible patch never falls back', async () => {
  const f = await fixture()
  const original = await prepareRuntime(f.install, f)
  const metadata = JSON.parse(await readFile(join(f.packageDir, 'package.json'), 'utf8'))
  metadata.version = '2.0.0'
  await writeFile(join(f.packageDir, 'package.json'), JSON.stringify(metadata))
  await writeFile(join(f.packageDir, 'scripts/omp'), '#!/bin/sh\nprintf "2.0.0\\n"\n')
  const nextInstall = await detectStockInstall(f.launcher)
  const next = await prepareRuntime(nextInstall, f)
  expect(next).not.toBe(original)
  await writeFile(f.patchPath, (await readFile(f.patchPath, 'utf8')).replace('"patched"', '"new patch"'))
  expect(await prepareRuntime(nextInstall, f)).not.toBe(next)
  await writeFile(f.patchPath, 'not a patch\n')
  await expect(prepareRuntime(nextInstall, f)).rejects.toThrow('compatibility check')
  expect(await readFile(join(f.packageDir, 'src/marker.ts'), 'utf8')).toContain('original')
  expect((await readdir(f.cacheDir)).filter(name => name.startsWith('.stage-'))).toEqual([])
})

test('concurrent preparations atomically reuse a validated winner', async () => {
  const f = await fixture()
  const results = await Promise.all(Array.from({ length: 4 }, () => prepareRuntime(f.install, f)))
  expect(new Set(results).size).toBe(1)
  expect(await readdir(f.cacheDir)).toHaveLength(1)
})

test('version preflight accepts the exact official omp/version format', async () => {
  const f = await fixture('1.0.0', 'printf "omp/1.0.0\\n"')
  const runtime = await prepareRuntime(f.install, f)
  expect(await prepareRuntime(f.install, f)).toBe(runtime)
})

test('failed version preflight removes staging and does not publish a cache', async () => {
  for (const action of ['printf "wrong-version\\n"', 'printf "omp/2.0.0\\n"', 'printf "prefix omp/1.0.0 suffix\\n"', 'exit 7']) {
    const f = await fixture('1.0.0', action)
    await expect(prepareRuntime(f.install, f)).rejects.toThrow('preflight failed')
    expect(await readdir(f.cacheDir)).toEqual([])
  }
})

test('invalid ready manifests cannot reuse an existing runtime', async () => {
  const f = await fixture()
  const runtime = await prepareRuntime(f.install, f)
  await writeFile(join(runtime, '.pimantis-ready.json'), '{}')
  await expect(prepareRuntime(f.install, f)).rejects.toThrow()
  expect((await readdir(f.cacheDir)).filter(name => name.startsWith('.stage-'))).toEqual([])
})

test('identical versions at different real package paths do not share a cache', async () => {
  const first = await fixture()
  const second = await fixture()
  const options = { cacheDir: first.cacheDir, patchPath: first.patchPath }
  expect(await prepareRuntime(first.install, options)).not.toBe(await prepareRuntime(second.install, options))
})

test('launcher keeps updates official and falls back visibly rather than using an old runtime', async () => {
  const previous = process.env.PIMANTIS_OMP_STOCK
  const warnings: string[] = []
  const stderr = spyOn(process.stderr, 'write').mockImplementation(chunk => { warnings.push(String(chunk)); return true })
  try {
    delete process.env.PIMANTIS_OMP_STOCK
    const f = await fixture()
    const state = {
      version: 1 as const, stockLauncher: f.launcher, binPath: join(f.root, 'wrapper/omp'),
      cacheDir: f.cacheDir, patchPath: f.patchPath, projectDir: f.root,
    }
    expect(await selectLauncher(state, ['update'])).toBe('stock')
    expect(await selectLauncher(state, ['--profile', 'work', 'update'])).toBe('stock')
    await expect(stat(f.cacheDir)).rejects.toThrow()
    const runtime = await prepareRuntime(f.install, f)
    const runtimeLauncher = join(runtime, 'scripts/omp')
    expect(await selectLauncher(state, [])).toBe(runtimeLauncher)
    expect(await selectLauncher(state, ['config', 'get'])).toBe(runtimeLauncher)
    expect(warnings).toEqual([])

    const metadata = JSON.parse(await readFile(join(f.packageDir, 'package.json'), 'utf8'))
    metadata.version = '2.0.0'
    await writeFile(join(f.packageDir, 'package.json'), JSON.stringify(metadata))
    await writeFile(join(f.packageDir, 'scripts/omp'), '#!/bin/sh\nprintf "2.0.0\\n"\n')
    await writeFile(f.patchPath, (await readFile(f.patchPath, 'utf8')).replace('-export const marker = "original"', '-export const marker = "incompatible"'))
    expect(await selectLauncher(state, [])).toBe('stock')
    expect(warnings.join('')).toContain('Pimantis prompt hook unavailable:')
    expect(warnings.join('')).toContain('compatibility check')
    expect(warnings.join('')).toContain('Using official OMP, not an older patched version.')
    expect((await readdir(f.cacheDir)).filter(name => name.startsWith('.stage-'))).toEqual([])
    expect(await readFile(join(runtime, 'src/marker.ts'), 'utf8')).toContain('patched')

    warnings.length = 0
    process.env.PIMANTIS_OMP_STOCK = '1'
    expect(await selectLauncher({ ...state, stockLauncher: join(f.root, 'missing/omp') }, [])).toBe('stock')
    expect(warnings).toEqual([])
  } finally {
    stderr.mockRestore()
    if (previous === undefined) delete process.env.PIMANTIS_OMP_STOCK
    else process.env.PIMANTIS_OMP_STOCK = previous
  }
})

test('routing uses installed parser contract and propagates errors', async () => {
  const f = await fixture()
  expect(resolveCommand(f.install, ['--profile', 'work', 'update'])).toBe('update')
  expect(resolveCommand(f.install, ['--', 'update'])).toBe('launch')
  expect(resolveCommand(f.install, ['--print', 'please update this'])).toBe('launch')
  expect(() => resolveCommand(f.install, ['bad'])).toThrow('bad command')
  expect(() => resolveCommand(f.install, ['--profile'])).toThrow('missing profile')
})

const officialLauncher = join(process.env.HOME || '', '.bun/bin/omp')
const officialAvailable = await Bun.file(officialLauncher).exists()
test.skipIf(!officialAvailable)('real installed parser handles profile, value flags, separators and literal update prompts', async () => {
  const install = await detectStockInstall(officialLauncher)
  for (const [args, command] of [
    [[], 'launch'],
    [['update'], 'update'],
    [['--profile', 'work', 'update'], 'update'],
    [['--model', 'update'], 'launch'],
    [['--cwd', '/tmp', 'update'], 'update'],
    [['--', 'update'], 'launch'],
    [['please update this'], 'launch'],
    [['launch', 'update'], 'launch'],
    [['--profile', 'work', 'config', 'get'], 'config'],
  ] as [string[], string][]) expect(resolveCommand(install, args)).toBe(command)
  expect(() => resolveCommand(install, ['marketplace', 'add', 'test'])).toThrow()
})

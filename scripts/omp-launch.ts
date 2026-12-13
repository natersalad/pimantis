import * as path from 'node:path'
import { readInstallState, type InstallState } from './setup-omp'
import { detectStockInstall, prepareRuntime, resolveCommand } from './omp-runtime'

/** Called before the shell execs OMP: never retries a running user command. */
export async function selectLauncher(state: InstallState, args: string[]): Promise<string> {
  if (process.env.PIMANTIS_OMP_STOCK === '1') return 'stock'
  try {
    const install = await detectStockInstall(state.stockLauncher)
    let command: string
    try { command = resolveCommand(install, args) } catch {
      // Let the official CLI explain invalid arguments, rather than rewriting them.
      return 'stock'
    }
    // In particular, update must run the installed updater, not a source copy.
    if (command !== 'launch' && command !== 'config') return 'stock'
    const runtime = await prepareRuntime(install, state)
    return path.join(runtime, 'scripts', 'omp')
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error)
    process.stderr.write(`Pimantis prompt hook unavailable: ${reason}\nUsing official OMP, not an older patched version. Rerun bun run setup:omp in ${state.projectDir} after reviewing the patch.\n`)
    return 'stock'
  }
}

if (import.meta.main) {
  const [statePath, ...args] = process.argv.slice(2)
  if (!statePath) {
    process.stderr.write('Missing Pimantis OMP installation state\n')
    process.exitCode = 1
  } else {
    readInstallState(statePath).then(state => selectLauncher(state, args)).then(target => {
      process.stdout.write(`${target}\n`)
    }).catch(error => {
      process.stderr.write(`Pimantis OMP launcher: ${error instanceof Error ? error.message : String(error)}\n`)
      process.exitCode = 1
    })
  }
}

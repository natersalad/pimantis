import { mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'

const root = resolve(import.meta.dir, '..')
mkdirSync(join(root, 'extensions'), { recursive: true })

// One bundle per host; each keeps its host's own packages external.
const targets = [
  { entry: 'extension.ts', out: 'pimantis.js', external: ['@earendil-works/pi-coding-agent', '@earendil-works/pi-tui'] },
  { entry: 'omp-extension.ts', out: 'pimantis-omp.js', external: ['@oh-my-pi/*'] },
]

for (const target of targets) {
  const result = await Bun.build({
    entrypoints: [join(root, 'src', target.entry)],
    outdir: join(root, 'extensions'),
    naming: target.out,
    target: 'node',
    format: 'esm',
    external: target.external,
    minify: false,
    sourcemap: 'linked',
  })

  if (!result.success) {
    for (const log of result.logs) console.error(log)
    process.exit(1)
  }
  console.log(`Built extensions/${target.out}`)
}

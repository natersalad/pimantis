import { mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'

const root = resolve(import.meta.dir, '..')
mkdirSync(join(root, 'extensions'), { recursive: true })

const result = await Bun.build({
  entrypoints: [join(root, 'src', 'extension.ts')],
  outdir: join(root, 'extensions'),
  naming: 'prismantis.js',
  target: 'node',
  format: 'esm',
  external: ['@earendil-works/pi-coding-agent', '@earendil-works/pi-tui'],
  minify: false,
  sourcemap: 'linked',
})

if (!result.success) {
  for (const log of result.logs) console.error(log)
  process.exit(1)
}
console.log('Built extensions/prismantis.js')

import { afterAll, beforeAll, beforeEach } from 'bun:test'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { stripVTControlCharacters } from 'node:util'
import { resetTermaid } from '../src/termaid'

// A stand-in termaid: sideways is 60 wide and 3 rows, top-down 12 wide and 7 rows.
export const dir = mkdtempSync(join(tmpdir(), 'pimantis-flowchart-'))
const fake = join(dir, 'termaid')
const SCRIPT = `#!/bin/sh
src=$(cat)
case "$src" in
  *BROKEN*) exit 1 ;;
  *LR*) printf '┌──────────┐                                    ┌──────────┐\\n│   Left   ├───────────────────────────────────►│  Right   │\\n└──────────┘                                    └──────────┘\\n' ;;
  *) printf '┌──────────┐\\n│   Top    │\\n└────┬─────┘\\n     │\\n     │\\n     ▼\\n┌──────────┐\\n│  Bottom  │\\n└──────────┘\\n' ;;
esac
`
const previous = process.env.PIMANTIS_TERMAID
export const use = (path: string) => {
  process.env.PIMANTIS_TERMAID = path
  resetTermaid()
}
/** Call at the top of a test file. */
export const useFakeTermaid = () => {
  beforeAll(() => {
    mkdirSync(dir, { recursive: true })
    writeFileSync(fake, SCRIPT, { mode: 0o755 })
  })
  beforeEach(() => use(fake))
  afterAll(() => {
    if (previous === undefined) delete process.env.PIMANTIS_TERMAID
    else process.env.PIMANTIS_TERMAID = previous
    resetTermaid()
    rmSync(dir, { recursive: true, force: true })
  })
}

export const FLOW = '```mermaid\nflowchart TD\nA[One] --> B[Two]\n```'
export const plain = (rows: string[]) => stripVTControlCharacters(rows.join('\n'))

// Flowcharts through termaid (https://github.com/fasouto/termaid), when it is installed.
// It runs once per diagram and width; the caller falls back to the built-in layout on null.
import { spawnSync } from 'node:child_process'
import { accessSync, constants } from 'node:fs'
import { homedir } from 'node:os'
import { delimiter, join } from 'node:path'
import { cells, widestLine } from './core/layout'

const TIMEOUT_MS = 3000
const MAX_CACHED = 400
const HEADER = /^(\s*(?:flowchart|graph)[ \t]+)(TD|TB|LR)\b/m

let command: string | null | undefined
const arts = new Map<string, string | null>()

const isExecutable = (path: string): boolean => {
  try {
    accessSync(path, constants.X_OK)
    return true
  } catch {
    return false
  }
}

const findCommand = (): string | null => {
  const configured = process.env.PIMANTIS_TERMAID
  if (configured !== undefined) return configured && isExecutable(configured) ? configured : null
  const dirs = [...(process.env.PATH ?? '').split(delimiter), join(homedir(), '.local', 'bin')]
  return dirs.filter(Boolean).map(dir => join(dir, 'termaid')).find(isExecutable) ?? null
}

export const hasTermaid = (): boolean => (command ??= findCommand()) !== null

/** Forget drawn flowcharts and look for termaid again. */
export const resetTermaid = (): void => {
  command = undefined
  arts.clear()
}

const VERTICAL = /^[ │┃┆]*$/
const RUNS_DOWN = /[│┃┆┬┳├┤┼╭╮┌┐]/

/** Drop rows that only carry vertical lines on from the row above. */
export const squashRows = (art: string): string => {
  const kept: string[][] = []
  for (const line of art.split('\n')) {
    const row = cells(line.trimEnd())
    const above = kept[kept.length - 1]
    const text = row.join('')
    if (above && text && VERTICAL.test(text) && row.every((ch, i) => ch === ' ' || RUNS_DOWN.test(above[i] ?? ''))) continue
    kept.push(row)
  }
  return kept.map(row => row.join('')).join('\n')
}

const run = (source: string, columns: number): string | null => {
  if (!hasTermaid()) return null
  const result = spawnSync(command!, ['--width', String(columns)], {
    input: source,
    encoding: 'utf8',
    timeout: TIMEOUT_MS,
    env: { ...process.env, PYTHONUTF8: '1' },
  })
  if (result.error) {
    // Missing or hanging: do not hold up every later diagram too.
    command = null
    return null
  }
  const art = result.stdout.replace(/^(?:[ \t]*\n)+/, '').trimEnd()
  return result.status === 0 && art ? squashRows(art) : null
}

/** The shortest of the sideways and top-down drawings that fits in `columns`; null when neither does. */
export const flowchartArt = (source: string, columns: number): string | null => {
  const key = `${columns}:${source}`
  const known = arts.get(key)
  if (known !== undefined) return known
  const turned = (direction: string) => source.replace(HEADER, `$1${direction}`)
  // BT and RL say something on purpose and stay as written.
  const sources = HEADER.test(source) ? [turned('LR'), turned('TD')] : [source]
  let best: string | null = null
  for (const candidate of sources) {
    const art = run(candidate, columns)
    if (art === null || widestLine(art) > columns) continue
    if (best === null || art.split('\n').length < best.split('\n').length) best = art
  }
  if (arts.size >= MAX_CACHED) arts.delete(arts.keys().next().value!)
  arts.set(key, best)
  return best
}

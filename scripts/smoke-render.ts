import { mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { buildStyle, DEFAULT_CONFIG } from '../src/config'
import { renderAssistantLines, renderUserLines } from '../src/renderer'
import { renderAnsiToPng } from './render-xterm.mjs'

const root = resolve(import.meta.dir, '..')
const outDir = join(root, 'cook', 'stills', 'smoke')
mkdirSync(outDir, { recursive: true })

const { style } = buildStyle({ ...DEFAULT_CONFIG, theme: 'tokyo-night' })

const promptLines = renderUserLines(
  'show the numbers in logs/hourly.csv as a table immediately followed by a bar chart of p95, with no text between them',
  style,
  106,
)

const md = `| hour_utc | p95_ms | rps | db_timeouts |
| --- | --- | --- | --- |
| 11:00 | 45 | 432 | 0 |
| 12:00 | 47 | 431 | 0 |
| 13:00 | 46 | 430 | 0 |
| 14:00 | 2029 | 429 | 14 |
| 15:00 | 2032 | 430 | 18 |
| 16:00 | 2007 | 428 | 15 |

\`\`\`chart
type: bar
title: p95 latency (ms) by hour (UTC)
labels: 11:00, 12:00, 13:00, 14:00, 15:00, 16:00
values: 45, 47, 46, 2029, 2032, 2007
\`\`\`
`

const replyLines = renderAssistantLines(md, style, 106)
const fullAnsi = [...promptLines, '', ...replyLines].join('\r\n')
const pngPath = join(outDir, 'S01-smoke.png')
renderAnsiToPng(fullAnsi, pngPath, { cols: 110, rows: 24, background: '#1a1b26', foreground: '#c0caf5' })
console.log('Rendered smoke still:', pngPath)

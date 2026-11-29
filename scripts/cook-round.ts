import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { buildStyle, DEFAULT_CONFIG, type PrismantisConfig } from '../src/config'
import { PRESET_BACKGROUNDS } from '../src/core/presets'
import { renderAssistantLines, renderUserLines } from '../src/renderer'
import { renderAnsiToPng } from './render-xterm.mjs'

const root = resolve(import.meta.dir, '..')
const roundArg = process.argv[2] || 'r01'
const stillsDir = join(root, 'cook', 'stills', roundArg)
const compareDir = join(root, 'cook', 'compare', roundArg)
mkdirSync(stillsDir, { recursive: true })
mkdirSync(compareDir, { recursive: true })

interface ShotSpec {
  id: string
  ref?: string
  theme: string
  bg: string
  fg: string
  cols: number
  rows: number
  prompt?: string
  markdown: string
  configOverrides?: Partial<PrismantisConfig>
  envOverrides?: Record<string, string>
}

const SHOTS: ShotSpec[] = [
  {
    id: 'S01',
    ref: 'R01-layout.png',
    theme: 'tokyo-night',
    bg: PRESET_BACKGROUNDS['tokyo-night'] || '#1a1b26',
    fg: '#c0caf5',
    cols: 112,
    rows: 22,
    prompt: 'show the numbers in logs/hourly.csv as a table immediately followed by a bar chart of p95, with no text between them',
    markdown: `| hour_utc | p95_ms | rps | db_timeouts |
| --- | --- | --- | --- |
| 11:00 | 45 | 432 | 0 |
| 12:00 | 47 | 431 | 0 |
| 13:00 | 46 | 430 | 0 |
| 14:00 | 2029 | 429 | 14 |
| 15:00 | 2032 | 430 | 18 |
| 16:00 | 2007 | 428 | 15 |

\`\`\`mermaid
xychart-beta
    title "p95 latency (ms) by hour (UTC)"
    x-axis ["11:00", "12:00", "13:00", "14:00", "15:00", "16:00"]
    bar [45, 47, 46, 2029, 2032, 2007]
\`\`\`
`,
  },
  {
    id: 'S02',
    ref: 'R03-tables.png',
    theme: 'gruvbox-dark',
    bg: PRESET_BACKGROUNDS['gruvbox-dark'] || '#282828',
    fg: '#ebdbb2',
    cols: 112,
    rows: 24,
    prompt: 'summarize ingest p95 and errors per hour from logs/hourly.csv in a table',
    markdown: `Ingest p95 and errors per hour, from logs/hourly.csv:

| Hour (UTC) | p95 (ms) | Errors (db_timeouts) |
| :--- | :--- | :--- |
| 11:00 | 45 | 0 |
| 12:00 | 47 | 0 |
| 13:00 | 46 | 0 |
| 14:00 | 2029 | 14 |
| 15:00 | 2032 | 18 |
| 16:00 | 2007 | 15 |

The file has no dedicated error column, so I used \`db_timeouts\` as the error count. p95 jumped from about 46 ms to about 2 s starting at 14:00 UTC, and the timeouts appear in the same hours.
`,
  },
  {
    id: 'S03',
    ref: 'R04-charts.png',
    theme: 'rose-pine',
    bg: PRESET_BACKGROUNDS['rose-pine'] || '#191724',
    fg: '#e0def4',
    cols: 112,
    rows: 24,
    prompt: 'chart ingest p95 per hour from logs/hourly.csv',
    markdown: `The file has six hourly rows. p95 sits around 45-47 ms from 11:00 to 13:00, then jumps to about 2 seconds from 14:00 to 16:00. Those same hours show database timeouts, rising from 0 to 14-18 per hour.

\`\`\`mermaid
xychart-beta
    title "Ingest p95 latency per hour (ms)"
    x-axis ["11:00", "12:00", "13:00", "14:00", "15:00", "16:00"]
    bar [45, 47, 46, 2029, 2032, 2007]
\`\`\`

| Hour (UTC) | p95 (ms) | RPS | DB timeouts |
| :--- | :--- | :--- | :--- |
| 11:00 | 45 | 432 | 0 |
| 12:00 | 47 | 431 | 0 |
| 13:00 | 46 | 430 | 0 |
| 14:00 | 2029 | 429 | 14 |
| 15:00 | 2032 | 430 | 18 |
| 16:00 | 2007 | 428 | 15 |

Throughput stayed flat at about 430 RPS, so the latency jump is not a traffic spike.
`,
  },
  {
    id: 'S04',
    ref: 'R05-diagrams.png',
    theme: 'catppuccin-mocha',
    bg: PRESET_BACKGROUNDS['catppuccin-mocha'] || '#1e1e2e',
    fg: '#cdd6f4',
    cols: 112,
    rows: 36,
    markdown: `\`\`\`mermaid
flowchart TD
  A["Tank sensor\\nposts every 10s\\n~430 rps total"] --> B["ingest\\nHTTP :8080"]
  B --> C["writeReading()\\nsrc/pool.ts\\npool.connect()"]
  C --> D["pool: max 4\\nacquire timeout 2000ms"]
  D -->|connection free| E["INSERT INTO readings"]
  D -.->|all 4 busy past 2s| F["timeout error\\nreading dropped"]
  E --> G["Postgres\\ntanks-db.internal"]
  G --> H["dashboard\\npolls readings"]
\`\`\`

### The path, step by step

1. **Sensor** posts (\`tank_id\`, \`temp_c\`, \`ph\`) to ingest every 10s.
2. **Ingest** receives the post. \`batch_size: 50\` is in the config but nothing in src/pool.ts uses it.
3. \`writeReading\` takes a connection from the pool. The pool is capped at \`pool_size: 4\` in config/prod.yaml.
`,
  },
  {
    id: 'S05',
    ref: 'R06-code.png',
    theme: 'solarized-dark',
    bg: PRESET_BACKGROUNDS['solarized-dark'] || '#002b36',
    fg: '#839496',
    cols: 112,
    rows: 32,
    markdown: `I read src/pool.ts, but this repo has no \`package.json\`, no test files, and no test runner config. The snippet is below.

\`\`\`typescript
import { Pool, PoolClient } from 'pg'
import { config } from './config'

export const pool = new Pool({
  host: config.ingest.db.host,
  max: config.ingest.db.pool_size,
  connectionTimeoutMillis: config.ingest.db.acquire_timeout_ms,
})

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export async function connectWithRetry(retries = 5, baseDelayMs = 100, maxDelayMs = 5_000): Promise<PoolClient> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await pool.connect()
    } catch (err) {
      if (attempt >= retries) throw err
      // exponential backoff with full jitter
      const cap = Math.min(maxDelayMs, baseDelayMs * 2 ** attempt)
      await sleep(Math.random() * cap)
    }
  }
}
\`\`\`

Notes:

- With the defaults, a failing connect is retried up to 5 times, waiting up to 100, 200, 400, 800, and 1600 ms.
- It retries on any error. Check \`err.code\` before the \`sleep\` if you only want transient failures.
`,
  },
  {
    id: 'S06',
    ref: 'R08-headings.png',
    theme: 'nord',
    bg: PRESET_BACKGROUNDS['nord'] || '#2e3440',
    fg: '#d8dee9',
    cols: 112,
    rows: 26,
    prompt: 'from logs/ and config/, write a short incident summary for the channel: a title, a warning callout and a follow-up checklist',
    markdown: `# Incident: Ingest DB pool cut to 4 causes timeouts and p95 spike

> [!WARNING]
> Since v2.3.1 (deployed 2026-10-09 14:00Z), ingest p95 has been about 2s instead of about 46ms, and DB connection acquires are timing out. Throughput is unchanged at about 430 rps. Likely cause: \`ingest.db.pool_size\` dropped from 32 to 4 in config/prod.yaml.

### Impact

- p95 latency: about 46ms before 14:00Z, about 2,000ms after
- DB timeouts: 14 / 18 / 15 per hour for 14:00, 15:00 and 16:00Z (47 total)

### Follow-up checklist

- [ ] Restore \`ingest.db.pool_size\` to 32 (or the size we agree on) and redeploy ingest
- [ ] Confirm p95 returns to about 45ms and \`db_timeouts\` returns to 0
- [ ] Add an alert on DB acquire timeouts and on p95 above a threshold
`,
  },
  {
    id: 'S07-noctalia-light',
    theme: 'terminal',
    bg: '#f5fafb',
    fg: '#171d1e',
    cols: 112,
    rows: 26,
    prompt: 'show Noctalia live light theme with alert, checklist, diagram, and bar chart',
    markdown: `> [!TIP]
> Colors come live from Noctalia's palette (~/.cache/noctalia/prismantis-colors.json) and follow wallpaper and light/dark switches.

### Task list

- [x] Tables, diagrams, and charts drawn in the terminal
- [x] Dynamic Noctalia light and dark theme wired
- [ ] Fallback to terminal ANSI colors when Noctalia is absent

\`\`\`mermaid
graph LR
  Reply --> Parse --> Draw --> Screen
\`\`\`

\`\`\`mermaid
xychart-beta
    title "Color options per group"
    x-axis ["text", "head", "num", "code", "diag"]
    bar [7, 3, 2, 6, 2]
\`\`\`
`,
  },
  {
    id: 'S08',
    ref: 'R12-figure.png',
    theme: 'catppuccin-mocha',
    bg: PRESET_BACKGROUNDS['catppuccin-mocha'] || '#1e1e2e',
    fg: '#cdd6f4',
    cols: 86,
    rows: 10,
    markdown: `\`\`\`figure
{dim:timeout at 10 s, handler books at 12 s, retry books again}
          {note:0 s}           {note:10 s}  {note:12 s}              {note:later}
          {accent:▏─────────────▏─────▏─────────────────▏}
Provider  {accent:██████████████}{warn:✗} timeout               {accent:█} retry
Handler   {ok:████████████████████} 200, nobody waits
Bookings  0                   {ok:1}                 {warn:2 twice}
\`\`\`
`,
  },
]

const sbsScript = '/home/nathanw/.gemini/config/skills/cook/scripts/side-by-side.mjs'
const pairs: string[] = []

for (const shot of SHOTS) {
  const cfg: PrismantisConfig = {
    ...DEFAULT_CONFIG,
    theme: shot.theme,
    ...(shot.configOverrides ?? {}),
  }
  const env = { ...process.env, ...(shot.envOverrides ?? {}) }
  const { style, noctalia } = buildStyle(cfg, root, env)
  const bg = noctalia?.background ?? shot.bg
  const fg = noctalia?.foreground ?? shot.fg

  const lines: string[] = []
  if (shot.prompt) {
    lines.push(...renderUserLines(shot.prompt, style, shot.cols - 4))
    lines.push('')
  }
  lines.push(...renderAssistantLines(shot.markdown, style, shot.cols - 4))

  const outPng = join(stillsDir, `${shot.id}.png`)
  const autoRows = Math.max(6, lines.length + 1)
  renderAnsiToPng(lines.join('\r\n'), outPng, {
    cols: shot.cols,
    rows: autoRows,
    background: bg,
    foreground: fg,
  })
  console.log(`Rendered ${shot.id} -> ${outPng}`)

  if (shot.ref) {
    const refPng = join(root, 'cook', 'refs', shot.ref)
    const pairPng = join(compareDir, `${shot.id}.png`)
    execFileSync('node', [sbsScript, '--out', pairPng, refPng, outPng], { stdio: 'inherit' })
    pairs.push(refPng, outPng)
  }
}

if (pairs.length > 0) {
  const allJpg = join(compareDir, 'all.jpg')
  execFileSync('node', [sbsScript, '--out', allJpg, ...pairs], { stdio: 'inherit' })
  console.log('Wrote combined comparison sheet:', allJpg)
}

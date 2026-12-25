// Shared by the Pi and OMP entries: `/pimantis set` choices, demo reply and argument completions.
import { ALL_THEMES } from './config'

export const PIMANTIS_SUBCOMMANDS = ['setup', 'demo', 'theme', 'set', 'status', 'refresh', 'on', 'off', 'reset'] as const

export function pimantisCompletions(prefix: string): Array<{ value: string; label: string }> | null {
  const parts = prefix.trimStart().split(/\s+/)
  if (parts.length <= 1) {
    return PIMANTIS_SUBCOMMANDS.filter((s) => s.startsWith(parts[0] ?? '')).map((s) => ({ value: s, label: s }))
  }
  if (parts[0] === 'theme') {
    const q = parts[1] ?? ''
    return ALL_THEMES.filter((t) => t.startsWith(q)).map((t) => ({ value: `theme ${t}`, label: t }))
  }
  if (parts[0] === 'set') {
    const key = parts[1] ?? ''
    if (parts.length === 2) {
      return Object.keys(SETTING_CHOICES)
        .filter((k) => k.startsWith(key))
        .map((k) => ({ value: `set ${k} `, label: k }))
    }
    const choices = SETTING_CHOICES[key]
    if (choices) {
      const valPrefix = parts[2] ?? ''
      return choices
        .map(String)
        .filter((v) => v.startsWith(valPrefix))
        .map((v) => ({ value: `set ${key} ${v}`, label: v }))
    }
  }
  return null
}

export const SETTING_CHOICES: Record<string, readonly (string | boolean)[]> = {
  theme: ALL_THEMES,
  headingStyle: ['underline', 'bold', 'uppercase', 'banner'],
  tableStyle: ['box', 'rules', 'grid', 'minimal'],
  tableLayout: ['classic', 'auto', 'compact', 'stacked'],
  codeStyle: ['plain', 'framed', 'filled', 'card'],
  diffStyle: ['card', 'full', 'marks', 'bar'],
  promptStyle: ['framed', 'bubble', 'wide', 'bar', 'chevron', 'off'],
  replyStyle: ['off', 'auto', 'bubble', 'bleed', 'solid', 'framed'],
  listMarker: ['dots', 'dash'],
  taskStyle: ['checks', 'ticks', 'box', 'progress'],
  clock: ['off', '24h', '12h'],
  toolStyle: ['chat', 'tree-dim', 'tree-bold', 'classic'],
  toolOutput: ['quiet', 'full', 'rows'],
  editDiff: [true, false],
  pieStyle: ['round', 'bars'],
  mermaid: [true, false],
  highlightNumbers: [true, false],
  highlightPaths: [true, false],
  statusMatrix: ['color', 'summary', 'group', 'off'],
  testMatrix: ['report', 'off'],
  benchTable: ['trend', 'color', 'off'],
  schemaTable: ['full', 'types', 'keys', 'off'],
  compareTable: ['full', 'rank', 'pick', 'off'],
  apiTable: ['full', 'verbs', 'auth', 'off'],
  kvTable: ['full', 'sources', 'overrides', 'off'],
  groupTable: ['full', 'count', 'merge', 'off'],
  latex: [false, true],
}

export const DEMO_MARKDOWN = `# Pimantis

**Status:** Rendered 3 views in 14 ms, latency down 18% to 45 ms. Config at ~/.pi/agent/pimantis.json.

> [!TIP]
> Switch themes live with \`/pimantis theme tokyo-night\` or \`/pimantis theme terminal\` to follow Noctalia's dynamic light and dark palette.

## Latency & throughput

| Hour (UTC) | p95 (ms) | RPS | Result |
| :--- | ---: | ---: | :--- |
| 11:00 | 45 | 432 | ✓ |
| 12:00 | 47 | 431 | ✓ |
| 13:00 | 46 | 430 | ✓ |
| 14:00 | 2029 | 429 | failed |

\`\`\`mermaid
xychart-beta
    title "p95 latency (ms) by hour"
    x-axis ["11:00", "12:00", "13:00", "14:00"]
    y-axis "ms" 0 --> 2500
    bar [45, 47, 46, 2029]
\`\`\`

\`\`\`mermaid
pie showData
    title Request share by route
    "API" : 45
    "Auth" : 20
    "Assets" : 18
    "Search" : 12
    "Health" : 5
\`\`\`

## Pipeline

\`\`\`mermaid
graph LR
  Prompt --> Parse --> Draw --> Screen
\`\`\`

## Follow-up checklist

- [x] Tables, charts, and diagrams drawn in the terminal
- [x] Noctalia dynamic light and dark theming with terminal fallback
- [ ] Run \`/pimantis setup\` to customize every style option

\`\`\`typescript
export async function connectWithRetry(maxAttempts = 5) {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const delay = Math.min(2000, 100 * 2 ** attempt)
    await new Promise((r) => setTimeout(r, delay))
  }
}
\`\`\`
`

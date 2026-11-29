import { existsSync, unwatchFile, watchFile } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import type { ExtensionAPI, ExtensionContext } from '@earendil-works/pi-coding-agent'
import { Markdown, visibleWidth } from '@earendil-works/pi-tui'
import {
  ALL_THEMES,
  buildStyle,
  DEFAULT_CONFIG,
  loadConfig,
  saveConfig,
  type PrismantisConfig,
} from './config'
import { renderAssistantLines, renderUserLines } from './renderer'
import { openSetupModal } from './setup-modal'
import type { Style } from './core/theme'

const SENTINEL_PREFIX = '\u0000PRISMANTIS:'
const SENTINEL_SUFFIX = '\u0000'
const ORIG_RENDER_SYM = Symbol.for('pi.prismantis.origMarkdownRender')
const STYLE_VERSION_SYM = Symbol.for('pi.prismantis.styleVersion')

function getStyleVersion(): number {
  return Number((globalThis as Record<symbol, unknown>)[STYLE_VERSION_SYM] ?? 0)
}

function bumpStyleVersion(): void {
  ;(globalThis as Record<symbol, unknown>)[STYLE_VERSION_SYM] = getStyleVersion() + 1
}

// Bounded render cache keyed by monotonically increasing token ID
const renderedCache = new Map<string, string[]>()
let nextTokenId = 1

function storeRendered(lines: string[]): string {
  const id = String(nextTokenId++)
  renderedCache.set(id, lines)
  if (renderedCache.size > 200) {
    const firstKey = renderedCache.keys().next().value
    if (firstKey !== undefined) renderedCache.delete(firstKey)
  }
  return `${SENTINEL_PREFIX}${id}${SENTINEL_SUFFIX}`
}

function installMarkdownPatch(): void {
  const proto = Markdown.prototype as unknown as Record<string | symbol, unknown>
  if (proto[ORIG_RENDER_SYM]) return
  const origRender = proto.render as (this: Record<string, unknown>, width: number) => string[]
  proto[ORIG_RENDER_SYM] = origRender

  proto.render = function patchedRender(this: Record<string, unknown>, width: number): string[] {
    const sv = getStyleVersion()
    if (
      this.cachedLines &&
      this.cachedText === this.text &&
      this.cachedWidth === width &&
      this.__prismantisStyleVersion === sv
    ) {
      return this.cachedLines as string[]
    }
    const paddingX = Number(this.paddingX ?? 0)
    const paddingY = Number(this.paddingY ?? 0)
    const contentWidth = Math.max(1, width - paddingX * 2)
    const opts = this.options as { transform?: (text: string, w: number) => string } | undefined
    const rawText = String(this.text ?? '')
    const transformed = opts?.transform ? opts.transform(rawText, contentWidth) : rawText

    if (
      typeof transformed === 'string' &&
      transformed.startsWith(SENTINEL_PREFIX) &&
      transformed.endsWith(SENTINEL_SUFFIX)
    ) {
      const id = transformed.slice(SENTINEL_PREFIX.length, -SENTINEL_SUFFIX.length)
      const lines = renderedCache.get(id)
      if (lines) {
        const leftMargin = ' '.repeat(paddingX)
        const out: string[] = []
        for (let i = 0; i < paddingY; i++) out.push(' '.repeat(width))
        for (const l of lines) {
          const withLeft = leftMargin + l
          const pad = Math.max(0, width - visibleWidth(withLeft))
          out.push(withLeft + ' '.repeat(pad))
        }
        for (let i = 0; i < paddingY; i++) out.push(' '.repeat(width))
        this.cachedText = this.text
        this.cachedWidth = width
        this.__prismantisStyleVersion = sv
        this.cachedLines = out.length > 0 ? out : ['']
        return this.cachedLines as string[]
      }
    }

    this.__prismantisStyleVersion = sv
    return origRender.call(this, width)
  }
}

const SETTING_CHOICES: Record<string, readonly (string | boolean)[]> = {
  theme: ALL_THEMES,
  headingStyle: ['underline', 'bold', 'uppercase', 'banner'],
  tableStyle: ['box', 'rules', 'grid', 'minimal'],
  tableLayout: ['classic', 'auto', 'compact', 'stacked'],
  codeStyle: ['plain', 'framed', 'filled', 'card'],
  diffStyle: ['card', 'full', 'marks', 'bar'],
  promptStyle: ['framed', 'bubble', 'wide', 'bar', 'chevron', 'off'],
  replyStyle: ['off', 'auto', 'bubble', 'solid', 'framed'],
  listMarker: ['dots', 'dash'],
  taskStyle: ['checks', 'ticks', 'box', 'progress'],
  clock: ['off', '24h', '12h'],
  toolStyle: ['chat', 'tree-dim', 'tree-bold', 'classic'],
  toolOutput: ['quiet', 'full', 'rows'],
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

const DEMO_MARKDOWN = `# Pimantis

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
    bar [45, 47, 46, 2029]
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

function piThemeNameFor(prismantisTheme: string, noctaliaMode?: 'light' | 'dark'): string {
  if (prismantisTheme === 'terminal') {
    if (noctaliaMode) return 'pimantis-terminal'
    return 'system'
  }
  return `pimantis-${prismantisTheme}`
}

export default function prismantisExtension(pi: ExtensionAPI) {
  installMarkdownPatch()

  let config: PrismantisConfig = loadConfig()
  let cwd = process.cwd()
  let built = buildStyle(config, cwd)
  let currentStyle: Style = built.style

  const rebuildStyle = () => {
    built = buildStyle(config, cwd)
    currentStyle = built.style
    bumpStyleVersion()
  }

  const syncPiTheme = (ctx: ExtensionContext) => {
    if (!config.enabled) return
    const target = piThemeNameFor(config.theme, built.noctalia?.source === 'ansi-fallback' ? undefined : built.noctalia?.mode)
    const available = ctx.ui.getAllThemes?.() ?? []
    if (target === 'system' || available.some((t: { name: string }) => t.name === target)) {
      ctx.ui.setTheme(target)
    }
  }

  // Watch Noctalia color files for live wallpaper / light-dark updates
  const watchedFiles = [
    process.env.PI_PRISMANTIS_NOCTALIA_CACHE || join(homedir(), '.cache', 'noctalia', 'prismantis-colors.json'),
    process.env.PI_PRISMANTIS_NOCTALIA_COLORS || join(homedir(), '.config', 'noctalia', 'colors.json'),
  ]
  for (const file of watchedFiles) {
    if (existsSync(file)) {
      watchFile(file, { interval: 800 }, () => {
        if (config.theme === 'terminal') rebuildStyle()
      })
    }
  }

  pi.on('session_start', (_event, ctx) => {
    cwd = ctx.cwd || process.cwd()
    config = loadConfig()
    rebuildStyle()
    syncPiTheme(ctx)
  })

  pi.on('session_shutdown', () => {
    for (const file of watchedFiles) {
      try {
        unwatchFile(file)
      } catch {
        // ignore
      }
    }
  })

  // Core markdown rendering hook for user prompts and assistant replies
  pi.registerMarkdownTransformer(
    (markdown, ctx) => {
      if (!config.enabled) return markdown
      if (ctx.messageType === 'assistant-thinking') return markdown
      if (!markdown || !markdown.trim()) return markdown

      try {
        const cols = Math.max(24, ctx.availableWidth || 80)
        if (ctx.messageType === 'user') {
          if (config.promptStyle === 'off') return markdown
          const lines = renderUserLines(markdown, currentStyle, cols)
          return storeRendered(lines)
        }
        if (ctx.messageType === 'assistant') {
          const lines = renderAssistantLines(markdown, currentStyle, cols)
          return storeRendered(lines)
        }
      } catch {
        return markdown
      }
      return markdown
    },
    { messageTypes: ['user', 'assistant', 'assistant-thinking'] },
  )

  // Register custom message renderer for /prismantis demo
  pi.registerMessageRenderer('prismantis-demo', (message, _opts, _theme) => {
    const content = typeof message.content === 'string' ? message.content : DEMO_MARKDOWN
    return {
      render(width: number) {
        const cols = Math.max(24, width - 2)
        const lines = renderAssistantLines(content, currentStyle, cols)
        return ['', ...lines.map((l) => ' ' + l), '']
      },
      invalidate() {},
    }
  })

  // /pimantis command (primary) with /prismantis alias
  const commandSpec = {
    description: 'Configure Pimantis UI look, themes, Noctalia sync, and demo',
    getArgumentCompletions(prefix: string) {
      const parts = prefix.trimStart().split(/\s+/)
      const subs = ['setup', 'demo', 'theme', 'set', 'status', 'on', 'off', 'reset']
      if (parts.length <= 1) {
        return subs
          .filter((s) => s.startsWith(parts[0] ?? ''))
          .map((s) => ({ value: s, label: s }))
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
    },
    async handler(args: string, ctx: ExtensionContext) {
      const tokens = args.trim().split(/\s+/).filter(Boolean)
      const sub = (tokens[0] ?? 'status').toLowerCase()

      if (sub === 'on') {
        config.enabled = true
        saveConfig(config)
        rebuildStyle()
        syncPiTheme(ctx)
        ctx.ui.notify('Prismantis enabled', 'info')
        return
      }
      if (sub === 'off') {
        config.enabled = false
        saveConfig(config)
        ctx.ui.notify('Prismantis disabled', 'info')
        return
      }
      if (sub === 'reset') {
        config = { ...DEFAULT_CONFIG }
        saveConfig(config)
        rebuildStyle()
        syncPiTheme(ctx)
        ctx.ui.notify('Prismantis settings reset to defaults (theme: terminal)', 'info')
        return
      }
      if (sub === 'demo') {
        pi.sendMessage({
          customType: 'prismantis-demo',
          content: DEMO_MARKDOWN,
          display: true,
        })
        return
      }
      if (sub === 'theme') {
        const next = tokens[1]
        if (!next) {
          ctx.ui.notify(`Themes: ${ALL_THEMES.join(', ')}`, 'info')
          return
        }
        if (!ALL_THEMES.includes(next)) {
          ctx.ui.notify(`Unknown theme "${next}". Available: ${ALL_THEMES.join(', ')}`, 'error')
          return
        }
        config.theme = next
        saveConfig(config)
        rebuildStyle()
        syncPiTheme(ctx)
        const modeInfo = built.noctalia ? ` (${built.noctalia.source}, ${built.noctalia.mode})` : ''
        ctx.ui.notify(`Prismantis theme set to ${next}${modeInfo}`, 'info')
        return
      }
      if (sub === 'set') {
        const key = tokens[1]
        const rawVal = tokens[2]
        if (!key || !(key in SETTING_CHOICES)) {
          ctx.ui.notify(`Settings: ${Object.keys(SETTING_CHOICES).join(', ')}`, 'info')
          return
        }
        const allowed = SETTING_CHOICES[key]!
        if (rawVal === undefined) {
          ctx.ui.notify(`${key} = ${String(config[key])} (choices: ${allowed.join(', ')})`, 'info')
          return
        }
        const parsed: string | boolean = rawVal === 'true' ? true : rawVal === 'false' ? false : rawVal
        if (!allowed.includes(parsed)) {
          ctx.ui.notify(`Invalid value "${rawVal}" for ${key}. Choices: ${allowed.join(', ')}`, 'error')
          return
        }
        config[key] = parsed
        saveConfig(config)
        rebuildStyle()
        if (key === 'theme') syncPiTheme(ctx)
        ctx.ui.notify(`Prismantis ${key} = ${String(parsed)}`, 'info')
        return
      }
      if (sub === 'setup') {
        await openSetupModal(
          ctx,
          config,
          cwd,
          (next) => {
            config = next
            rebuildStyle()
            syncPiTheme(ctx)
          },
          tokens[1],
        )
        return
      }

      // Default: status
      const noc = built.noctalia
        ? `${built.noctalia.source} (${built.noctalia.mode})`
        : 'preset'
      ctx.ui.notify(
        `Pimantis ${config.enabled ? 'ON' : 'OFF'} | theme: ${config.theme} [${noc}] | prompt: ${config.promptStyle} | heading: ${config.headingStyle} | table: ${config.tableStyle} | code: ${config.codeStyle}`,
        'info',
      )
    },
  }

  pi.registerCommand('pimantis', commandSpec)
  pi.registerCommand('prismantis', {
    ...commandSpec,
    description: 'Alias for /pimantis',
  })
}

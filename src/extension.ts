import { existsSync, unwatchFile, watchFile } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import type { ExtensionAPI, ExtensionContext } from '@earendil-works/pi-coding-agent'
import { getCellDimensions, Markdown, matchesKey, visibleWidth, wrapTextWithAnsi } from '@earendil-works/pi-tui'
import {
  ALL_THEMES,
  buildStyle,
  DEFAULT_CONFIG,
  loadConfig,
  saveConfig,
  type PrismantisConfig,
} from './config'
import { fgCode, setCellDimensionsProvider } from './ansi-layout'
import { DEMO_MARKDOWN, pimantisCompletions, SETTING_CHOICES } from './commands'
import { renderAssistantLines, renderDiffLines, renderUserLines } from './renderer'
import { openSetupModal, type SetupHost } from './setup-modal'
import type { Style } from './core/theme'

const PI_SETUP_HOST: SetupHost = {
  name: 'Pi',
  matchKey: (data, key) => matchesKey(data, key as Parameters<typeof matchesKey>[1]),
  customOptions: {
    overlay: true,
    overlayOptions: { width: '92%', maxHeight: '90%', anchor: 'center' },
  },
}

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

function parsePiDiffToPatch(diff: string): Array<{ oldStart: number; newStart: number; lines: string[] }> | null {
  const hunks: Array<{ oldStart: number; newStart: number; lines: string[] }> = []
  let current: { oldStart: number; newStart: number; lines: string[]; seenOld: boolean; seenNew: boolean } | null = null
  for (const raw of diff.split('\n')) {
    if (/^\s*\.\.\.\s*$/.test(raw)) {
      current = null
      continue
    }
    const m = /^([ +-])\s*(\d+) (.*)$/.exec(raw)
    if (!m) continue
    const sign = m[1]!
    const num = Number(m[2])
    const body = m[3]!
    if (!current) {
      current = { oldStart: num, newStart: num, lines: [], seenOld: sign !== '+', seenNew: sign !== '-' }
      hunks.push(current)
    } else {
      if (!current.seenOld && sign !== '+') {
        current.oldStart = num
        current.seenOld = true
      }
      if (!current.seenNew && sign !== '-') {
        current.newStart = num
        current.seenNew = true
      }
    }
    current.lines.push(`${sign}${body}`)
  }
  return hunks.length > 0 ? hunks.map(({ oldStart, newStart, lines }) => ({ oldStart, newStart, lines })) : null
}

function piThemeNameFor(prismantisTheme: string, noctaliaMode?: 'light' | 'dark'): string {
  if (prismantisTheme === 'terminal') {
    if (noctaliaMode) return 'pimantis-terminal'
    return 'system'
  }
  return `pimantis-${prismantisTheme}`
}

export default function prismantisExtension(pi: ExtensionAPI) {
  installMarkdownPatch()
  setCellDimensionsProvider(getCellDimensions)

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

  let latestCtx: ExtensionContext | undefined

  // Watch Noctalia color files for live wallpaper / light-dark updates
  const watchedFiles = [
    process.env.PI_PRISMANTIS_NOCTALIA_CACHE || join(homedir(), '.cache', 'noctalia', 'prismantis-colors.json'),
    process.env.PI_PRISMANTIS_NOCTALIA_COLORS || join(homedir(), '.config', 'noctalia', 'colors.json'),
  ]
  for (const file of watchedFiles) {
    if (existsSync(file)) {
      watchFile(file, { interval: 800 }, () => {
        if (config.theme === 'terminal') {
          rebuildStyle()
          if (latestCtx) syncPiTheme(latestCtx)
        }
      })
    }
  }

  pi.on('session_start', (_event, ctx) => {
    latestCtx = ctx
    cwd = ctx.cwd || process.cwd()
    config = loadConfig()
    rebuildStyle()
    syncPiTheme(ctx)
  })

  pi.on('session_shutdown', () => {
    latestCtx = undefined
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
      if (ctx.messageType === 'assistant-thinking') {
        if (!markdown || !markdown.trim()) return markdown
        const cols = Math.max(24, ctx.availableWidth || 80)
        const accent = fgCode(currentStyle.theme.accent ?? currentStyle.theme.heading)
        const body = fgCode(currentStyle.theme.quote ?? currentStyle.theme.codeComment)
        const styled = `${accent}\x1b[3mThinking:\x1b[0m ${body}\x1b[3m${markdown.trim()}\x1b[0m`
        return storeRendered(wrapTextWithAnsi(styled, cols))
      }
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

function frameToolBox(
  title: string,
  path: string,
  bodyLines: string[],
  style: Style,
  width: number,
  bgAnsi = '',
): string[] {
  const w = Math.max(16, width)
  const inner = Math.max(1, w - 4)
  const reset = '\x1b[0m'
  const restoreBg = bgAnsi ? `${reset}${bgAnsi}` : reset
  const withBg = (s: string) => (bgAnsi ? `${bgAnsi}${s.replace(/\x1b\[(?:0|49)m/g, (m) => m + bgAnsi)}${reset}` : s)
  const border = fgCode(style.theme.replyBorder ?? style.theme.rule ?? style.theme.codeComment)
  const accent = fgCode(style.theme.accent ?? style.theme.heading)
  const muted = fgCode(style.theme.quote ?? style.theme.codeComment)
  const maxPath = Math.max(0, w - 7 - visibleWidth(title))
  const shownPath = path.length > maxPath && maxPath > 1 ? `…${path.slice(-(maxPath - 1))}` : path
  const label = `${accent}${title}${restoreBg}${shownPath ? ` ${muted}${shownPath}${restoreBg}` : ''}`
  const dashCount = Math.max(1, w - 5 - visibleWidth(label))
  const out: string[] = [withBg(`${border}╭─ ${restoreBg}${label}${border} ${'─'.repeat(dashCount)}╮${reset}`)]
  for (const line of bodyLines) {
    const pad = Math.max(0, inner - visibleWidth(line))
    out.push(withBg(`${border}│${restoreBg} ${line}${restoreBg}${' '.repeat(pad)} ${border}│${reset}`))
  }
  out.push(withBg(`${border}╰${'─'.repeat(Math.max(0, w - 2))}╯${reset}`))
  return out
}

  // Render edit tool results in one full-width framed diff box
  pi.registerToolRenderer((toolName, next) => {
    if (!config.enabled || !config.editDiff || toolName !== 'edit') return next()
    const fallback = next()
    return {
      ...fallback,
      renderShell: 'self',
      renderCall() {
        return { render: () => [], invalidate() {} }
      },
      renderResult(result, opts, theme, context) {
        const filePath = String((context.args as { path?: unknown } | undefined)?.path ?? '')
        const bgAnsi = theme.getBgAnsi(opts.isPartial ? 'toolPendingBg' : 'toolSuccessBg')
        if (opts.isPartial) {
          return {
            render(width: number) {
              return frameToolBox('✎ Edit', filePath, [], currentStyle, width, bgAnsi)
            },
            invalidate() {},
          }
        }
        if (context.isError) {
          return fallback?.renderResult?.(result, opts, theme, context)
        }
        const diff = (result.details as { diff?: unknown } | undefined)?.diff
        const structuredPatch = typeof diff === 'string' ? parsePiDiffToPatch(diff) : null
        if (!structuredPatch) {
          return fallback?.renderResult?.(result, opts, theme, context)
        }
        const fallbackComp = fallback?.renderResult?.(result, opts, theme, context)
        return {
          render(width: number) {
            const inner = Math.max(24, width - 4)
            const diffStyle: Style = { ...currentStyle, diffStyle: 'full' }
            const lines = renderDiffLines({ filePath, structuredPatch }, diffStyle, inner, context.toolCallId, true)
            if (!lines) return fallbackComp?.render(width) ?? []
            return frameToolBox('✎ Edit', filePath, lines, currentStyle, width, bgAnsi)
          },
          invalidate() {
            fallbackComp?.invalidate()
          },
        }
      },
    }
  })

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
    getArgumentCompletions: pimantisCompletions,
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
          PI_SETUP_HOST,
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
}

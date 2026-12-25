// OMP entry. A width-aware host draws Pimantis rows directly at paint time, without parsing or
// wrapping the already-laid-out reply again. Older hosts retain the markdown text-transform path.
// That legacy API supplies no drawing width, so it can only estimate from stdout.
import { existsSync, unwatchFile, watchFile } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { decodeKey } from '@oh-my-pi/pi-tui/driver/input/keys'
import { DEMO_MARKDOWN, pimantisCompletions, SETTING_CHOICES } from './commands'
import {
  ALL_THEMES,
  buildStyle,
  DEFAULT_CONFIG,
  loadConfig,
  saveConfig,
  setAgentDirOverride,
  type Appearance,
  type PrismantisConfig,
} from './config'
import { clockText } from './core/clock'
import type { Style } from './core/theme'
import { renderAssistantLines, renderUserLines } from './renderer'
import { openSetupModal, type SetupContext, type SetupHost } from './setup-modal'
import { resetTermaid } from './termaid'

// Minimal shapes of the OMP extension API this entry uses (the bundle keeps OMP's packages external).
interface OmpUi {
  notify(message: string, level?: 'info' | 'warning' | 'error'): void
  rerenderMessage?(timestamp: number): void
  custom: SetupContext['ui']['custom']
  // The active OMP theme; `dark` follows the terminal's background in auto mode.
  readonly theme?: { readonly dark?: boolean }
}
interface OmpContext {
  cwd?: string
  hasUI?: boolean
  ui: OmpUi
}
interface AssistantTextContext {
  message: { timestamp?: number }
  contentIndex: number
  text: string
  streaming: boolean
}
interface UserMessageContext {
  text: string
  timestamp?: number
  liveSteered: boolean
}
interface AgentEndEvent {
  messages: ReadonlyArray<{ role: string; content?: unknown }>
}
interface OmpExtensionAPI {
  on(event: 'session_start' | 'session_shutdown', handler: (event: unknown, ctx: OmpContext) => void): void
  on(event: 'agent_end', handler: (event: AgentEndEvent, ctx: OmpContext) => void): void
  registerAssistantTextRenderer(renderer: (context: AssistantTextContext) => string | undefined): void
  registerAssistantRowsRenderer?(
    renderer: (context: AssistantTextContext) => { render(width: number): string[] | undefined } | undefined,
  ): void
  registerUserMessageRenderer?(
    renderer: (context: UserMessageContext) => { render(width: number): string[] } | undefined,
  ): void
  registerMessageRenderer(
    customType: string,
    renderer: (message: { content: unknown }, options: unknown, theme: unknown) => { render(width: number): string[] },
  ): void
  registerCommand(
    name: string,
    options: {
      description?: string
      getArgumentCompletions?: (prefix: string) => Array<{ value: string; label: string }> | null
      handler: (args: string, ctx: OmpContext) => Promise<void>
    },
  ): void
  sendMessage(message: {
    customType: string
    content: string
    display: boolean
    excludeFromContext?: boolean
  }): void
}

const DEMO_TYPE = 'pimantis-demo'
const RENDERER_SETTING_HINT =
  'turn on extensionRenderers.assistantText (omp config set extensionRenderers.assistantText true, or Tools → Extensions → Extension Reply Renderers)'

// Settings stock OMP cannot honor. A host with the user-message hook supports prompts and clocks.
const OMP_UNSUPPORTED: Record<string, true> = {
  promptStyle: true,
  clock: true,
  diffStyle: true,
  editDiff: true,
  toolStyle: true,
  toolOutput: true,
}

const OMP_SETUP_HOST: SetupHost = {
  name: 'OMP',
  matchKey: (data, key) => decodeKey(data, { kitty: true, backspaceIsCtrl: false })?.id === key,
  customOptions: { overlay: true },
  excludeKeys: OMP_UNSUPPORTED,
  adjustStyle: ompStyle,
  rewriteNote: (key, note) =>
    key === 'pieStyle'
      ? note.replace(/(`?round`?) draws a smooth picture in kitty and Ghostty and text elsewhere/, '$1 draws a text pie that follows theme changes, with finer octant blocks in Ghostty, kitty and WezTerm')
      : note,
}

// An escape sequence pimantis emits: OSC (hyperlinks), APC (graphics) or CSI (colors).
const ESCAPE_SPLIT = /(\x1b(?:\][^\x07\x1b]*(?:\x07|\x1b\\)|_[^\x1b]*\x1b\\|\[[0-9;?]*[ -/]*[@-~]))/
// ASCII punctuation OMP's markdown could read as syntax. `(`, `)` and `[` stay bare: OMP draws
// `\(…\)` and `\[…\]` as LaTeX, and escaping `]` alone already prevents links and images.
const MARKDOWN_PUNCT = /[!-'*-/:-@\\-`{-~\]]/g
// Each row starts with a reset so no row opens a markdown block (heading, list, quote, indented
// code) and blank rows stay rows instead of ending the paragraph.
const ROW_GUARD = '\x1b[0m'

/** ANSI rows as markdown that OMP draws back as exactly these rows. */
export function encodeRows(rows: readonly string[]): string {
  return rows
    .map((row) => {
      const parts = row.split(ESCAPE_SPLIT)
      let out = ROW_GUARD
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i]!
        out += i % 2 === 1 ? part : part.replace(MARKDOWN_PUNCT, (ch) => `\\${ch}`)
      }
      return out
    })
    .join('\n')
}

// OMP indents assistant prose one column on each side.
const REPLY_MARGIN = 2
const MAX_TRACKED_REPLIES = 400

export default function pimantisOmpExtension(pi: OmpExtensionAPI) {
  setAgentDirOverride(process.env.PIMANTIS_AGENT_DIR || join(homedir(), '.omp', 'agent'))
  const supportsPrompts = typeof pi.registerUserMessageRenderer === 'function'
  const unsupported = { ...OMP_UNSUPPORTED }
  if (supportsPrompts) {
    delete unsupported.promptStyle
    delete unsupported.clock
  }
  const setupHost = { ...OMP_SETUP_HOST, excludeKeys: unsupported }

  let config: PrismantisConfig = loadConfig()
  let cwd = process.cwd()
  let latestCtx: OmpContext | undefined
  // Light or dark, from OMP's active theme. Picks `lightTheme`/`darkTheme` where Noctalia is absent.
  const ompAppearance = (): Appearance | undefined => {
    const dark = latestCtx?.ui.theme?.dark
    return typeof dark === 'boolean' ? (dark ? 'dark' : 'light') : undefined
  }
  let appearance = ompAppearance()
  let built = buildStyle(config, cwd, undefined, undefined, appearance)
  let currentStyle: Style = ompStyle(built.style)

  // Messages drawn so far, by timestamp, to redraw after a resize or a style change.
  const drawn = new Set<number>()
  // The width each reply's flowcharts were laid out for: they keep it until `/pimantis refresh`.
  const layouts = new Map<number, Map<string, number>>()
  const layoutsOf = (timestamp: number | undefined) => {
    if (timestamp === undefined) return undefined
    const kept = layouts.get(timestamp) ?? new Map<string, number>()
    layouts.set(timestamp, kept)
    return kept
  }
  const rerenderAll = () => {
    const rerender = latestCtx?.ui.rerenderMessage
    if (!rerender) return
    // Snapshot: a redraw re-runs the renderer, whose trackReply re-adds the timestamp to `drawn`;
    // iterating the live Set would then revisit it forever and wedge the main thread.
    for (const timestamp of [...drawn]) rerender.call(latestCtx!.ui, timestamp)
  }

  const rebuildStyle = () => {
    appearance = ompAppearance()
    built = buildStyle(config, cwd, undefined, undefined, appearance)
    currentStyle = ompStyle(built.style)
    rerenderAll()
  }

  // OMP switches its theme when the terminal's background changes, but only repaints the live UI, not
  // past replies, and tells extensions nothing. So poll it (and check on each paint); redraw after the paint.
  let appearanceTimer: Timer | undefined
  const followAppearance = () => {
    if (config.theme !== 'terminal' || appearanceTimer) return
    const next = ompAppearance()
    if (next === undefined || next === appearance) return
    appearance = next
    built = buildStyle(config, cwd, undefined, undefined, appearance)
    currentStyle = ompStyle(built.style)
    appearanceTimer = setTimeout(() => {
      appearanceTimer = undefined
      rerenderAll()
    }, 0)
  }
  let appearancePoll: Timer | undefined

  // OMP calls reply renderers only while `extensionRenderers.assistantText` is on (default off), and
  // extensions cannot read settings, so a finished turn that never reached the renderer means it is off.
  let rendererCalled = false
  let hinted = false

  const trackReply = (timestamp: number | undefined) => {
    if (typeof timestamp !== 'number') return
    drawn.delete(timestamp)
    drawn.add(timestamp)
    if (drawn.size > MAX_TRACKED_REPLIES) {
      const oldest = drawn.values().next().value!
      drawn.delete(oldest)
      layouts.delete(oldest)
    }
  }

  if (typeof pi.registerAssistantRowsRenderer === 'function') {
    pi.registerAssistantRowsRenderer(({ message, text, streaming }) => {
      rendererCalled = true
      if (!config.enabled || !text.trim()) return undefined
      trackReply(message.timestamp)
      return {
        render(width) {
          // Tiny panes use stock markdown, rather than overflowing the renderer's 24-cell minimum.
          if (width < 24 + REPLY_MARGIN) return undefined
          // Read the live style on each paint, including after a palette change or disable.
          if (!config.enabled) return undefined
          followAppearance()
          return renderAssistantLines(text, currentStyle, width - REPLY_MARGIN, { streaming, layouts: layoutsOf(message.timestamp) }).map(row => ` ${row} `)
        },
      }
    })
  } else {
    pi.registerAssistantTextRenderer(({ message, text, streaming }) => {
      rendererCalled = true
      if (!config.enabled || !text.trim()) return undefined
      try {
        followAppearance()
        const columns = Math.max(24, (process.stdout.columns || 80) - REPLY_MARGIN)
        const out = encodeRows(renderAssistantLines(text, currentStyle, columns, { streaming, layouts: layoutsOf(message.timestamp) }))
        trackReply(message.timestamp)
        return out
      } catch {
        return undefined
      }
    })
  }

  pi.registerUserMessageRenderer?.(({ text, timestamp }) => {
    if (typeof timestamp === 'number') {
      drawn.delete(timestamp)
      drawn.add(timestamp)
      if (drawn.size > MAX_TRACKED_REPLIES) drawn.delete(drawn.values().next().value!)
    }
    if (!config.enabled || config.promptStyle === 'off' || !text.trim()) return undefined
    return {
      render(width: number) {
        const time = config.clock !== 'off' && typeof timestamp === 'number'
          ? clockText(timestamp, Date.now(), config.clock)
          : undefined
        // Terminal tab stops depend on the bubble's screen position, so lay out spaces instead.
        followAppearance()
        return renderUserLines(text.replace(/\t/g, '    '), currentStyle, width, time)
      },
    }
  })

  pi.registerMessageRenderer(DEMO_TYPE, (message) => ({
    render(width: number) {
      const content = typeof message.content === 'string' ? message.content : DEMO_MARKDOWN
      followAppearance()
      const lines = renderAssistantLines(content, currentStyle, Math.max(24, width - REPLY_MARGIN))
      return ['', ...lines.map((l) => ` ${l}`), '']
    },
  }))

  // Legacy text transforms cache a stdout-width estimate. Direct rows reflow at paint time.
  let lastColumns = process.stdout.columns
  let resizeTimer: Timer | undefined
  const onResize = () => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => {
      resizeTimer = undefined
      if (process.stdout.columns === lastColumns) return
      lastColumns = process.stdout.columns
      if (config.enabled) rerenderAll()
    }, 200)
  }

  // Noctalia color files, for live wallpaper and light/dark changes under the `terminal` theme.
  const watchedFiles = [
    process.env.PI_PRISMANTIS_NOCTALIA_CACHE || join(homedir(), '.cache', 'noctalia', 'prismantis-colors.json'),
    process.env.PI_PRISMANTIS_NOCTALIA_COLORS || join(homedir(), '.config', 'noctalia', 'colors.json'),
  ]
  let watching = false
  const startWatching = () => {
    if (watching) return
    watching = true
    process.stdout.on('resize', onResize)
    for (const file of watchedFiles) {
      if (!existsSync(file)) continue
      watchFile(file, { interval: 800 }, () => {
        if (config.theme === 'terminal') rebuildStyle()
      })
    }
    appearancePoll = setInterval(followAppearance, 800)
    appearancePoll.unref?.()
  }
  const stopWatching = () => {
    if (!watching) return
    watching = false
    process.stdout.off('resize', onResize)
    clearTimeout(resizeTimer)
    for (const file of watchedFiles) unwatchFile(file)
    clearInterval(appearancePoll)
    appearancePoll = undefined
  }

  pi.on('session_start', (_event, ctx) => {
    latestCtx = ctx
    cwd = ctx.cwd || process.cwd()
    config = loadConfig()
    appearance = ompAppearance()
    built = buildStyle(config, cwd, undefined, undefined, appearance)
    currentStyle = ompStyle(built.style)
    startWatching()
  })

  pi.on('session_shutdown', () => {
    latestCtx = undefined
    drawn.clear()
    layouts.clear()
    clearTimeout(appearanceTimer)
    appearanceTimer = undefined
    stopWatching()
  })

  pi.on('agent_end', (event, ctx) => {
    if (rendererCalled || hinted || !config.enabled || ctx.hasUI === false) return
    const repliedWithText = event.messages.some(
      (m) => m.role === 'assistant' && Array.isArray(m.content) && m.content.some((c) => c?.type === 'text' && c.text?.trim()),
    )
    if (!repliedWithText) return
    hinted = true
    ctx.ui.notify(`Pimantis is not drawing replies: ${RENDERER_SETTING_HINT}`, 'warning')
  })

  pi.registerCommand('pimantis', {
    description: 'Pimantis reply styling: setup, demo, theme, set, status, refresh, on, off, reset',
    getArgumentCompletions: pimantisCompletions,
    async handler(args, ctx) {
      latestCtx = ctx
      const tokens = args.trim().split(/\s+/).filter(Boolean)
      const sub = (tokens[0] ?? 'status').toLowerCase()
      const notify = (text: string, level: 'info' | 'error' = 'info') => ctx.ui.notify(text, level)

      if (sub === 'on' || sub === 'off') {
        config.enabled = sub === 'on'
        saveConfig(config)
        rebuildStyle()
        notify(`Pimantis ${config.enabled ? 'enabled' : 'disabled'}`)
        return
      }
      if (sub === 'reset') {
        config = { ...DEFAULT_CONFIG }
        saveConfig(config)
        rebuildStyle()
        notify('Pimantis settings reset to defaults (theme: terminal)')
        return
      }
      if (sub === 'refresh') {
        layouts.clear()
        resetTermaid()
        rerenderAll()
        notify('Pimantis redrew replies for this width')
        return
      }
      if (sub === 'demo') {
        pi.sendMessage({
          customType: DEMO_TYPE,
          content: DEMO_MARKDOWN.replace('~/.pi/agent/pimantis.json', '~/.omp/agent/pimantis.json'),
          display: true,
          excludeFromContext: true,
        })
        return
      }
      if (sub === 'theme') {
        const next = tokens[1]
        if (!next) {
          notify(`Themes: ${ALL_THEMES.join(', ')}`)
          return
        }
        if (!ALL_THEMES.includes(next)) {
          notify(`Unknown theme "${next}". Available: ${ALL_THEMES.join(', ')}`, 'error')
          return
        }
        config.theme = next
        saveConfig(config)
        rebuildStyle()
        const modeInfo = built.noctalia ? ` (${built.noctalia.source}, ${built.noctalia.mode})` : ''
        notify(`Pimantis theme set to ${next}${modeInfo}`)
        return
      }
      if (sub === 'set') {
        const key = tokens[1]
        const rawVal = tokens[2]
        if (!key || !(key in SETTING_CHOICES)) {
          notify(`Settings: ${Object.keys(SETTING_CHOICES).join(', ')}`)
          return
        }
        const allowed = SETTING_CHOICES[key]!
        const note = unsupported[key] ? ' (no effect in this OMP build)' : ''
        if (rawVal === undefined) {
          notify(`${key} = ${String(config[key])} (choices: ${allowed.join(', ')})${note}`)
          return
        }
        const parsed: string | boolean = rawVal === 'true' ? true : rawVal === 'false' ? false : rawVal
        if (!allowed.includes(parsed)) {
          notify(`Invalid value "${rawVal}" for ${key}. Choices: ${allowed.join(', ')}`, 'error')
          return
        }
        config[key] = parsed
        saveConfig(config)
        rebuildStyle()
        notify(`Pimantis ${key} = ${String(parsed)}${note}`)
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
          },
          setupHost,
          tokens[1],
        )
        return
      }

      const noc = built.noctalia ? `${built.noctalia.source} (${built.noctalia.mode})` : 'preset'
      notify(
        `Pimantis ${config.enabled ? 'ON' : 'OFF'} | theme: ${config.theme} [${noc}] | prompt: ${supportsPrompts ? config.promptStyle : 'requires OMP user-message hook'} | heading: ${config.headingStyle} | table: ${config.tableStyle} | code: ${config.codeStyle} | reply: ${config.replyStyle}${rendererCalled ? '' : ` | ${RENDERER_SETTING_HINT}`}`,
      )
    },
  })
}

/**
 * The style as OMP can draw it. Kitty graphics are off: OMP keeps its own image placements and
 * scrollback, and a raw graphics escape inside reply text would be re-sent on every repaint.
 * Pies draw as text. Reply bubbles are labelled OMP.
 */
function ompStyle(style: Style): Style {
  return { ...style, images: false, agentLabel: 'OMP' }
}

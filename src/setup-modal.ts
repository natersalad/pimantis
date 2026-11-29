import type { ExtensionContext } from '@earendil-works/pi-coding-agent'
import { Key, matchesKey, visibleWidth } from '@earendil-works/pi-tui'
import { fgCode, bgCode } from './ansi-layout'
import { ALL_THEMES, buildStyle, saveConfig, type PrismantisConfig } from './config'
import { setupSteps, type SetupStep } from './core/help'
import { renderAssistantLines, renderDiffLines, renderToolRowLines, renderUserLines } from './renderer'
import type { Style } from './core/theme'

const SETUP_EDIT = {
  filePath: 'src/config.ts',
  structuredPatch: [
    {
      oldStart: 12,
      newStart: 12,
      lines: [
        ' export const config = {',
        '-  retries: 3,',
        '-  timeout: 5000,',
        '+  retries: 5,',
        '+  timeout: 10_000,',
        '   verbose: false,',
        ' }',
      ],
    },
  ],
}

const SETUP_REPLY = 'The failing test passes now: `retries` was read before the config loaded.'

const THEME_PREVIEW = `> [!TIP]
> Colors follow your theme or Noctalia's live palette.

**Bold**, \`inline code\`, 250ms and ~/src/app.ts.

| Item | Qty | Status |
| :--- | ---: | :--- |
| Apples | 3 | ✓ |
| Pears | 5 | failed |`

// Core visual setup steps in the same order as Prismantis
const CORE_KEYS = new Set<string>([
  'theme',
  'promptStyle',
  'replyStyle',
  'bubbleLabels',
  'headingStyle',
  'tableStyle',
  'codeStyle',
  'diffStyle',
  'taskStyle',
  'listMarker',
  'clock',
  'pieStyle',
])

function getSteps(): SetupStep[] {
  const all = setupSteps(ALL_THEMES)
  return all
    .filter((s) => CORE_KEYS.has(s.key))
    .map((s) => ({
      ...s,
      title: s.title.replace(/Claude's/g, "Pi's"),
      note: s.note
        .replace(/Claude Code's/g, "Pi's")
        .replace(/Claude's/g, "Pi's")
        .replace(/Claude/g, 'Pi'),
    }))
}

function padRightVisible(line: string, target: number): string {
  const w = visibleWidth(line)
  if (w >= target) return line
  return line + ' '.repeat(target - w)
}

function wrapPlain(text: string, maxW: number): string[] {
  if (maxW <= 4) return [text]
  const words = text.split(/\s+/)
  const lines: string[] = []
  let cur = ''
  for (const w of words) {
    if (!cur) {
      cur = w
    } else if (cur.length + 1 + w.length <= maxW) {
      cur += ' ' + w
    } else {
      lines.push(cur)
      cur = w
    }
  }
  if (cur) lines.push(cur)
  return lines
}

function renderPreviewLines(
  step: SetupStep,
  value: string,
  config: PrismantisConfig,
  cwd: string,
  previewCols: number,
): string[] {
  const previewConfig: PrismantisConfig = {
    ...config,
    [step.key]: value,
  }
  const { style } = buildStyle(previewConfig, cwd)
  const cols = Math.max(28, previewCols)

  if (step.key === 'theme') {
    return renderAssistantLines(THEME_PREVIEW, style, cols)
  }
  if (step.key === 'promptStyle') {
    if (value === 'off') {
      return [`\x1b[2m> fix the failing test\x1b[0m`]
    }
    const previewStyle: Style = { ...style, bubbleLabels: value === 'bubble' || value === 'framed' ? 'large' : style.bubbleLabels }
    return renderUserLines('fix the failing test', previewStyle, cols)
  }
  if (step.key === 'replyStyle') {
    return renderAssistantLines(SETUP_REPLY, style, cols)
  }
  if (step.key === 'bubbleLabels') {
    const pStyle: Style = { ...style, promptStyle: 'framed', replyStyle: 'framed', bubbleLabels: value as Style['bubbleLabels'] }
    return [
      ...renderUserLines('fix the failing test', pStyle, cols),
      '',
      ...renderAssistantLines(SETUP_REPLY, pStyle, cols),
    ]
  }
  if (step.key === 'diffStyle') {
    const row = renderToolRowLines({ tool: 'Edit', input: { file_path: 'src/config.ts' } }, style, cols)
    const diff = renderDiffLines(SETUP_EDIT, style, cols) ?? []
    return [...row, ...diff]
  }
  if (step.key === 'clock') {
    const time = value === '24h' ? '14:32' : value === '12h' ? '2:32 PM' : undefined
    return renderUserLines('fix the failing test', style, cols, time)
  }
  if (step.sample) {
    return renderAssistantLines(step.sample, style, cols)
  }
  return renderAssistantLines(`Preview for **${step.key}**: \`${value}\``, style, cols)
}

export async function openSetupModal(
  ctx: ExtensionContext,
  config: PrismantisConfig,
  cwd: string,
  onApply: (next: PrismantisConfig) => void,
  initialStepArg?: string,
): Promise<void> {
  const steps = getSteps()
  if (steps.length === 0) return

  let stepIdx = 0
  if (initialStepArg) {
    const q = initialStepArg.toLowerCase()
    const found = steps.findIndex(
      (s) => s.name.toLowerCase() === q || s.key.toLowerCase() === q || s.title.toLowerCase().includes(q),
    )
    if (found >= 0) stepIdx = found
  }

  let optionIdx = Math.max(0, steps[stepIdx]!.options.indexOf(String(config[steps[stepIdx]!.key])))

  await ctx.ui.custom<void>(
    (tui, _piTheme, _kb, done) => {
      const selectStep = (nextIdx: number) => {
        stepIdx = ((nextIdx % steps.length) + steps.length) % steps.length
        const curVal = String(config[steps[stepIdx]!.key])
        const idx = steps[stepIdx]!.options.indexOf(curVal)
        optionIdx = idx >= 0 ? idx : 0
      }

      return {
        handleInput(data: string) {
          const step = steps[stepIdx]!
          const count = step.options.length

          if (matchesKey(data, Key.escape) || matchesKey(data, Key.ctrl('c')) || data === 'q') {
            done()
            return
          }
          if (matchesKey(data, Key.up) || data === 'k') {
            optionIdx = (optionIdx - 1 + count) % count
            tui.requestRender()
            return
          }
          if (matchesKey(data, Key.down) || data === 'j') {
            optionIdx = (optionIdx + 1) % count
            tui.requestRender()
            return
          }
          if (matchesKey(data, Key.right) || matchesKey(data, Key.tab) || data === 'l') {
            selectStep(stepIdx + 1)
            tui.requestRender()
            return
          }
          if (matchesKey(data, Key.left) || matchesKey(data, Key.shift('tab')) || data === 'h') {
            selectStep(stepIdx - 1)
            tui.requestRender()
            return
          }
          if (matchesKey(data, Key.enter) || data === ' ') {
            const chosen = step.options[optionIdx]!
            config[step.key] = chosen
            saveConfig(config)
            onApply(config)
            if (stepIdx < steps.length - 1) {
              selectStep(stepIdx + 1)
              tui.requestRender()
            } else {
              done()
            }
          }
        },

        render(width: number): string[] {
          const step = steps[stepIdx]!
          const currentSaved = String(config[step.key])
          const focusedVal = step.options[optionIdx] ?? step.options[0]!

          const { style } = buildStyle(config, cwd)
          const accent = style.theme.accent || 'cyan'
          const muted = style.theme.quote || style.theme.codeComment || 'gray'
          const border = style.theme.rule || accent
          const fg = style.theme.strong || ''
          const accentEsc = fgCode(accent)
          const accentBg = bgCode(accent)
          const mutedEsc = fgCode(muted)
          const borderEsc = fgCode(border)
          const fgEsc = fgCode(fg)

          const innerW = Math.max(46, width - 4)
          const out: string[] = []

          const boxLine = (content: string) =>
            `${borderEsc}│\x1b[0m ${padRightVisible(content, innerW)} ${borderEsc}│\x1b[0m`

          // Top border
          out.push(`${borderEsc}╭${'─'.repeat(innerW + 2)}╮\x1b[0m`)

          // Heading: Setup N/M: Title
          const title = `Setup ${stepIdx + 1}/${steps.length}: ${step.title}`
          out.push(boxLine(`${accentEsc}\x1b[1m${title}\x1b[0m`))
          out.push(boxLine(`${accentEsc}${'─'.repeat(Math.min(innerW, title.length))}\x1b[0m`))
          out.push(boxLine(''))

          // Step description
          const noteLines = wrapPlain(step.note.replace(/`/g, ''), innerW)
          for (const nl of noteLines) {
            out.push(boxLine(`${fgEsc}${nl}\x1b[0m`))
          }
          out.push(boxLine(''))

          // Keybind hint
          out.push(
            boxLine(
              `${mutedEsc}↑↓ moves, Enter saves & next step, ←→/Tab switches step, Esc closes.\x1b[0m`,
            ),
          )
          out.push(boxLine(''))

          // Side-by-side: left option list, right live preview
          const maxLabelLen = Math.max(
            ...step.options.map((o) => (o === currentSaved ? `[ ${o} (now) ]` : `[ ${o} ]`).length),
          )
          const leftW = Math.min(Math.max(18, maxLabelLen + 2), Math.floor(innerW * 0.36))
          const gapW = 3
          const rightW = Math.max(24, innerW - leftW - gapW)

          // Scroll window if many options (e.g. 20 themes)
          const maxVisibleOpts = 14
          let startOpt = 0
          if (step.options.length > maxVisibleOpts) {
            startOpt = Math.max(0, Math.min(optionIdx - Math.floor(maxVisibleOpts / 2), step.options.length - maxVisibleOpts))
          }
          const visibleOpts = step.options.slice(startOpt, startOpt + maxVisibleOpts)

          const leftLines: string[] = visibleOpts.map((opt, idx) => {
            const absIdx = startOpt + idx
            const label = opt === currentSaved ? `[ ${opt} (now) ]` : `[ ${opt} ]`
            if (absIdx === optionIdx) {
              // Compute explicit RGB contrasting text so light-mode ANSI 97 never turns dark
              let onAccentFg = '\x1b[38;2;255;255;255m'
              if (/^#[0-9a-fA-F]{6}$/.test(accent)) {
                const n = parseInt(accent.slice(1), 16)
                const lum = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
                if (lum > 0.6) onAccentFg = '\x1b[38;2;23;29;30m'
              }
              return accentBg
                ? `${accentBg}${onAccentFg}\x1b[1m${label}\x1b[0m`
                : `\x1b[7;1m${label}\x1b[0m`
            }
            return `${fgEsc}${label}\x1b[0m`
          })
          if (step.options.length > maxVisibleOpts) {
            leftLines.push(`${mutedEsc}(${optionIdx + 1}/${step.options.length})\x1b[0m`)
          }

          // Right side: numbered option label + live Prismantis preview
          const previewHeader = `${accentEsc}\x1b[1m${optionIdx + 1}. ${focusedVal}\x1b[0m`
          const previewBody = renderPreviewLines(step, focusedVal, config, cwd, rightW)
          const rightLines = [previewHeader, '', ...previewBody]

          const bodyRows = Math.max(leftLines.length, rightLines.length, 6)
          for (let r = 0; r < bodyRows; r++) {
            const l = padRightVisible(leftLines[r] ?? '', leftW)
            const rr = rightLines[r] ?? ''
            out.push(boxLine(`${l}${' '.repeat(gapW)}${rr}`))
          }

          out.push(boxLine(''))
          out.push(`${borderEsc}╰${'─'.repeat(innerW + 2)}╯\x1b[0m`)
          return out
        },

        invalidate() {},
      }
    },
    {
      overlay: true,
      overlayOptions: {
        width: '92%',
        maxHeight: '90%',
        anchor: 'center',
      },
    },
  )
}

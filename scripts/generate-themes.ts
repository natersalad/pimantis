import { mkdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { PRESET_BACKGROUNDS, PRESET_NAMES, PRESETS } from '../src/core/presets'
import type { Theme } from '../src/core/theme'

const root = resolve(import.meta.dir, '..')
const themesDir = join(root, 'themes')
mkdirSync(themesDir, { recursive: true })

function isLightPreset(name: string): boolean {
  return /latte|light|dawn|haze/.test(name)
}

function mixHex(hexA: string, hexB: string, t: number): string {
  const parse = (h: string) => {
    const n = parseInt(h.slice(1), 16)
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const
  }
  const [r1, g1, b1] = parse(hexA)
  const [r2, g2, b2] = parse(hexB)
  const r = Math.round(r1 + (r2 - r1) * t)
  const g = Math.round(g1 + (g2 - g1) * t)
  const b = Math.round(b1 + (b2 - b1) * t)
  return `#${[r, g, b].map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('')}`
}

export function prismantisToPiTheme(name: string, t: Theme, bg?: string, appearance?: 'light' | 'dark') {
  const light = appearance ? appearance === 'light' : isLightPreset(name)
  const baseBg = bg || (light ? '#f8f9fa' : '#1a1b26')
  const fg = t.strong || t.codeText || (light ? '#1f2328' : '#c0caf5')
  const accent = t.accent || '#7aa2f7'
  const rule = t.rule || t.codeComment || (light ? '#d0d7de' : '#414868')
  const muted = t.quote || t.codeComment || (light ? '#57606a' : '#787c99')
  const dim = t.codeComment || rule
  const success = t.diffAdded || t.alertTip || '#9ece6a'
  const error = t.diffRemoved || t.alertCaution || '#f7768e'
  const warning = t.alertWarning || t.heading || '#e0af68'
  const link = t.link || t.diagram || accent

  const panelBg = t.promptFill || mixHex(baseBg, fg, light ? 0.05 : 0.06)
  const selectedBg = t.replyFill || mixHex(baseBg, accent, light ? 0.14 : 0.18)
  const pendingBg = mixHex(baseBg, link, light ? 0.06 : 0.08)
  const successBg = mixHex(baseBg, success, light ? 0.07 : 0.08)
  const errorBg = mixHex(baseBg, error, light ? 0.08 : 0.10)

  return {
    $schema: 'https://pi.dev/schemas/theme.schema.json',
    name,
    appearance: light ? 'light' : 'dark',
    colors: {
      accent,
      border: rule,
      borderAccent: accent,
      borderMuted: mixHex(baseBg, rule, 0.6),
      success,
      error,
      warning,
      muted,
      dim,
      text: '',
      thinkingText: muted,
      selectedBg,
      userMessageBg: '',
      userMessageText: fg,
      customMessageBg: panelBg,
      customMessageText: fg,
      customMessageLabel: accent,
      toolPendingBg: pendingBg,
      toolSuccessBg: successBg,
      toolErrorBg: errorBg,
      toolTitle: accent,
      toolOutput: muted,
      mdHeading: t.heading || accent,
      mdLink: link,
      mdLinkUrl: dim,
      mdCode: t.inlineCode || link,
      mdCodeBlock: t.codeText || fg,
      mdCodeBlockBorder: t.codeBorder || rule,
      mdQuote: muted,
      mdQuoteBorder: rule,
      mdHr: rule,
      mdListBullet: t.bullet || accent,
      toolDiffAdded: success,
      toolDiffRemoved: error,
      toolDiffContext: muted,
      syntaxComment: t.codeComment || dim,
      syntaxKeyword: t.codeFlag || accent,
      syntaxFunction: t.codeCommand || link,
      syntaxVariable: t.codeText || fg,
      syntaxString: t.codeString || success,
      syntaxNumber: t.number || warning,
      syntaxType: t.heading || warning,
      syntaxOperator: t.emphasis || accent,
      syntaxPunctuation: muted,
      thinkingOff: dim,
      thinkingMinimal: muted,
      thinkingLow: link,
      thinkingMedium: accent,
      thinkingHigh: t.emphasis || warning,
      thinkingXhigh: error,
      bashMode: warning,
    },
  }
}

let count = 0
for (const preset of PRESET_NAMES) {
  const themeName = `prismantis-${preset}`
  const json = prismantisToPiTheme(themeName, PRESETS[preset], PRESET_BACKGROUNDS[preset])
  writeFileSync(join(themesDir, `${themeName}.json`), JSON.stringify(json, null, 2) + '\n', 'utf8')
  count++
}
console.log(`Generated ${count} Pi theme files in ${themesDir}`)

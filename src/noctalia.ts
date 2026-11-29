import { existsSync, readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import type { Theme } from './core/theme'

const HEX_RE = /^#[0-9a-fA-F]{6}$/

export interface NoctaliaResolution {
  source: 'prismantis-cache' | 'noctalia-colors' | 'ansi-fallback'
  mode: 'light' | 'dark'
  background?: string
  foreground?: string
  options: Record<string, string>
}

function isLightHex(hex: string): boolean {
  const n = parseInt(hex.slice(1), 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  // Perceived luminance
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return lum > 0.55
}

/** Terminal ANSI fallback when Noctalia is not present on the machine. */
export const ANSI_FALLBACK_THEME: Theme = {
  accent: 'magenta',
  heading: 'cyan',
  tableHeader: 'yellow',
  strong: 'whiteBright',
  emphasis: 'magenta',
  inlineCode: 'cyan',
  codeText: 'white',
  codeCommand: 'blue',
  codeFlag: 'magenta',
  codeString: 'green',
  codeComment: 'gray',
  codeBorder: 'gray',
  link: 'blue',
  path: 'cyan',
  number: 'yellow',
  quote: 'gray',
  rule: 'gray',
  tableRule: 'gray',
  tableText: 'white',
  bullet: 'magenta',
  diagram: 'blue',
  diagramText: 'white',
  diffAdded: 'green',
  diffRemoved: 'red',
  promptBorder: 'magenta',
  promptText: 'white',
  replyBorder: 'gray',
  alertNote: 'blue',
  alertTip: 'green',
  alertImportant: 'magenta',
  alertWarning: 'yellow',
  alertCaution: 'red',
}

export function resolveNoctaliaColors(env = process.env, home = homedir()): NoctaliaResolution {
  if (env.PI_PRISMANTIS_NO_NOCTALIA === '1') {
    return { source: 'ansi-fallback', mode: 'dark', options: {} }
  }

  // 1. Prefer Noctalia's rendered prismantis-colors.json (matches Nathan's Claude Code setup)
  const prismantisCachePath = env.PI_PRISMANTIS_NOCTALIA_CACHE || join(home, '.cache', 'noctalia', 'prismantis-colors.json')
  if (existsSync(prismantisCachePath)) {
    try {
      const raw = JSON.parse(readFileSync(prismantisCachePath, 'utf8')) as Record<string, unknown>
      const valid: Record<string, string> = {}
      let allValid = true
      for (const [k, v] of Object.entries(raw)) {
        if (typeof v === 'string' && HEX_RE.test(v)) valid[k] = v
        else allValid = false
      }
      if (allValid && Object.keys(valid).length > 10) {
        const bg = valid.pngBackgroundColor
        const fg = valid.strongColor
        const mode: 'light' | 'dark' = bg && isLightHex(bg) ? 'light' : 'dark'
        return {
          source: 'prismantis-cache',
          mode,
          background: bg,
          foreground: fg,
          options: valid,
        }
      }
    } catch {
      // Fall through to shared colors.json
    }
  }

  // 2. Fallback to Noctalia's shared ~/.config/noctalia/colors.json
  const sharedPath = env.PI_PRISMANTIS_NOCTALIA_COLORS || join(home, '.config', 'noctalia', 'colors.json')
  if (existsSync(sharedPath)) {
    try {
      const c = JSON.parse(readFileSync(sharedPath, 'utf8')) as Record<string, string>
      if (HEX_RE.test(c.mPrimary ?? '') && HEX_RE.test(c.mSurface ?? '') && HEX_RE.test(c.mOnSurface ?? '')) {
        const mode: 'light' | 'dark' = isLightHex(c.mSurface!) ? 'light' : 'dark'
        const options: Record<string, string> = {
          accentColor: c.mPrimary!,
          headingColor: c.mPrimary!,
          tableHeaderColor: c.mPrimary!,
          bulletColor: c.mPrimary!,
          diagramColor: c.mPrimary!,
          codeCommandColor: c.mPrimary!,
          promptBorderColor: c.mPrimary!,
          alertNoteColor: c.mPrimary!,
          pathColor: c.mSecondary || c.mPrimary!,
          codeStringColor: c.mSecondary || c.mPrimary!,
          emphasisColor: c.mSecondary || c.mPrimary!,
          numberColor: c.mTertiary || c.mPrimary!,
          linkColor: c.mTertiary || c.mPrimary!,
          inlineCodeColor: c.mTertiary || c.mPrimary!,
          codeFlagColor: c.mTertiary || c.mPrimary!,
          alertImportantColor: c.mTertiary || c.mPrimary!,
          strongColor: c.mOnSurface!,
          codeTextColor: c.mOnSurface!,
          tableTextColor: c.mOnSurface!,
          diagramTextColor: c.mOnSurface!,
          promptTextColor: c.mOnSurface!,
          quoteColor: c.mOnSurfaceVariant || c.mOnSurface!,
          codeCommentColor: c.mOutline || c.mOnSurfaceVariant || c.mOnSurface!,
          ruleColor: c.mOutline || c.mSurfaceVariant || c.mOnSurface!,
          tableRuleColor: c.mOutline || c.mSurfaceVariant || c.mOnSurface!,
          codeBorderColor: c.mOutline || c.mSurfaceVariant || c.mOnSurface!,
          replyBorderColor: c.mOutline || c.mOnSurfaceVariant || c.mOnSurface!,
          codeFillColor: c.mSurfaceVariant || c.mSurface!,
          replyFillColor: c.mSurfaceVariant || c.mSurface!,
          promptFillColor: c.mSurfaceVariant || c.mSurface!,
          pngBackgroundColor: c.mSurface!,
          diffAddedColor: c.mPrimary!,
          alertTipColor: c.mPrimary!,
          alertWarningColor: c.mSecondary || c.mTertiary || c.mPrimary!,
          diffRemovedColor: c.mError || '#ba1a1a',
          alertCautionColor: c.mError || '#ba1a1a',
        }
        return {
          source: 'noctalia-colors',
          mode,
          background: c.mSurface,
          foreground: c.mOnSurface,
          options,
        }
      }
    } catch {
      // Fall through to ANSI fallback
    }
  }

  // 3. No Noctalia available: fall back to terminal's own ANSI colors
  return { source: 'ansi-fallback', mode: 'dark', options: {} }
}

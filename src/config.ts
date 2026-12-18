import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { PRESET_NAMES } from './core/presets'
import { resolveStyle, type Style } from './core/theme'
import { ANSI_FALLBACK_THEME, resolveNoctaliaColors, type NoctaliaResolution } from './noctalia'

export interface PrismantisConfig {
  enabled: boolean
  theme: string // 'terminal' | any PresetName | 'random'
  headingStyle: 'bold' | 'underline' | 'uppercase' | 'banner'
  tableStyle: 'box' | 'rules' | 'grid' | 'minimal'
  tableLayout: 'classic' | 'auto' | 'compact' | 'stacked'
  statusMatrix: 'off' | 'color' | 'summary' | 'group'
  testMatrix: 'off' | 'report'
  benchTable: 'trend' | 'color' | 'off'
  schemaTable: 'full' | 'types' | 'keys' | 'off'
  compareTable: 'full' | 'rank' | 'pick' | 'off'
  apiTable: 'full' | 'verbs' | 'auth' | 'off'
  kvTable: 'full' | 'sources' | 'overrides' | 'off'
  groupTable: 'full' | 'count' | 'merge' | 'off'
  taskStyle: 'checks' | 'ticks' | 'box' | 'progress'
  listMarker: 'dots' | 'dash'
  promptStyle: 'bubble' | 'framed' | 'wide' | 'bar' | 'chevron' | 'off'
  replyStyle: 'auto' | 'bubble' | 'bleed' | 'solid' | 'framed' | 'off'
  bubbleLabels: 'large' | 'small' | 'off'
  clock: 'off' | '24h' | '12h'
  toolStyle: 'chat' | 'tree-dim' | 'tree-bold' | 'classic'
  toolOutput: 'full' | 'quiet' | 'rows'
  editDiff: boolean
  diffStyle: 'card' | 'full' | 'marks' | 'bar'
  codeStyle: 'plain' | 'framed' | 'filled' | 'card'
  pieStyle: 'round' | 'bars'
  highlightNumbers: boolean
  highlightPaths: boolean
  fullPaths: boolean
  mermaid: boolean
  mermaidAscii: boolean
  copyButtons: boolean
  folds: 'closed' | 'open'
  latex: boolean
  // `terminal` theme on machines without Noctalia: the preset to use in each terminal appearance.
  // Unset keeps the terminal's own ANSI colors.
  lightTheme?: string
  darkTheme?: string
  [key: string]: unknown
}

export const DEFAULT_CONFIG: PrismantisConfig = {
  enabled: true,
  theme: 'terminal',
  headingStyle: 'underline',
  tableStyle: 'box',
  tableLayout: 'classic',
  statusMatrix: 'color',
  testMatrix: 'report',
  benchTable: 'trend',
  schemaTable: 'full',
  compareTable: 'full',
  apiTable: 'full',
  kvTable: 'full',
  groupTable: 'full',
  taskStyle: 'checks',
  listMarker: 'dots',
  promptStyle: 'wide',
  replyStyle: 'off',
  bubbleLabels: 'off',
  clock: 'off',
  toolStyle: 'chat',
  toolOutput: 'quiet',
  editDiff: true,
  diffStyle: 'card',
  codeStyle: 'plain',
  pieStyle: 'round',
  highlightNumbers: true,
  highlightPaths: true,
  fullPaths: false,
  mermaid: true,
  mermaidAscii: false,
  copyButtons: false,
  folds: 'closed',
  latex: false,
}

export const ALL_THEMES: readonly string[] = ['terminal', ...PRESET_NAMES]

// Hosts other than Pi (OMP) point the config at their own agent directory.
let agentDirOverride: string | undefined

export function setAgentDirOverride(dir: string | undefined): void {
  agentDirOverride = dir
}

export function getAgentDir(env = process.env, home = homedir()): string {
  if (agentDirOverride) return agentDirOverride
  const configured = env.PI_CODING_AGENT_DIR
  if (!configured) return join(home, '.pi', 'agent')
  if (configured === '~') return home
  if (configured.startsWith('~/')) return join(home, configured.slice(2))
  return configured
}

export function getConfigPath(env = process.env, home = homedir()): string {
  return join(getAgentDir(env, home), 'pimantis.json')
}

export function loadConfig(env = process.env, home = homedir()): PrismantisConfig {
  const path = getConfigPath(env, home)
  const legacyPath = join(getAgentDir(env, home), 'prismantis.json')
  const sourcePath = existsSync(path) ? path : existsSync(legacyPath) ? legacyPath : null
  if (!sourcePath) return { ...DEFAULT_CONFIG }
  try {
    const parsed = JSON.parse(readFileSync(sourcePath, 'utf8')) as Partial<PrismantisConfig>
    return { ...DEFAULT_CONFIG, ...parsed }
  } catch {
    return { ...DEFAULT_CONFIG }
  }
}

export function saveConfig(config: PrismantisConfig, env = process.env, home = homedir()): void {
  const path = getConfigPath(env, home)
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, JSON.stringify(config, null, 2) + '\n', 'utf8')
}

export interface BuiltStyle {
  style: Style
  noctalia: NoctaliaResolution | null
}

function supportsKittyImages(env = process.env): boolean {
  if (env.PI_PRISMANTIS_NO_IMAGES === '1') return false
  if (env.KITTY_WINDOW_ID || env.GHOSTTY_RESOURCES_DIR || env.HC_TERMINAL_ID) return true
  const tp = (env.TERM_PROGRAM ?? '').toLowerCase()
  const term = (env.TERM ?? '').toLowerCase()
  return tp.includes('ghostty') || tp.includes('kitty') || tp.includes('wezterm') || term.includes('kitty') || term.includes('ghostty')
}

export type Appearance = 'light' | 'dark'

// ANSI fallback for light terminals: `white` slots are light there and vanish on the background.
const ANSI_LIGHT_SWAP: Record<string, string> = { white: 'black', whiteBright: 'blackBright' }

export function buildStyle(
  config: PrismantisConfig,
  cwd = process.cwd(),
  env = process.env,
  home = homedir(),
  appearance?: Appearance,
): BuiltStyle {
  const images = supportsKittyImages(env)
  if (config.theme === 'terminal') {
    const noctalia = resolveNoctaliaColors(env, home)
    if (noctalia.source === 'ansi-fallback') {
      const mode = appearance ?? noctalia.mode
      const paired = mode === 'light' ? config.lightTheme : config.darkTheme
      if (typeof paired === 'string' && (PRESET_NAMES as readonly string[]).includes(paired)) {
        const style = resolveStyle({ ...config, theme: paired })
        return { style: { ...style, images, octants: images, cwd, home }, noctalia: { ...noctalia, mode } }
      }
      const base = resolveStyle({ ...config, theme: 'catppuccin-mocha' })
      const theme = { ...ANSI_FALLBACK_THEME }
      if (mode === 'light') {
        for (const [key, value] of Object.entries(theme)) {
          const swap = ANSI_LIGHT_SWAP[value as string]
          if (swap) (theme as Record<string, unknown>)[key] = swap
        }
      }
      return {
        style: {
          ...base,
          theme,
          background: undefined,
          images,
          octants: images,
          cwd,
          home,
        },
        noctalia: { ...noctalia, mode },
      }
    }
    const basePreset = noctalia.mode === 'light' ? 'solarized-light' : 'catppuccin-mocha'
    const mergedOptions: Record<string, unknown> = {
      ...config,
      ...noctalia.options,
      theme: basePreset,
    }
    const style = resolveStyle(mergedOptions)
    return {
      style: {
        ...style,
        background: noctalia.background ?? style.background,
        images,
        octants: images,
        cwd,
        home,
      },
      noctalia,
    }
  }

  const style = resolveStyle(config)
  return {
    style: {
      ...style,
      images,
      octants: images,
      cwd,
      home,
    },
    noctalia: null,
  }
}

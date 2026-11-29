declare module 'claude-code' {
  import type { VElement, VNode } from '../jsx-runtime'

  export type RenderElement = VElement
  export type RenderNode = VNode
  export type RenderSurface = 'terminal' | 'desktop' | 'vscode' | 'mobile'
  export type PluginOptions = Record<string, unknown>

  export interface TextHoverProps {
    hover?: Record<string, unknown>
  }

  export interface ElementTable {
    Box: 'Box'
    Text: 'Text'
    Link: 'Link'
    Fragment: 'Fragment'
  }

  export interface ThemeColorInputs {
    fg?: string
    bg?: string
    accent?: string
    [key: string]: string | undefined
  }

  export interface ThemeColors {
    [key: string]: string | undefined
  }
}

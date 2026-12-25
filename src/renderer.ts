import { EL, h } from './jsx-runtime'
import { renderNode } from './ansi-layout'
import { parse } from './core/markdown'
import { drawDiagrams, type DiagramOptions } from './core/mermaid'
import {
  drawMath,
  replyRoom,
  renderBlocks,
  renderDiffCard,
  renderReply,
  renderToolRow,
  renderUserPrompt,
} from './core/render'
import type { Style } from './core/theme'

// Make h/Fragment available on globalThis for Prismantis .tsx modules compiled with jsxFactory: "h"
;(globalThis as Record<string, unknown>).h = h
;(globalThis as Record<string, unknown>).Fragment = 'Fragment'

export function renderAssistantLines(
  markdown: string,
  style: Style,
  columns: number,
  options: { isFirst?: boolean; corner?: boolean } & DiagramOptions = {},
): string[] {
  const safeCols = Math.max(24, columns)
  const blocks = parse(markdown, {
    numbers: style.highlightNumbers,
    paths: style.highlightPaths,
    latex: style.latex,
  })
  // What is left inside the reply's marker, or its border and padding. A row wider than the pane makes
  // OMP drop the whole reply for its own renderer.
  const bodyCols = safeCols - 2 - replyRoom(style)
  const diagramDrawn = drawDiagrams(EL, style, blocks, bodyCols, options)
  const drawn = style.latex ? drawMath(EL, style, blocks, diagramDrawn) : diagramDrawn
  const elements = renderBlocks(EL, style, blocks, bodyCols, drawn)
  const tree = renderReply(
    EL,
    style,
    elements,
    options.isFirst !== false,
    safeCols - 2,
    options.corner === true,
  )
  return renderNode(tree, safeCols)
}

export function renderUserLines(
  text: string,
  style: Style,
  columns: number,
  time?: string,
): string[] {
  const safeCols = Math.max(24, columns)
  const tree = renderUserPrompt(EL, style, text, safeCols, time)
  return renderNode(tree, safeCols)
}

export function renderDiffLines(
  output: unknown,
  style: Style,
  columns: number,
  id = 'diff',
  bare = false,
): string[] | null {
  const safeCols = Math.max(24, columns)
  const tree = renderDiffCard(EL, style, output, () => null, id, safeCols, bare)
  if (!tree) return null
  return renderNode(tree, safeCols)
}

export function renderToolRowLines(
  row: {
    tool: string
    input: Record<string, unknown>
    isRunning?: boolean
    isErrored?: boolean
    isInterrupted?: boolean
  },
  style: Style,
  columns: number,
): string[] {
  const safeCols = Math.max(24, columns)
  const tree = renderToolRow(
    EL,
    style,
    {
      tool: row.tool,
      input: row.input,
      isRunning: Boolean(row.isRunning),
      isErrored: Boolean(row.isErrored),
      isInterrupted: Boolean(row.isInterrupted),
    } as Parameters<typeof renderToolRow>[2],
    safeCols,
  )
  return renderNode(tree, safeCols)
}

import { deflateSync } from 'node:zlib'
import type { VElement, VNode } from './jsx-runtime'
import { width as graphemeWidth, graphemes } from './core/layout'

export type CellDimensions = { widthPx: number; heightPx: number }

// The host (Pi or OMP) supplies the terminal cell size; Kitty pie pictures use it for aspect ratio.
let getCellDimensions: () => CellDimensions = () => ({ widthPx: 9, heightPx: 20 })

export function setCellDimensionsProvider(provider: () => CellDimensions): void {
  getCellDimensions = provider
}

const ANSI_RE = /\x1b(?:\][^\x07\x1b]*(?:\x07|\x1b\\)|_[^\x1b]*\x1b\\|\[[0-9;?]*[ -/]*[@-~])/g

export function stripAnsi(s: string): string {
  return s.replace(ANSI_RE, '')
}

export function visibleWidth(s: string): number {
  return graphemeWidth(stripAnsi(s))
}

const NAMED_FG: Record<string, number> = {
  black: 30, red: 31, green: 32, yellow: 33, blue: 34, magenta: 35, cyan: 36, white: 37,
  gray: 90, grey: 90, blackBright: 90,
  redBright: 91, greenBright: 92, yellowBright: 93, blueBright: 94, magentaBright: 95, cyanBright: 96, whiteBright: 97,
}

const NAMED_BG: Record<string, number> = {
  black: 40, red: 41, green: 42, yellow: 43, blue: 44, magenta: 45, cyan: 46, white: 47,
  gray: 100, grey: 100, blackBright: 100,
  redBright: 101, greenBright: 102, yellowBright: 103, blueBright: 104, magentaBright: 105, cyanBright: 106, whiteBright: 107,
}

function parseHex(color: string): [number, number, number] | null {
  const m6 = /^#([0-9a-fA-F]{6})$/.exec(color)
  if (m6) {
    const n = parseInt(m6[1]!, 16)
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  }
  const m3 = /^#([0-9a-fA-F]{3})$/.exec(color)
  if (m3) {
    const h = m3[1]!
    return [parseInt(h[0]! + h[0]!, 16), parseInt(h[1]! + h[1]!, 16), parseInt(h[2]! + h[2]!, 16)]
  }
  return null
}

export function fgCode(color?: string): string {
  if (!color) return ''
  const rgb = parseHex(color)
  if (rgb) return `\x1b[38;2;${rgb[0]};${rgb[1]};${rgb[2]}m`
  if (color in NAMED_FG) return `\x1b[${NAMED_FG[color]}m`
  return ''
}

export function bgCode(color?: string): string {
  if (!color) return ''
  const rgb = parseHex(color)
  if (rgb) return `\x1b[48;2;${rgb[0]};${rgb[1]};${rgb[2]}m`
  if (color in NAMED_BG) return `\x1b[${NAMED_BG[color]}m`
  return ''
}

interface TextStyle {
  color?: string
  backgroundColor?: string
  bold?: boolean
  italic?: boolean
  dimColor?: boolean
  underline?: boolean
  strikethrough?: boolean
  url?: string
}

function styleOpen(st: TextStyle): string {
  let out = ''
  if (st.bold) out += '\x1b[1m'
  if (st.dimColor) out += '\x1b[2m'
  if (st.italic) out += '\x1b[3m'
  if (st.underline) out += '\x1b[4m'
  if (st.strikethrough) out += '\x1b[9m'
  if (st.color) out += fgCode(st.color)
  if (st.backgroundColor) out += bgCode(st.backgroundColor)
  return out
}

function applyStyle(text: string, st: TextStyle): string {
  if (!text) return ''
  const open = styleOpen(st)
  let out = open ? `${open}${text}\x1b[0m` : text
  if (st.url && !/[\x00-\x20\x7f-\x9f]/.test(st.url)) {
    out = `\x1b]8;;${st.url}\x07${out}\x1b]8;;\x07`
  }
  return out
}

interface Span {
  text: string
  style: TextStyle
}

function collectSpans(node: VNode, inherited: TextStyle, out: Span[]): void {
  if (node === null || node === undefined || typeof node === 'boolean') return
  if (typeof node === 'string' || typeof node === 'number') {
    out.push({ text: String(node), style: inherited })
    return
  }
  if (Array.isArray(node)) {
    for (const c of node) collectSpans(c, inherited, out)
    return
  }
  const p = node.props
  const isLink = node.type === 'Link'
  const next: TextStyle = {
    color: (p.color as string | undefined) ?? inherited.color,
    backgroundColor: (p.backgroundColor as string | undefined) ?? inherited.backgroundColor,
    bold: p.bold !== undefined ? Boolean(p.bold) : inherited.bold,
    italic: p.italic !== undefined ? Boolean(p.italic) : inherited.italic,
    dimColor: p.dimColor !== undefined ? Boolean(p.dimColor) : inherited.dimColor,
    underline: p.underline !== undefined ? Boolean(p.underline) : inherited.underline,
    strikethrough: p.strikethrough !== undefined ? Boolean(p.strikethrough) : inherited.strikethrough,
    url: ((isLink ? p.href ?? p.url : p.url) as string | undefined) ?? inherited.url,
  }
  // Prismantis links use href with an optional label or styled children, not Text's url prop.
  const children = isLink && node.children.length === 0
    ? [String(p.label ?? p.href ?? p.url ?? '')]
    : node.children
  for (const c of children) collectSpans(c, next, out)
}

function renderSpansToLines(spans: Span[], maxWidth: number, wrapMode?: string): string[] {
  // Split spans on explicit '\n'
  const rawLines: Span[][] = [[]]
  for (const sp of spans) {
    const parts = sp.text.split('\n')
    for (let i = 0; i < parts.length; i++) {
      if (i > 0) rawLines.push([])
      if (parts[i]!.length > 0) rawLines[rawLines.length - 1]!.push({ text: parts[i]!, style: sp.style })
    }
  }

  const outLines: string[] = []
  const noWrap = wrapMode === 'truncate' || wrapMode === 'truncate-end' || wrapMode === 'truncate-middle' || wrapMode === 'truncate-start' || wrapMode === 'none'

  for (const lineSpans of rawLines) {
    if (lineSpans.length === 0) {
      outLines.push('')
      continue
    }
    const totalW = lineSpans.reduce((acc, s) => acc + graphemeWidth(s.text), 0)
    if (totalW <= maxWidth || maxWidth <= 0) {
      outLines.push(lineSpans.map(s => applyStyle(s.text, s.style)).join(''))
      continue
    }
    if (noWrap) {
      // Truncate cleanly at maxWidth
      let used = 0
      let line = ''
      const limit = Math.max(1, maxWidth - (wrapMode === 'none' ? 0 : 1))
      for (const s of lineSpans) {
        let chunk = ''
        for (const g of graphemes(s.text)) {
          const gw = graphemeWidth(g)
          if (used + gw > limit) break
          chunk += g
          used += gw
        }
        if (chunk) line += applyStyle(chunk, s.style)
        if (used >= limit) break
      }
      if (wrapMode !== 'none' && totalW > maxWidth) line += '…'
      outLines.push(line)
      continue
    }

    // Word wrap preserving styles
    let cur = ''
    let curW = 0
    for (const s of lineSpans) {
      const tokens = s.text.match(/\S+|\s+/g) ?? []
      for (const tok of tokens) {
        const tw = graphemeWidth(tok)
        if (curW > 0 && curW + tw > maxWidth) {
          outLines.push(cur.replace(/\s+$/, ''))
          cur = ''
          curW = 0
          if (/^\s+$/.test(tok)) continue
        }
        if (tw > maxWidth) {
          // Break long word by grapheme
          let chunk = ''
          let cw = 0
          for (const g of graphemes(tok)) {
            const gw = graphemeWidth(g)
            if (curW + cw + gw > maxWidth && (curW + cw) > 0) {
              if (chunk) cur += applyStyle(chunk, s.style)
              outLines.push(cur)
              cur = ''
              curW = 0
              chunk = ''
              cw = 0
            }
            chunk += g
            cw += gw
          }
          if (chunk) {
            cur += applyStyle(chunk, s.style)
            curW += cw
          }
        } else {
          cur += applyStyle(tok, s.style)
          curW += tw
        }
      }
    }
    outLines.push(cur)
  }

  return outLines
}

const BORDERS: Record<string, { tl: string; t: string; tr: string; l: string; r: string; bl: string; b: string; br: string }> = {
  round: { tl: '╭', t: '─', tr: '╮', l: '│', r: '│', bl: '╰', b: '─', br: '╯' },
  single: { tl: '┌', t: '─', tr: '┐', l: '│', r: '│', bl: '└', b: '─', br: '┘' },
  double: { tl: '╔', t: '═', tr: '╗', l: '║', r: '║', bl: '╚', b: '═', br: '╝' },
  bold: { tl: '┏', t: '━', tr: '┓', l: '┃', r: '┃', bl: '┗', b: '━', br: '┛' },
  classic: { tl: '+', t: '-', tr: '+', l: '|', r: '|', bl: '+', b: '-', br: '+' },
}

function padLineRight(line: string, targetW: number, bg?: string): string {
  const w = visibleWidth(line)
  const pad = Math.max(0, targetW - w)
  if (!bg) return line + ' '.repeat(pad)
  const bgEsc = bgCode(bg)
  // Re-inject box background after any inner reset so background fills the whole row
  const painted = line.replace(/\x1b\[0m/g, `\x1b[0m${bgEsc}`)
  return `${bgEsc}${painted}${' '.repeat(pad)}\x1b[0m`
}

function isElement(node: VNode): node is VElement {
  return Boolean(node && typeof node === 'object' && !Array.isArray(node) && 'type' in node)
}

function isStretchClip(node: VNode): boolean {
  if (!isElement(node) || node.type !== 'Box' || node.props.flexDirection !== 'column' || node.children.length !== 1) return false
  // The core's clip wrapper has no height/spacing of its own. Do not classify decorated or
  // explicitly sized columns as rails: their own constraints must still contribute height.
  if (Object.keys(node.props).some(key => key !== 'key' && key !== 'flexDirection' && key !== 'minWidth')) return false
  const child = node.children[0]
  return isElement(child) && child.type === 'Box' && child.props.height === 0
    && Number(child.props.flexGrow ?? 0) > 0 && child.props.overflow === 'hidden'
}

function measureIntrinsicWidth(node: VNode, maxW: number): number {
  const lines = renderNode(node, maxW)
  let max = 0
  for (const l of lines) {
    const w = visibleWidth(l)
    if (w > max) max = w
  }
  return max
}

export function renderNode(node: VNode, maxWidth: number, inheritedBg?: string): string[] {
  if (node === null || node === undefined || typeof node === 'boolean') return []
  if (typeof node === 'string' || typeof node === 'number') {
    return renderSpansToLines([{ text: String(node), style: { backgroundColor: inheritedBg } }], maxWidth)
  }
  if (Array.isArray(node)) {
    const out: string[] = []
    for (const c of node) out.push(...renderNode(c, maxWidth, inheritedBg))
    return out
  }

  if (node.type === 'Fragment') {
    const out: string[] = []
    for (const c of node.children) out.push(...renderNode(c, maxWidth, inheritedBg))
    return out
  }

  if (node.type === 'Text' || node.type === 'Link') {
    const spans: Span[] = []
    collectSpans(node, { backgroundColor: inheritedBg }, spans)
    return renderSpansToLines(spans, maxWidth, node.props.wrap as string | undefined)
  }

  if (node.type === 'Image') {
    const src = node.props.source as { rgba?: string; width?: number; height?: number } | undefined
    const cols = Math.max(1, Number(node.props.columns ?? 16))
    const rows = Math.max(1, Number(node.props.rows ?? 8))
    if (!src?.rgba || !src.width || !src.height) return Array.from({ length: rows }, () => ' '.repeat(cols))
    const cell = (() => {
      try {
        return getCellDimensions()
      } catch {
        return { widthPx: 9, heightPx: 20 }
      }
    })()
    // Omit `c=` in Kitty graphics so Ghostty/Kitty preserves exact 1:1 pixel aspect ratio (a true circle),
    // and reserve enough horizontal spacer columns for the real cell aspect ratio so the legend sits cleanly beside it.
    // Emit one 1-row horizontal strip per line so fullscreen scroll views clip cleanly without bleeding over the editor.
    const reserveCols = Math.max(
      cols,
      Math.ceil((rows * cell.heightPx * (src.width / src.height)) / Math.max(1, cell.widthPx)),
    )
    const raw = Buffer.from(src.rgba, 'base64')
    const rowBytes = src.width * 4
    const CHUNK = 4096
    const blank = ' '.repeat(reserveCols)
    const lines: string[] = []
    for (let r = 0; r < rows; r++) {
      const y0 = Math.round((r * src.height) / rows)
      const y1 = Math.round(((r + 1) * src.height) / rows)
      const stripH = Math.max(1, y1 - y0)
      const slice = raw.subarray(y0 * rowBytes, y1 * rowBytes)
      const compressed = deflateSync(slice).toString('base64')
      const params = `a=T,f=32,o=z,s=${src.width},v=${stripH},r=1,C=1,q=2`
      let seq = ''
      if (compressed.length <= CHUNK) {
        seq = `\x1b_G${params};${compressed}\x1b\\`
      } else {
        for (let off = 0; off < compressed.length; off += CHUNK) {
          const chunk = compressed.slice(off, off + CHUNK)
          const last = off + CHUNK >= compressed.length
          if (off === 0) seq += `\x1b_G${params},m=1;${chunk}\x1b\\`
          else if (last) seq += `\x1b_Gm=0;${chunk}\x1b\\`
          else seq += `\x1b_Gm=1;${chunk}\x1b\\`
        }
      }
      lines.push(seq + blank)
    }
    return lines
  }

  // Box
  const p = node.props
  if (p.display === 'none') return []

  const dir = (p.flexDirection as string | undefined) ?? 'row'
  const marginTop = Number(p.marginTop ?? 0)
  const marginBottom = Number(p.marginBottom ?? 0)
  const marginLeft = Number(p.marginLeft ?? 0)
  const marginRight = Number(p.marginRight ?? 0)
  const padX = Number(p.paddingX ?? p.padding ?? 0)
  const padY = Number(p.paddingY ?? p.padding ?? 0)
  const padLeft = Number(p.paddingLeft ?? padX)
  const padRight = Number(p.paddingRight ?? padX)
  const padTop = Number(p.paddingTop ?? padY)
  const padBottom = Number(p.paddingBottom ?? padY)
  const rowGap = Number(p.rowGap ?? p.gap ?? 0)
  const colGap = Number(p.columnGap ?? p.gap ?? 0)
  const borderStyle = p.borderStyle as string | undefined
  const border = borderStyle ? (BORDERS[borderStyle] ?? BORDERS.round!) : null
  const borderTop = border ? p.borderTop !== false : false
  const borderBottom = border ? p.borderBottom !== false : false
  const borderLeft = border ? p.borderLeft !== false : false
  const borderRight = border ? p.borderRight !== false : false
  const borderColor = p.borderColor as string | undefined
  const bg = (p.backgroundColor as string | undefined) ?? inheritedBg
  const justify = (p.justifyContent as string | undefined) ?? 'flex-start'
  const align = (p.alignItems as string | undefined) ?? 'flex-start'

  const borderW = (borderLeft ? 1 : 0) + (borderRight ? 1 : 0)
  const availParentW = Math.max(1, maxWidth - marginLeft - marginRight)
  let explicitW: number | undefined
  if (typeof p.width === 'number') {
    explicitW = Math.min(p.width, availParentW)
  } else if (typeof p.width === 'string') {
    const pct = /^(\d+(?:\.\d+)?)%$/.exec(p.width.trim())
    if (pct) explicitW = Math.max(1, Math.floor((availParentW * Number(pct[1])) / 100))
  }
  const minW = typeof p.minWidth === 'number' ? p.minWidth : 0

  const availOuterW = explicitW ?? availParentW
  const innerMaxW = Math.max(1, availOuterW - borderW - padLeft - padRight)

  const children = node.children.filter(c => c !== null && c !== undefined && typeof c !== 'boolean')
  let contentLines: string[] = []

  if (dir === 'column') {
    let first = true
    for (const child of children) {
      const lines = renderNode(child, innerMaxW, bg)
      if (lines.length === 0) continue
      if (!first && rowGap > 0) {
        for (let g = 0; g < rowGap; g++) contentLines.push('')
      }
      first = false
      // Apply alignItems or child alignSelf
      const childAlign = isElement(child) ? ((child.props.alignSelf as string | undefined) ?? align) : align
      if (childAlign === 'flex-end' || childAlign === 'center') {
        for (const l of lines) {
          const w = visibleWidth(l)
          const space = Math.max(0, innerMaxW - w)
          const left = childAlign === 'center' ? Math.floor(space / 2) : space
          contentLines.push(' '.repeat(left) + l)
        }
      } else {
        contentLines.push(...lines)
      }
    }
  } else {
    // Row layout
    if (children.length === 1 && !isElement(children[0]!)) {
      contentLines = renderNode(children[0]!, innerMaxW, bg)
    } else if (p.flexWrap === 'wrap' && children.every(c => !isElement(c) || !Number(c.props.flexGrow ?? 0))) {
      // Wrapping row (Ink/Yoga semantics): children keep their natural width and move to a new
      // line when the current one is full, instead of being squeezed into narrower columns.
      const items = children.map(c => {
        const lines = renderNode(c, innerMaxW, bg)
        return { lines, w: lines.reduce((a, l) => Math.max(a, visibleWidth(l)), 0) }
      })
      const rowsOfItems: (typeof items)[] = []
      let lineW = 0
      for (const item of items) {
        const current = rowsOfItems.at(-1)
        if (current && lineW + colGap + item.w <= innerMaxW) {
          current.push(item)
          lineW += colGap + item.w
        } else {
          rowsOfItems.push([item])
          lineW = item.w
        }
      }
      contentLines = []
      for (const [i, line] of rowsOfItems.entries()) {
        if (i > 0) for (let g = 0; g < rowGap; g++) contentLines.push('')
        const height = line.reduce((a, item) => Math.max(a, item.lines.length), 0)
        for (let r = 0; r < height; r++) {
          contentLines.push(line.map(item => padLineRight(item.lines[r] ?? '', item.w, undefined)).join(' '.repeat(colGap)))
        }
      }
    } else if (children.length > 0) {
      const renderedChildren: { lines: string[]; w: number; grow: number }[] = []
      const gapsTotal = Math.max(0, children.length - 1) * colGap
      let fixedTotal = 0
      let growCount = 0

      // First pass: measure non-growing children
      const meta = children.map(c => {
        const grow = isElement(c) ? Number(c.props.flexGrow ?? 0) : 0
        const cWidth = isElement(c) && typeof c.props.width === 'number' ? c.props.width : undefined
        const shrink = isElement(c) && c.props.flexShrink !== undefined ? Number(c.props.flexShrink) : 1
        return { node: c, grow, cWidth, shrink, stretchClip: align === 'stretch' && isStretchClip(c) }
      })

      for (const m of meta) {
        if (m.grow > 0) {
          growCount += m.grow
        } else {
          const wLimit = m.cWidth ?? Math.max(1, innerMaxW - fixedTotal - gapsTotal)
          const lines = renderNode(m.node, wLimit, bg)
          const w = m.cWidth ?? lines.reduce((a, l) => Math.max(a, visibleWidth(l)), 0)
          fixedTotal += w
          renderedChildren.push({ lines, w, grow: 0 })
        }
      }

      // Second pass: render growing children into remaining space
      const remForGrow = Math.max(0, innerMaxW - fixedTotal - gapsTotal)
      const finalBlocks: { lines: string[]; w: number }[] = []
      let fixedIdx = 0
      for (const m of meta) {
        if (m.grow > 0) {
          const share = Math.max(1, Math.floor((remForGrow * m.grow) / growCount))
          const lines = renderNode(m.node, share, bg)
          finalBlocks.push({ lines, w: share })
        } else {
          const rc = renderedChildren[fixedIdx++]!
          finalBlocks.push({ lines: rc.lines, w: rc.w })
        }
      }

      // A zero-basis clipped rail stretches to its siblings, not to its oversized contents.
      // Keep its width and painted rows, but let normal content determine how many rows we emit.
      const sizingBlocks = finalBlocks.filter((_, i) => !meta[i]!.stretchClip)
      const maxH = (sizingBlocks.length ? sizingBlocks : finalBlocks).reduce((a, b) => Math.max(a, b.lines.length), 0)
      const totalUsedW = finalBlocks.reduce((a, b) => a + b.w, 0) + gapsTotal
      const targetRowW = explicitW !== undefined || justify === 'flex-end' || justify === 'space-between' || justify === 'center'
        ? Math.max(innerMaxW, totalUsedW)
        : totalUsedW
      const extra = Math.max(0, targetRowW - totalUsedW)

      for (let r = 0; r < maxH; r++) {
        let rowStr = ''
        if (justify === 'flex-end') rowStr += ' '.repeat(extra)
        else if (justify === 'center') rowStr += ' '.repeat(Math.floor(extra / 2))

        for (let i = 0; i < finalBlocks.length; i++) {
          if (i > 0) {
            if (justify === 'space-between' && finalBlocks.length > 1) {
              const between = Math.floor(extra / (finalBlocks.length - 1))
              rowStr += ' '.repeat(colGap + between)
            } else {
              rowStr += ' '.repeat(colGap)
            }
          }
          const b = finalBlocks[i]!
          const cell = b.lines[r] ?? ''
          rowStr += padLineRight(cell, b.w, undefined)
        }
        contentLines.push(rowStr)
      }
    }
  }

  // Determine box interior width
  const measuredContentW = contentLines.reduce((a, l) => Math.max(a, visibleWidth(l)), 0)
  let innerW = measuredContentW
  if (explicitW !== undefined) innerW = Math.max(1, explicitW - borderW - padLeft - padRight)
  else if (minW > 0) innerW = Math.max(innerW, minW - borderW - padLeft - padRight)
  else if (justify === 'flex-end' || justify === 'space-between' || justify === 'center') innerW = Math.max(innerW, innerMaxW)

  const boxInnerTotalW = innerW + padLeft + padRight
  const paddedLines: string[] = []
  for (let i = 0; i < padTop; i++) paddedLines.push(padLineRight('', boxInnerTotalW, bg))
  for (const l of contentLines) {
    const lineWithPad = ' '.repeat(padLeft) + l
    paddedLines.push(padLineRight(lineWithPad, boxInnerTotalW, bg))
  }
  for (let i = 0; i < padBottom; i++) paddedLines.push(padLineRight('', boxInnerTotalW, bg))

  const bgBleed = p.borderBackground === true && bg ? bgCode(bg) : ''
  const bcOpen = bgBleed + (borderColor ? fgCode(borderColor) : '')
  const bcClose = bcOpen ? '\x1b[0m' : ''
  const paintB = (s: string) => (bcOpen ? `${bcOpen}${s}${bcClose}` : s)

  const framed: string[] = []
  if (border && borderTop) {
    framed.push(paintB((borderLeft ? border.tl : '') + border.t.repeat(boxInnerTotalW) + (borderRight ? border.tr : '')))
  }
  for (const l of paddedLines) {
    framed.push((border && borderLeft ? paintB(border.l) : '') + l + (border && borderRight ? paintB(border.r) : ''))
  }
  if (border && borderBottom) {
    framed.push(paintB((borderLeft ? border.bl : '') + border.b.repeat(boxInnerTotalW) + (borderRight ? border.br : '')))
  }

  const out: string[] = []
  for (let i = 0; i < marginTop; i++) out.push('')
  const mLeft = ' '.repeat(marginLeft)
  for (const l of framed) out.push(mLeft + l)
  for (let i = 0; i < marginBottom; i++) out.push('')
  return out
}

export function renderToAnsi(node: VNode, columns: number): string {
  return renderNode(node, columns).join('\n')
}

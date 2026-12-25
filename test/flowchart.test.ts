import { expect, test } from 'bun:test'
import { DEFAULT_CONFIG, buildStyle } from '../src/config'
import { renderAssistantLines } from '../src/renderer'
import { squashRows } from '../src/termaid'
import { FLOW, plain, use, useFakeTermaid } from './fake-termaid'

useFakeTermaid()
const { style } = buildStyle({ ...DEFAULT_CONFIG, theme: 'nord' })

test('a flowchart goes sideways when it fits, top-down when it does not, in theme colors', () => {
  const wide = renderAssistantLines(FLOW, style, 80)
  expect(plain(wide)).toContain('Right')
  expect(new Set(wide.join('').match(/\x1b\[38;2;[\d;]+m/g)).size).toBeGreaterThan(2)
  const narrow = plain(renderAssistantLines(FLOW, style, 40))
  expect(narrow).toContain('Bottom')
  expect(narrow).not.toContain('Right')
  expect(narrow).toMatch(/┬─────┘ *\n *▼/)
})

test('no pane width wraps a flowchart inside its reply', () => {
  for (const replyStyle of ['off', 'bleed'] as const) {
    for (let columns = 40; columns <= 80; columns++) {
      const rows = plain(renderAssistantLines(FLOW, { ...style, replyStyle }, columns))
      expect(rows).toMatch(/│   Left   ├─+►│  Right   │|│  Bottom  │/)
      const kept = renderAssistantLines(FLOW, { ...style, replyStyle }, columns, { layouts: new Map([['flowchart TD\nA[One] --> B[Two]', 76]]) })
      // Three rows of picture, and the note when it is cut: wrapping would add more.
      const isCut = plain(kept).includes('cut off')
      const blank = plain(renderAssistantLines('x', { ...style, replyStyle }, columns)).split('\n').length - 1
      expect(kept.length - blank).toBe(isCut ? 4 : 3)
      expect(kept.every(row => Bun.stringWidth(row) <= columns)).toBe(true)
    }
  }
})

test('tables and code stay inside the reply at every width', () => {
  const table = '| you say | how it is found | time |\n|---|---|---|\n| "pass this message on to someone" | gemma picks Forward from the list of controls | 0.29 s |\n| "click the picture" | gemma looks at the screenshot itself | 1.1 s |'
  for (const replyStyle of ['off', 'solid', 'bubble', 'bleed', 'framed'] as const) {
    for (let columns = 24; columns <= 120; columns++) {
      const rows = renderAssistantLines(`${table}\n\n\`\`\`ts\nconst x = 1\n\`\`\``, { ...style, replyStyle }, columns)
      expect(Math.max(...rows.map(row => Bun.stringWidth(row)))).toBeLessThanOrEqual(columns)
      // A wrapped table leaves its corner alone at the start of a row.
      expect(plain(rows)).not.toMatch(/^[│ ]*─*┐/m)
    }
  }
})

test('without termaid, or when it fails, the built-in layout draws', () => {
  expect(plain(renderAssistantLines(FLOW.replace('One', 'BROKEN'), style, 80))).toContain('BROKEN')
  use('')
  const rows = plain(renderAssistantLines(FLOW, style, 80))
  expect(rows).toContain('One')
  expect(rows).not.toContain('Left')
})

test('repeated connector rows go, labels and boxes stay', () => {
  expect(squashRows('└─┬─┘\n  │\n  │\n yes\n  │\n  ▼')).toBe('└─┬─┘\n yes\n  │\n  ▼')
  expect(squashRows('日本 │\n     │\n     ▼')).toBe('日本 │\n     ▼')
  expect(squashRows('  ab\n  │\n  ▼')).toBe('  ab\n  │\n  ▼')
})

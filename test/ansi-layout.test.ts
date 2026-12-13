import { expect, test } from 'bun:test'
import { renderNode, stripAnsi, visibleWidth } from '../src/ansi-layout'
import { buildStyle, DEFAULT_CONFIG } from '../src/config'
import { h } from '../src/jsx-runtime'
import { renderAssistantLines } from '../src/renderer'

const style = buildStyle({ ...DEFAULT_CONFIG, theme: 'tokyo-night', replyStyle: 'off' }).style
const paragraph = 'A quoted paragraph with enough words to wrap onto a second row without needing dozens of empty rows. '.repeat(3)

for (const columns of [40, 80, 110, 170]) {
  test(`quotes follow their rendered content height at ${columns} columns`, () => {
    for (const body of [
      paragraph,
      `${paragraph}\n\nSecond paragraph.\n\n- First item\n- Second item`,
      `${paragraph}\n\n> A nested quote.\n>\n> Another nested paragraph.`,
      'Code:\n\n```ts\nconst value = 1\nconsole.log(value)\n```\n\n| Name | Value |\n| --- | --- |\n| One | Two |',
      '日本語と emoji 👩‍💻 stay visible. '.repeat(12),
    ]) {
      const quoted = body.split('\n').map(line => `> ${line}`).join('\n')
      const expected = renderAssistantLines(body, style, columns - 2)
      const rows = renderAssistantLines(quoted, style, columns)
      expect(rows.length).toBe(expected.length)
      expect(rows.every(row => visibleWidth(row) <= columns)).toBe(true)
      expect(stripAnsi(rows.at(-1)!).trim()).not.toBe('│')
    }
  })
}

test('clipped stretch rails do not determine row height on either side of the body', () => {
  const rail = h('Box', { flexDirection: 'column', minWidth: 2 },
    h('Box', { height: 0, flexGrow: 1, overflow: 'hidden' },
      h('Text', { color: 'cyan' }, '│ \n'.repeat(100))))
  const body = h('Box', { flexDirection: 'column', flexGrow: 1 }, h('Text', {}, 'First\nSecond\nThird'))
  for (const children of [[rail, body], [body, rail], [rail, body, rail]]) {
    const rows = renderNode(h('Box', { flexDirection: 'row', alignItems: 'stretch' }, children), 40).map(stripAnsi)
    expect(rows).toHaveLength(3)
    expect(rows[0]).toContain('First')
    expect(rows[1]).toContain('Second')
    expect(rows[2]).toContain('Third')
    expect(rows.every(row => row.includes('│'))).toBe(true)
  }
})

test('ordinary multiline children still determine stretch row height', () => {
  const tree = h('Box', { flexDirection: 'row', alignItems: 'stretch' },
    h('Text', {}, 'One\nTwo\nThree'), h('Text', {}, 'Short'))
  expect(renderNode(tree, 40).map(stripAnsi)).toHaveLength(3)
})

test('a framed reply ends shortly after its final quoted paragraph', () => {
  const quoted = paragraph.split('\n').map(line => `> ${line}`).join('\n')
  const framed = { ...style, replyStyle: 'bleed' as const, bubbleLabels: 'small' as const, agentLabel: 'OMP' }
  const rows = renderAssistantLines(`Before the quote.\n\n${quoted}\n\nAfter the quote.`, framed, 110).map(stripAnsi)
  const after = rows.findIndex(row => row.includes('After the quote.'))
  const lastQuote = rows.findLastIndex(row => row.includes('empty rows.'))
  expect(after - lastQuote).toBe(2)
  expect(rows.length).toBeLessThan(15)
  expect(rows.at(-1)).toContain('╯')
})

test('clipping detection preserves standalone rails, non-stretch rows and wrapper spacing', () => {
  const inner = h('Box', { height: 0, flexGrow: 1, overflow: 'hidden' }, h('Text', {}, '│\n│\n│'))
  const rail = h('Box', { flexDirection: 'column', minWidth: 1 }, inner)
  expect(renderNode(h('Box', { flexDirection: 'row', alignItems: 'stretch' }, rail), 40)).toHaveLength(3)
  expect(renderNode(h('Box', { flexDirection: 'row' }, rail, h('Text', {}, 'Short')), 40)).toHaveLength(3)
  const padded = h('Box', { flexDirection: 'column', minWidth: 1, paddingY: 1 }, inner)
  expect(renderNode(h('Box', { flexDirection: 'row', alignItems: 'stretch' }, padded, h('Text', {}, 'Short')), 40)).toHaveLength(5)
})

const linkTarget = 'https://github.com/can1357/oh-my-pi/discussions/21529'
const linkOpen = `\x1b]8;;${linkTarget}\x07`
const linkClose = '\x1b]8;;\x07'

test('links show their href by default, accept labels, and retain styled children', () => {
  for (const [node, label] of [
    [h('Link', { href: linkTarget }), linkTarget],
    [h('Link', { href: linkTarget, label: 'Discussion' }), 'Discussion'],
    [h('Link', { href: linkTarget }, h('Text', { bold: true, color: 'cyan' }, 'Discussion')), 'Discussion'],
    [h('Text', { color: 'cyan' }, h('Link', { href: linkTarget, label: 'Discussion' })), 'Discussion'],
    [h('Text', { url: linkTarget }, 'Discussion'), 'Discussion'],
  ] as const) {
    const rows = renderNode(node, 100)
    expect(rows.map(stripAnsi).join('')).toBe(label)
    expect(rows.join('')).toContain(linkOpen)
    expect(rows.join('')).toContain(linkClose)
    expect(visibleWidth(rows[0]!)).toBe(label.length)
  }
  const nested = renderNode(h('Link', { href: linkTarget }, h('Text', { bold: true }, 'Discussion')), 100)
  expect(nested[0]).toContain('\x1b[1m')
})

test('links never inject terminal controls through an unsafe target', () => {
  for (const suffix of ['\x07bad', '\x1b\\bad', '\nsecond-line', '\x9cbad', ' space']) {
    const rows = renderNode(h('Link', { href: linkTarget + suffix, label: 'Discussion' }), 100)
    expect(rows).toEqual(['Discussion'])
  }
})

for (const columns of [24, 40, 110, 170]) {
  test(`markdown URL and named links remain visible and linked at ${columns} columns`, () => {
    const label = 'Extension hook for submitted user messages'
    for (const replyStyle of ['off', 'bleed'] as const) {
      for (const [markdown, expected] of [
        [linkTarget, linkTarget],
        [`[${label}](${linkTarget})`, label],
        [`See [discussion](${linkTarget}) now.`, 'See discussion now.'],
      ] as const) {
        const rows = renderAssistantLines(markdown, { ...style, replyStyle }, columns)
        const plain = rows.map(stripAnsi).join('')
        // Ignore wrapping, padding, labels and frame characters when comparing the body.
        const compact = plain.replace(/[\s●╭╮╰╯│─]/g, '')
        expect(compact).toContain(expected.replace(/\s/g, ''))
        expect(rows.every(row => visibleWidth(row) <= columns)).toBe(true)
        expect(rows.join('')).toContain(linkOpen)
        for (const row of rows) {
          expect(row.split(linkOpen).length).toBe(row.split(linkClose).length)
        }
      }
    }
  })
}

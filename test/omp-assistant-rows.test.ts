import { afterEach, expect, test } from 'bun:test'
import { pathToFileURL } from 'node:url'
import { createRoot, signal, UiNode } from '@oh-my-pi/pi-tui'
import { paintNode, staticEnvironment } from '@oh-my-pi/pi-tui/term/paint'
import '@oh-my-pi/pi-tui/term/painters/index'
import { currentTheme } from '@oh-my-pi/pi-tui/theme/runtime'
import { visibleWidth } from '@oh-my-pi/pi-tui/text/width'
type RowsContext = { message: AssistantMessage; contentIndex: number; text: string; streaming: boolean }

import type { AssistantMessage } from '@oh-my-pi/pi-ai'

// Explicit isolation required. Never import the installed coding-agent as the system under test.
const source = process.env.OMP_ASSISTANT_ROWS_SOURCE
if (source && !source.startsWith('/tmp/')) throw new Error('Set OMP_ASSISTANT_ROWS_SOURCE=/tmp/.../packages/coding-agent/src')
const testRows = source ? test : test.skip
const load = (name: string) => import(pathToFileURL(`${source}/${name}`).href)
const { AssistantMessageBlock, renderAssistantRows } = source ? await load('ui/transcript/messages/assistant-message.tsx') : {}
const { assistantRowsAtWidth } = source ? await load('ui/styles/messages/assistant.ts') : {}
const cleanups: (() => void)[] = []
afterEach(() => { for (const dispose of cleanups.splice(0)) dispose() })

function message(text = 'Original answer'): AssistantMessage {
  return { role: 'assistant', content: [{ type: 'text', text }], api: 'openai-completions', provider: 'test', model: 'test', usage: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, totalTokens: 0, cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, total: 0 } }, stopReason: 'stop', timestamp: 123 }
}
function fixture(renderers: unknown[], options: Record<string, unknown> = {}) {
  return createRoot(dispose => {
    cleanups.push(dispose)
    const msg = signal(message())
    const rows = signal(renderers)
    const transient = signal(false)
    const node = AssistantMessageBlock({ model: { message: msg, transient, rowsRenderers: rows, reacts: false, actions: false, ...options } }) as UiNode
    const env = staticEnvironment(currentTheme())
    return { msg, rows, transient, node, paint: (width: number) => paintNode(env, node, width) }
  })
}
const strip = (s: string) => s.replace(/\x1b\[[0-9;:]*m/g, '')

testRows('real assistant painter passes full available width: no two-column border split on repeated resize', () => {
  const widths: number[] = []
  const f = fixture([() => ({ render(width: number) { widths.push(width); return [`┌${'─'.repeat(width - 2)}┐`, `│${'x'.repeat(width - 2)}│`, `└${'─'.repeat(width - 2)}┘`] } })])
  for (const width of [80, 78, 40, 26, 80, 78]) {
    const frame = f.paint(width)
    expect(frame.rows).toHaveLength(3)
    for (const row of frame.rows) expect(visibleWidth(row)).toBe(width)
    expect(frame.rows[0]).toBe(`┌${'─'.repeat(width - 2)}┐`)
  }
  expect(widths).toEqual(expect.arrayContaining([80, 78, 40, 26]))
})

testRows('tiny-width undefined returns stock without sticking after resize; render throw also falls back', () => {
  const f = fixture([() => ({ render: (w: number) => w < 26 ? undefined : ['custom'] })])
  expect(f.paint(25).rows.map(strip).join('\n')).toContain('Original answer')
  expect(f.paint(78).rows).toEqual(['custom'])
  expect(f.paint(25).rows.map(strip).join('\n')).toContain('Original answer')
  f.rows.set([() => ({ render() { throw new Error('paint') } })])
  expect(f.paint(78).rows.map(strip).join('\n')).toContain('Original answer')
})

testRows('first defined factory wins; factory throws/undefined continue; detached mutation cannot touch stored reply', () => {
  const original = message()
  const before = structuredClone(original)
  const contexts: unknown[] = []
  const picked = renderAssistantRows([
    (ctx: RowsContext) => { ctx.message.content = [{ type: 'text', text: 'mutated' }]; throw new Error('factory') },
    (ctx: RowsContext) => { contexts.push(ctx); return undefined },
    () => ({ render: () => ['first'] }),
    () => { throw new Error('must not run') },
  ], original, 7, 'Original answer', true)
  expect(picked.render(30)).toEqual(['first'])
  expect(contexts).toEqual([{ message: before, contentIndex: 7, text: 'Original answer', streaming: true }])
  expect(original).toEqual(before)
})

testRows('factory undefined/throw keeps existing string transforms and unmodified copy-answer payload', () => {
  let copied: string | undefined
  const f = fixture([() => undefined, () => { throw new Error('factory') }], {
    textRenderers: [() => 'String renderer fallback'],
    onAction: (_act: string, text: string) => { copied = text },
  })
  expect(f.paint(78).rows.map(strip).join('\n')).toContain('String renderer fallback')
  f.node.handlers.onAction?.('copy-answer', { type: 'action', key: '', act: 'copy-answer', mods: [] })
  expect(copied).toBe('Original answer')
  // The stored message remains the copy/export/model source even when its presentation changes.
  expect(f.msg().content).toEqual([{ type: 'text', text: 'Original answer' }])
})

testRows('streaming deltas rebuild factory, never mark custom stream rows stable, and gate refresh restores stock', () => {
  const seen: { text: string; streaming: boolean }[] = []
  const renderers = [(ctx: RowsContext) => { seen.push({ text: ctx.text, streaming: ctx.streaming }); return { render: () => [ctx.text] } }]
  const f = fixture(renderers)
  f.transient.set(true)
  expect(f.paint(78).stable ?? 0).toBe(0)
  f.msg.set(message('Delta changed'))
  expect(f.paint(78).rows).toEqual(['Delta changed'])
  expect(seen.at(-1)).toEqual({ text: 'Delta changed', streaming: true })
  f.transient.set(false)
  expect(f.paint(78).rows).toEqual(['Delta changed'])
  expect(seen.at(-1)?.streaming).toBe(false)
  f.rows.set([])
  expect(f.paint(78).rows.map(strip).join('\n')).toContain('Delta changed')
  f.rows.set(renderers)
  expect(f.paint(78).rows).toEqual(['Delta changed'])
})

testRows('raw route owns Mermaid and table text; stock subtree remains on per-width fallback', () => {
  for (const text of ['```mermaid\npie\n  "A" : 4\n```', '| a | b |\n|---|---|\n| 1 | 2 |']) {
    const f = fixture([() => ({ render: (w: number) => w >= 26 ? ['DRAWN CHART'] : undefined })], { tableCharts: false })
    f.msg.set(message(text))
    expect(f.paint(78).rows).toEqual(['DRAWN CHART'])
    expect(f.paint(25).rows.length).toBeGreaterThan(0)
    expect(f.msg().content).toEqual([{ type: 'text', text }])
  }
})

testRows('invalid raw rows fall back as a whole, safe SGR and OSC8 survive unchanged', () => {
  for (const bad of [['x\ny'], ['x\ry'], ['\x1b[2J'], ['\x1b]66;w=2;x\x07'], ['x'.repeat(41)], [3]]) {
    expect(assistantRowsAtWidth({ render: () => bad }, 40)).toBeUndefined()
    const f = fixture([() => ({ render: () => bad })])
    expect(f.paint(40).rows.map(strip).join('\n')).toContain('Original answer')
  }
  for (const good of ['\x1b[31mred\x1b[0m', '\x1b]8;;https://example.com\x07link\x1b]8;;\x07']) {
    expect(assistantRowsAtWidth({ render: () => [good] }, 40)).toEqual([good])
  }
})

testRows('real loader registers hook and real runner shares assistantText setting gate', async () => {
  const { loadExtensionFromFactory, ExtensionRuntime } = await load('extensibility/extensions/loader.ts')
  const { ExtensionRunner } = await load('extensibility/extensions/runner.ts')
  const { EventBus } = await load('utils/event-bus.ts')
  const { Settings } = await load('config/settings.ts')
  const { cfgExtensionAssistantTextRenderers } = await load('extensibility/settings.ts')
  const renderer = () => ({ render: () => ['registered'] })
  const runtime = new ExtensionRuntime()
  const extension = await loadExtensionFromFactory(
    (api: { registerAssistantRowsRenderer: (renderer: unknown) => void }) => api.registerAssistantRowsRenderer(renderer),
    '/tmp', new EventBus(), runtime,
  )
  expect(extension.assistantRowsRenderers).toEqual([renderer])
  const settings = Settings.isolated({ 'extensionRenderers.assistantText': false })
  const runner = new ExtensionRunner([extension], runtime, '/tmp', undefined, undefined, undefined, settings)
  expect(runner.getAssistantRowsRenderers()).toEqual([])
  cfgExtensionAssistantTextRenderers.override(settings, true)
  expect(runner.getAssistantRowsRenderers()).toEqual([renderer])
  cfgExtensionAssistantTextRenderers.override(settings, false)
  expect(runner.getAssistantRowsRenderers()).toEqual([])
})

testRows('per-width fallback matches stock figure tree and custom prose leaves thinking intact', () => {
  const text = 'Before\n\n```svg\n<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10"/></svg>\n```\n\nAfter'
  const stock = fixture([], { renderSvg: true, showImages: false })
  const custom = fixture([() => ({ render: (width: number) => width >= 26 ? ['CUSTOM FIGURE BLOCK'] : undefined })], { renderSvg: true, showImages: false })
  stock.msg.set(message(text))
  custom.msg.set(message(text))
  expect(custom.paint(25).rows).toEqual(stock.paint(25).rows)
  expect(custom.paint(78).rows).toEqual(['CUSTOM FIGURE BLOCK'])
  const withThinking = message()
  withThinking.content.unshift({ type: 'thinking', thinking: 'Keep this thought' })
  const f = fixture([() => ({ render: () => ['CUSTOM ANSWER'] })], { expandThinking: true })
  f.msg.set(withThinking)
  const output = f.paint(78).rows.map(strip).join('\n')
  expect(output).toContain('Keep this thought')
  expect(output).toContain('CUSTOM ANSWER')
})

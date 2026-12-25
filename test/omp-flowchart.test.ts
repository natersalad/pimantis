import { afterAll, beforeAll, expect, test } from 'bun:test'
import pimantis from '../src/omp-extension'
import { FLOW, dir, plain, useFakeTermaid } from './fake-termaid'

const previousAgentDir = process.env.PIMANTIS_AGENT_DIR
beforeAll(() => { process.env.PIMANTIS_AGENT_DIR = dir })
afterAll(() => {
  if (previousAgentDir === undefined) delete process.env.PIMANTIS_AGENT_DIR
  else process.env.PIMANTIS_AGENT_DIR = previousAgentDir
})
useFakeTermaid()

test('OMP keeps the layout on resize, cuts what does not fit, and refresh lays it out again', async () => {
  type Api = Parameters<typeof pimantis>[0]
  type RowsRenderer = Parameters<NonNullable<Api['registerAssistantRowsRenderer']>>[0]
  let rowsRenderer: RowsRenderer | undefined
  let handler: Parameters<Api['registerCommand']>[1]['handler'] | undefined
  pimantis({
    on() {},
    registerAssistantRowsRenderer(value) { rowsRenderer = value },
    registerAssistantTextRenderer() {},
    registerMessageRenderer() {},
    registerCommand(_name, options) { handler = options.handler },
    sendMessage() {},
  })
  const redrawn: number[] = []
  const ctx = { cwd: dir, hasUI: false, ui: {
    notify() {},
    custom: async () => { throw new Error('No overlay in this test') },
    rerenderMessage(timestamp: number) { redrawn.push(timestamp) },
  } }
  const reply = (timestamp: number, text = FLOW, streaming = false) => rowsRenderer!({ message: { timestamp }, contentIndex: 0, text, streaming })!
  const open = plain(reply(1, FLOW.slice(0, -4), true).render(80)!)
  expect(open).toContain('drawing flowchart')
  expect(open).not.toContain('One')

  expect(plain(reply(1).render(80)!)).toContain('Right')
  const cut = reply(1).render(40)!
  expect(plain(cut)).toContain('Left')
  expect(plain(cut)).toContain('…')
  expect(plain(cut)).toContain('/pimantis refresh')
  expect(cut.every(row => Bun.stringWidth(row) <= 40)).toBe(true)
  // A reply that arrives after the resize uses the new width.
  expect(plain(reply(2).render(40)!)).toContain('Bottom')
  expect(plain(reply(2).render(80)!)).toContain('Bottom')

  await handler!('refresh', ctx)
  expect(redrawn).toEqual([1, 2])
  expect(plain(reply(1).render(40)!)).toContain('Bottom')
  await handler!('refresh', ctx)
  expect(plain(reply(2).render(80)!)).toContain('Right')
})

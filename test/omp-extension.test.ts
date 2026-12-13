import { expect, test } from 'bun:test'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { stripVTControlCharacters } from 'node:util'
import pimantis from '../src/omp-extension'
import { setAgentDirOverride } from '../src/config'

test('OMP prompts frame, wrap tabs and Unicode, toggle, timestamp, and tolerate stock OMP', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'pimantis-omp-test-'))
  const previous = process.env.PIMANTIS_AGENT_DIR
  process.env.PIMANTIS_AGENT_DIR = dir
  writeFileSync(join(dir, 'pimantis.json'), JSON.stringify({ enabled: true, promptStyle: 'framed', bubbleLabels: 'large', clock: 'off' }))
  try {
    type Api = Parameters<typeof pimantis>[0]
    type Renderer = Parameters<NonNullable<Api['registerUserMessageRenderer']>>[0]
    type Handler = Parameters<Api['registerCommand']>[1]['handler']
    let renderer: Renderer | undefined
    let handler: Handler | undefined
    const notices: string[] = []
    const api: Api = {
      on() {},
      registerAssistantTextRenderer() {},
      registerUserMessageRenderer(value) { renderer = value },
      registerMessageRenderer() {},
      registerCommand(_name, options) { handler = options.handler },
      sendMessage() {},
    }
    const ctx = { cwd: dir, hasUI: false, ui: {
      notify(text: string) { notices.push(text) },
      custom: async () => { throw new Error('This test does not open the setup overlay') },
    } }
    pimantis(api)
    expect(renderer).toBeDefined()
    expect(handler).toBeDefined()
    const at = Date.now()
    const input = { text: 'What is the OpenAI live steering setting?', timestamp: at, liveSteered: false }
    for (const width of [40, 110]) {
      const rows = renderer!(input)!.render(width)
      const plain = stripVTControlCharacters(rows.join('\n'))
      expect(plain).toContain('You')
      expect(plain).toContain('╭')
      expect(plain).toContain('╯')
      expect(rows.every(row => Bun.stringWidth(row) <= width)).toBe(true)
      expect(plain.split('\n').find(row => row.includes('╭'))).toMatch(/^ +╭/)
    }
    const text = 'First line: literal?\nSecond line: tabs\there, emoji 👩‍💻 and 日本語.\n' + 'Long wrapping content. '.repeat(15)
    const multiline = { ...input, text }
    for (const width of [40, 110]) {
      const rows = renderer!(multiline)!.render(width)
      expect(rows.every(row => Bun.stringWidth(row) <= width && !row.includes('\t'))).toBe(true)
      const body = stripVTControlCharacters(rows.join('\n')).split('\n').filter(row => row.includes('│'))
      expect(body.every(row => row.trimEnd().endsWith('│'))).toBe(true)
    }
    expect(multiline.text).toBe(text)
    expect(renderer!({ ...input, text: '   ' })).toBeUndefined()
    await handler!('off', ctx)
    expect(renderer!(input)).toBeUndefined()
    await handler!('on', ctx)
    expect(renderer!(input)).toBeDefined()
    await handler!('set promptStyle off', ctx)
    expect(renderer!(input)).toBeUndefined()
    await handler!('set promptStyle framed', ctx)
    await handler!('set clock 24h', ctx)
    const d = new Date(at)
    const time = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
    expect(stripVTControlCharacters(renderer!(input)!.render(110).join('\n'))).toContain(time)
    const stockApi = { ...api }
    delete stockApi.registerUserMessageRenderer
    pimantis(stockApi)
    await handler!('status', ctx)
    expect(notices.at(-1)).toContain('requires OMP user-message hook')
  } finally {
    if (previous === undefined) delete process.env.PIMANTIS_AGENT_DIR
    else process.env.PIMANTIS_AGENT_DIR = previous
    setAgentDirOverride(undefined)
    rmSync(dir, { recursive: true, force: true })
  }
})

test('OMP direct reply rows use paint width, reflow without stripes, and keep legacy hosts working', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'pimantis-omp-rows-'))
  const previous = process.env.PIMANTIS_AGENT_DIR
  process.env.PIMANTIS_AGENT_DIR = dir
  writeFileSync(join(dir, 'pimantis.json'), JSON.stringify({
    enabled: true, replyStyle: 'bleed', bubbleLabels: 'off', theme: 'terminal',
  }))
  try {
    type Api = Parameters<typeof pimantis>[0]
    type RowsRenderer = Parameters<NonNullable<Api['registerAssistantRowsRenderer']>>[0]
    type TextRenderer = Parameters<Api['registerAssistantTextRenderer']>[0]
    type Handler = Parameters<Api['registerCommand']>[1]['handler']
    let rowsRenderer: RowsRenderer | undefined
    let textRenderer: TextRenderer | undefined
    let handler: Handler | undefined
    const api: Api = {
      on() {},
      registerAssistantRowsRenderer(value) { rowsRenderer = value },
      registerAssistantTextRenderer(value) { textRenderer = value },
      registerMessageRenderer() {},
      registerCommand(_name, options) { handler = options.handler },
      sendMessage() {},
    }
    const ctx = { cwd: dir, hasUI: false, ui: {
      notify() {},
      custom: async () => { throw new Error('No overlay in this test') },
    } }
    pimantis(api)
    expect(rowsRenderer).toBeDefined()
    expect(textRenderer).toBeUndefined()
    const text = 'Read individual notes on demand. That keeps the entire repo out of every request. '
      + 'Project notes are still uncommitted; do not silently sweep them into a push. 日本語 👩‍💻'
    const input = { message: { timestamp: Date.now() }, contentIndex: 0, text, streaming: false }
    const original = structuredClone(input)
    const component = rowsRenderer!(input)!
    for (const width of [80, 78, 40, 26, 120, 78, 80]) {
      const rows = component.render(width)!
      const plain = rows.map(stripVTControlCharacters)
      expect(rows.length).toBeGreaterThan(2)
      expect(rows.every(row => Bun.stringWidth(row) <= width)).toBe(true)
      expect(plain.filter(row => row.includes('╭')).length).toBe(1)
      expect(plain.filter(row => row.includes('╯')).length).toBe(1)
      // Every interior row keeps both borders: no wrapped-off right rail or extra dark row.
      expect(plain.slice(1, -1).every(row => row.trim().startsWith('│') && row.trim().endsWith('│'))).toBe(true)
      expect(rows.every(row => !row.includes('\n') && !row.includes('\r'))).toBe(true)
    }
    expect(component.render(25)).toBeUndefined()
    expect(component.render(1)).toBeUndefined()
    expect(input).toEqual(original)
    expect(rowsRenderer!({ ...input, text: '  ' })).toBeUndefined()
    const stream = rowsRenderer!({ ...input, text: 'A growing reply', streaming: true })!
    expect(stripVTControlCharacters(stream.render(78)!.join('\n'))).toContain('A growing reply')
    const settled = rowsRenderer!({ ...input, text: 'A growing reply is complete.', streaming: false })!
    expect(stripVTControlCharacters(settled.render(78)!.join('\n'))).toContain('is complete.')
    for (const diagram of [
      'pie title Cost\n"Reads" : 46\n"Writes" : 54',
      'xychart-beta\nx-axis ["A", "B"]\ny-axis 0 --> 100\nbar [83, 28]',
      'flowchart LR\nA[Cache] --> B[Read]',
    ]) {
      const chart = rowsRenderer!({ ...input, text: '```mermaid\n' + diagram + '\n```' })!
      for (const width of [78, 40]) {
        const rows = chart.render(width)!
        expect(rows.every(row => Bun.stringWidth(row) <= width)).toBe(true)
        expect(stripVTControlCharacters(rows.join('\n'))).not.toContain('```mermaid')
      }
    }
    await handler!('off', ctx)
    expect(rowsRenderer!(input)).toBeUndefined()
    expect(component.render(78)).toBeUndefined()
    await handler!('on', ctx)
    expect(rowsRenderer!(input)!.render(78)).toBeDefined()
    // The optional hook must not break an unpatched OMP host.
    const legacyApi = { ...api }
    delete legacyApi.registerAssistantRowsRenderer
    pimantis(legacyApi)
    expect(textRenderer).toBeDefined()
    expect(textRenderer!(input)).toContain('\x1b[')
    expect(input).toEqual(original)
  } finally {
    if (previous === undefined) delete process.env.PIMANTIS_AGENT_DIR
    else process.env.PIMANTIS_AGENT_DIR = previous
    setAgentDirOverride(undefined)
    rmSync(dir, { recursive: true, force: true })
  }
})

test('rerendering tracked replies terminates when the host redraws synchronously', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'pimantis-omp-rerender-'))
  const previous = process.env.PIMANTIS_AGENT_DIR
  process.env.PIMANTIS_AGENT_DIR = dir
  writeFileSync(join(dir, 'pimantis.json'), JSON.stringify({ enabled: true }))
  try {
    type Api = Parameters<typeof pimantis>[0]
    type RowsRenderer = Parameters<NonNullable<Api['registerAssistantRowsRenderer']>>[0]
    type Handler = Parameters<Api['registerCommand']>[1]['handler']
    let rowsRenderer: RowsRenderer | undefined
    let handler: Handler | undefined
    const api: Api = {
      on() {},
      registerAssistantRowsRenderer(value) { rowsRenderer = value },
      registerAssistantTextRenderer() {},
      registerMessageRenderer() {},
      registerCommand(_name, options) { handler = options.handler },
      sendMessage() {},
    }
    const replies = [1, 2, 3].map(timestamp => ({ message: { timestamp }, contentIndex: 0, text: `Reply ${timestamp}`, streaming: false }))
    let redraws = 0
    const ctx = { cwd: dir, hasUI: false, ui: {
      notify() {},
      custom: async () => { throw new Error('No overlay in this test') },
      // Like OMP's live dock: a redraw runs the reply renderer before returning, which re-tracks the reply.
      rerenderMessage(timestamp: number) {
        if (++redraws > 100) throw new Error('rerenderAll did not terminate')
        rowsRenderer!(replies.find(r => r.message.timestamp === timestamp)!)
      },
    } }
    pimantis(api)
    for (const reply of replies) rowsRenderer!(reply)
    await handler!('on', ctx)
    expect(redraws).toBe(replies.length)
  } finally {
    if (previous === undefined) delete process.env.PIMANTIS_AGENT_DIR
    else process.env.PIMANTIS_AGENT_DIR = previous
    setAgentDirOverride(undefined)
    rmSync(dir, { recursive: true, force: true })
  }
})

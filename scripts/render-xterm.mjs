import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const xtermDir = join(root, 'node_modules', '@xterm', 'xterm')

export function renderAnsiToPng(ansiBytes, outPng, opts = {}) {
  const cols = opts.cols ?? 110
  const rows = opts.rows ?? 38
  const bg = opts.background ?? '#1a1b26'
  const fg = opts.foreground ?? '#c0caf5'
  const fontSize = opts.fontSize ?? 14
  const chrome = [
    process.env.CHROME,
    '/usr/bin/chromium',
    '/usr/bin/google-chrome',
    '/opt/pw-browsers/chromium',
  ].find(p => p && existsSync(p))
  if (!chrome) throw new Error('No Chromium/Chrome binary found')

  const dir = mkdtempSync(join(tmpdir(), 'pi-prismantis-shot-'))
  try {
    const html = join(dir, 'term.html')
    const data = Buffer.isBuffer(ansiBytes)
      ? ansiBytes.toString('base64')
      : Buffer.from(ansiBytes, 'utf8').toString('base64')
    const js = readFileSync(join(xtermDir, 'lib', 'xterm.js'), 'utf8')
    const css = readFileSync(join(xtermDir, 'css', 'xterm.css'), 'utf8')

    // Compute tight pixel size so xterm matches exact rows/cols with zero dead void
    const cellW = Math.ceil(fontSize * 0.62)
    const cellH = Math.ceil(fontSize * 1.18)
    const winW = Math.max(760, cols * cellW + 32)
    const winH = Math.max(160, rows * cellH + 32)

    writeFileSync(
      html,
      `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
${css}
html, body { margin: 0; padding: 0; background: ${bg}; overflow: hidden; }
#t { padding: 14px; display: inline-block; }
.xterm-rows span, .xterm-rows div { unicode-bidi: bidi-override; direction: ltr; }
</style>
</head>
<body>
<div id="t"></div>
<script>${js}</script>
<script>
const term = new Terminal({
  cols: ${cols},
  rows: ${rows},
  fontFamily: '"JetBrainsMono Nerd Font", "JetBrains Mono", "Fira Code", "DejaVu Sans Mono", monospace',
  fontSize: ${fontSize},
  lineHeight: 1.0,
  letterSpacing: 0,
  customGlyphs: true,
  theme: { background: '${bg}', foreground: '${fg}' },
  allowProposedApi: true,
  convertEol: true,
});
term.open(document.getElementById('t'));
const raw = Uint8Array.from(atob('${data}'), c => c.charCodeAt(0));
term.write(raw);
</script>
</body>
</html>`,
    )
    rmSync(outPng, { force: true })
    try {
      execFileSync(
        chrome,
        [
          '--headless=new',
          '--disable-gpu',
          '--no-first-run',
          '--no-sandbox',
          `--user-data-dir=${join(dir, 'profile')}`,
          '--hide-scrollbars',
          `--window-size=${winW},${winH}`,
          '--virtual-time-budget=3000',
          `--screenshot=${outPng}`,
          `file://${html}`,
        ],
        { stdio: 'ignore', timeout: 45000 },
      )
    } catch (error) {
      if (!existsSync(outPng) || statSync(outPng).size === 0) throw error
    }
    return outPng
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [inputPath, outPng, colsArg, rowsArg, bgArg, fgArg] = process.argv.slice(2)
  if (!inputPath || !outPng) {
    console.error('Usage: node scripts/render-xterm.mjs <input.ansi> <out.png> [cols] [rows] [bg] [fg]')
    process.exit(1)
  }
  const bytes = readFileSync(inputPath)
  renderAnsiToPng(bytes, outPng, {
    cols: colsArg ? Number(colsArg) : 110,
    rows: rowsArg ? Number(rowsArg) : 38,
    background: bgArg || '#1a1b26',
    foreground: fgArg || '#c0caf5',
  })
  console.log(outPng)
}

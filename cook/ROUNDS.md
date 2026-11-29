# Cook ledger: pi-prismantis

Started: 2026-11-29 09:42 PST
Time: floor none | cap 3h
Bar: composition 95 | light 95 | color 95 | materials 95 | detail 95
Calibration offset: none yet
Usage: normal pacing, never 100%
Gate: stills approved pending user review | final render not started
Best so far: round 2, `cook/stills/r02/`, pushed to `natersalad/pi-prismantis`

## Decisions

- 09:42 PST: Using `pi.registerMarkdownTransformer` + a targeted sentinel-gated `Markdown.prototype.render` wrapper so Pi's native TUI viewport displays full Prismantis ANSI/box/chart/mermaid/table/bubble output without double-parsing by `marked`, while leaving non-Prismantis Markdown untouched.
- 09:43 PST: Copying Prismantis's MIT-licensed core modules from `/home/nathanw/.claude/plugins/marketplaces/prismantis/plugin/hooks/` into `src/core/` with `THIRD_PARTY_NOTICES.md` and `LICENSE-PRISMANTIS`, then writing `src/ansi-layout.ts` to render Prismantis's `RenderNode` virtual tree directly to Pi terminal lines.
- 09:44 PST: Installing into Nathan's current Pi setup (`~/.pi/agent/settings.json`) as a local Pi package (`~/Projects/pi-prismantis`) and pushing every milestone to private GitHub repo `natersalad/pi-prismantis`.
- 09:48 PST: Added Noctalia user template `~/.config/noctalia/pi-prismantis-theme.json` -> `~/.pi/agent/themes/prismantis-terminal.json` so Pi's own chrome hot-reloads live on wallpaper and light/dark switches alongside our file-watched Prismantis renderer.
- 09:51 PST: Set `lineHeight: 1.0`, `letterSpacing: 0`, `customGlyphs: true` in `scripts/render-xterm.mjs`, added percentage width parsing to `src/ansi-layout.ts`, switched default `promptStyle` to `'wide'`, and auto-sized screenshot rows to eliminate all seams and clipping.

## User feedback inbox

(none yet)

---

## Round 01

Time: 09:42 to 09:51 PST | total elapsed 0.15h
Usage: not readable
Focus: initial full-pipeline render across all 8 shots (S01-S08)

Changes:
- Ported Prismantis MIT core (`src/core/`), built `src/ansi-layout.ts`, `src/noctalia.ts`, `src/config.ts`, `src/renderer.ts`, `src/extension.ts`, and 19 Pi themes.
- Built headless background capture harness (`scripts/capture-pty.py`, `scripts/render-xterm.mjs`, `scripts/cook-round.ts`).

Stills: `cook/stills/r01/` | Side by side: `cook/compare/r01/`

Scores, eyeballed: critic median (2 fresh-context critics: inherit + flash)

| Shot | Comp | Light | Color | Materials | Detail | vs last round |
|---|---|---|---|---|---|---|
| S01 | 62 | 76 | 74 | 59 | 53 | first |
| S02 | 63 | 75 | 73 | 73 | 58 | first |
| S03 | 69 | 81 | 84 | 58 | 58 | first |
| S04 | 50 | 74 | 64 | 59 | 51 | first |
| S05 | 56 | 58 | 43 | 70 | 54 | first |
| S06 | 61 | 73 | 80 | 68 | 57 | first |
| S08 | 77 | 87 | 90 | 67 | 71 | first |

Top gaps from critics:
1. Row/column seams in `█` bars and `│` box borders (`lineHeight: 1.15` in xterm.js).
2. Prompt box right-aligned and clipped at top; S04/S07 clipped and S08 had dead bottom void (hardcoded `rows` and missing percentage width support).
3. Chart y-axis stretched to `2500` because of explicit `y-axis 0 --> 2200`.

Stop check: bar no -> Round 02.

---

## Round 02

Time: 09:51 to 09:53 PST | total elapsed 0.18h
Usage: not readable
Focus: seamless box/bar rendering, left-aligned full-width prompt boxes, exact row framing, and Noctalia live light mode verification

Changes:
- `scripts/render-xterm.mjs`: set `lineHeight: 1.0`, `letterSpacing: 0`, `customGlyphs: true`, tight window height.
- `src/ansi-layout.ts`: added percentage width parsing (`"68%"`, `"100%"`).
- `src/config.ts`: switched default `promptStyle` to `'wide'`.
- `scripts/cook-round.ts`: dynamic row count (`lines.length + 1`) and removed explicit `2200` y-axis cap.

Stills: `cook/stills/r02/` | Side by side: `cook/compare/r02/`
Visual check: All vertical bar seams eliminated (solid bars in S01, S03, S07), zero clipping on S01/S04/S06/S07, tight crop on S08 matching R12-figure.png, Noctalia light theme crisp and accurate.
Installed into `~/.pi/agent/settings.json` and pushed to `natersalad/pi-prismantis`.
Gate: presenting stills to user for review.

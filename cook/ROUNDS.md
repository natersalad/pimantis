# Cook ledger: pi-prismantis

Started: 2026-11-29 09:42 PST
Time: floor none | cap 3h
Bar: composition 95 | light 95 | color 95 | materials 95 | detail 95
Calibration offset: none yet
Usage: normal pacing, never 100%
Gate: stills approved no | final render not started
Best so far: none yet

## Decisions

- 09:42 PST: Using `pi.registerMarkdownTransformer` + a targeted sentinel-gated `Markdown.prototype.render` wrapper so Pi's native TUI viewport displays full Prismantis ANSI/box/chart/mermaid/table/bubble output without double-parsing by `marked`, while leaving non-Prismantis Markdown untouched.
- 09:43 PST: Copying Prismantis's MIT-licensed core modules from `/home/nathanw/.claude/plugins/marketplaces/prismantis/plugin/hooks/` into `src/core/` with `THIRD_PARTY_NOTICES.md` and `LICENSE`, then writing a clean ANSI renderer (`src/ansi-renderer.ts`) that renders Prismantis's `RenderNode` virtual tree directly to Pi terminal lines.
- 09:44 PST: Installing into Nathan's current Pi setup (`~/.pi/agent/settings.json`) as a local Pi package (`~/Projects/pi-prismantis`) and pushing every milestone to private GitHub repo `natersalad/pi-prismantis`.

## User feedback inbox

(none yet)

---

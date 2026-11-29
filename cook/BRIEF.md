# Brief: pi-prismantis

Target: Port the Prismantis UI plugin (NahumLitvin/prismantis) into Nathan's current Pi setup (`~/.pi/agent`) as a Pi package/extension, matching Prismantis's visual layout, markdown/table/chart/mermaid/code/diff/prompt/tool rendering, `/prismantis` settings & demo, and wiring `terminal` theme to Noctalia's dynamic light/dark palette with fallback to terminal colors. Stack: TypeScript/ESM Pi package (`@earendil-works/pi-coding-agent` 1.5.2, `@earendil-works/pi-tui`), adapting Prismantis's MIT-licensed rendering core with attribution.
References: cook/refs/R01-layout.png through cook/refs/R12-figure.png (from local Prismantis `docs/`), recreate closely.
Bar: composition 95 | light 95 | color 95 | materials 95 | detail 95.
Calibration offset: none yet.
Rules: Adapt Prismantis MIT modules with THIRD_PARTY_NOTICES.md. No network calls at runtime. No hardcoded desktop colors in the `terminal` theme (read Noctalia live palette with fallback to terminal ANSI/system colors; support both light and dark modes, plus all 18 Prismantis built-in presets like `tokyo-night`, `catppuccin-mocha`, `solarized-light`, `dracula`, `gruvbox-dark`, `nord`, `rose-pine`). Background headless testing only (Python PTY + headless Chromium + xterm.js); never open windows on Nathan's screen.
Time: cap 3h. Started: 2026-11-29 09:42 PST.
Usage: normal pacing, never 100%.
Hardware: Linux desktop, headless Chromium + xterm.js for offscreen PNG capture.
Deliverable: Local Pi package at `~/Projects/pi-prismantis` installed into `~/.pi/agent/settings.json`, Noctalia user template/hook wired for live light/dark updates, approved comparison stills in `cook/compare/`, pushed to private GitHub repo `natersalad/pi-prismantis` after every small win.
Permissions: download npm dev deps (xterm for headless capture) yes, push to private repo `natersalad/pi-prismantis` yes, publish publicly no.
User's words: "1.lets just put it directly in my current pi setup as a plugin 2.lets try to copy it 3.we have a skill that follows noctailia colors, look how we do it fo rprismanits in our claude code plugin config. 4.default its good, shouldn't take that long since we are basically copying code right? 5. push it to a private repo called pi-prismantis after every small win 6. nothing do it all!"

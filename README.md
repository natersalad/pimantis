# pimantis

Prismantis UI renderer and Noctalia dynamic theming for Pi (`@earendil-works/pi-coding-agent` 1.5+).

Ported from [NahumLitvin/prismantis](https://github.com/NahumLitvin/prismantis) (MIT) with full attribution in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and [LICENSE-PRISMANTIS](LICENSE-PRISMANTIS).

## What it does

- Renders assistant replies and user prompts in Pi's interactive TUI using Prismantis's layout engine: rounded prompt boxes, underlined/banner headings, colored alert callouts, formatted tables (box, rules, grid, minimal, plus status/test/bench/schema/compare/api/kv/group table skins), smooth Kitty graphics pie charts, bar/line charts, Mermaid diagrams (flowcharts, sequence, gitGraph, kanban, mindmap, quadrant, journey), custom `figure` blocks, and Prism syntax-highlighted code blocks.
- Ships all 19 Prismantis color presets as Pi themes (`themes/pimantis-*.json`), plus the `terminal` theme.
- The `terminal` theme reads Noctalia's live palette (`~/.cache/noctalia/prismantis-colors.json` or `~/.config/noctalia/colors.json`) in both light and dark modes, watches for live wallpaper and mode changes, and falls back to terminal ANSI colors when Noctalia is not installed.

## Commands

- `/pimantis` or `/pimantis status`: show active theme, Noctalia sync status, and style settings.
- `/pimantis setup [step]`: side-by-side interactive wizard with live previews for every setting.
- `/pimantis theme <name>`: switch between `terminal`, `tokyo-night`, `catppuccin-mocha`, `catppuccin-latte`, `dracula`, `nord`, `gruvbox-dark`, `gruvbox-light`, `rose-pine`, `rose-pine-dawn`, `solarized-dark`, `solarized-light`, `everforest`, `github-dark`, `github-light`, `kanagawa-wave`, `morning-haze`, `neon`, `one-dark`, `mono`.
- `/pimantis set <key> <value>`: change any style option (`promptStyle`, `headingStyle`, `tableStyle`, `tableLayout`, `codeStyle`, `diffStyle`, `listMarker`, `taskStyle`, `clock`, `toolStyle`, `toolOutput`, `pieStyle`, `mermaid`, `highlightNumbers`, `highlightPaths`, etc.).
- `/pimantis demo`: render a showcase message in chat.
- `/pimantis on` / `/pimantis off` / `/pimantis reset`.

(`/prismantis` also works as an alias.) Settings are saved to `~/.pi/agent/pimantis.json`.

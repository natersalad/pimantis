# Shots: pi-prismantis

Each shot renders a representative Pi transcript in a headless PTY (120x40 default, truecolor) and captures a PNG via headless Chromium + xterm.js, compared side-by-side against the right-hand ("with prismantis") side of the reference.

- S01 (`cook/refs/R01-layout.png`): Prompt box + table + bar chart side-by-side layout in `tokyo-night`. Check rounded prompt border, colored table headers/numbers, crisp half-block bar chart with axis and value labels.
- S02 (`cook/refs/R03-tables.png`): Prompt box + prose with path/number highlights + formatted box table in `gruvbox-dark`. Check box drawing, header weight/color, number/path inline highlighting, spacing.
- S03 (`cook/refs/R04-charts.png`): Chart + table + summary prose in `rose-pine`. Check chart colors, bar heights, Y-axis ticks, X-axis labels, and prose highlights.
- S04 (`cook/refs/R05-diagrams.png`): Mermaid flowchart + headings + numbered/bulleted lists + inline paths/code in `catppuccin-mocha`. Check multi-box flowchart layout, arrows, node colors, list indentation.
- S05 (`cook/refs/R06-code.png`): Syntax-highlighted TypeScript code block + notes list in `solarized-dark`. Check language label (`── typescript`), Prism syntax colors, list bullets.
- S06 (`cook/refs/R08-headings.png`): H1 underline heading + Warning callout box + Impact bullet list + Follow-up checklist in `nord`. Check heading underline, rounded yellow warning alert box, task checkboxes.
- S07 (`cook/refs/R11-themes.png`): Theme fidelity & Noctalia dynamic light/dark `terminal` theme (verified against live `~/.config/noctalia/colors.json` and scratch light/dark renders + ANSI fallback when Noctalia is absent).
- S08 (`cook/refs/R12-figure.png`): Custom `figure` block with role coloring (`{accent:...}`, `{ok:...}`, `{warn:...}`, `{note:...}`, `{dim:...}`, `{strong:...}`).

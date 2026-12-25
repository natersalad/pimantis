# pimantis

A port of [prismantis](https://github.com/NahumLitvin/prismantis) to [Pi](https://pi.dev) and [OMP (oh-my-pi)](https://omp.sh). It draws tables, bar and line charts, Kitty graphics pie charts, Mermaid diagrams, syntax-highlighted code blocks, callouts, and framed prompts directly in the terminal chat.

![Pimantis dark theme demo](docs/demo-dark.png)

![Pimantis light theme demo](docs/demo-light.png)

![Pimantis interactive setup](docs/setup.png)

## Install

```bash
pi install git:github.com/natersalad/pimantis
```

Or try it for one session without installing:

```bash
pi -e git:github.com/natersalad/pimantis
```

### OMP (oh-my-pi)

```bash
omp plugin install github:natersalad/pimantis   # or: omp plugin link ~/path/to/pimantis
omp config set extensionRenderers.assistantText true
```

OMP only lets extensions restyle replies while **Extension Reply Renderers** (`extensionRenderers.assistantText`) is on; it is off by default, and Pimantis warns once per session when it never got to draw a reply. Settings save to `~/.omp/agent/pimantis.json` (override with `PIMANTIS_AGENT_DIR`).

What OMP gets: replies (tables, charts, Mermaid, code, callouts, task lists, reply bubbles), `/pimantis demo`, `/pimantis setup` and the theme palettes. Stock OMP has no user-message rendering hook; the local `omp-pimantis` build adds one. With that build and `extensionRenderers.userMessages: true`, `promptStyle` and `clock` also apply to submitted prompts, including live theme changes. `promptStyle framed` gives the right-aligned outlined bubble with a `You ●` label when `bubbleLabels` is on; `wide` stays full-width. The plugin still works on stock OMP and hides unsupported prompt settings there. Tool rows and edit diffs remain OMP-owned, so `toolStyle`, `toolOutput`, `diffStyle` and `editDiff` have no effect. Pie charts draw as colored text (not Kitty graphics), so they follow theme and Noctalia changes like everything else. Replies are laid out for the terminal width and redrawn after a resize. OMP keeps its own UI theme.

#### Submitted prompt styling with normal `omp`

Until OMP provides a user-message hook upstream, run this from a Pimantis source checkout:

```bash
bun run setup:omp
omp
```

Setup builds and links Pimantis, enables both extension renderers, and installs a small launcher at `~/.local/bin/omp`. This directory must precede the official OMP launcher on `PATH`; restart the shell or run `hash -r` if it caches command paths. Choose the prompt style in `/pimantis setup prompts` (including `framed`, `bubble`, `wide`, and `off`); timestamps are in `/pimantis setup clock`.

The official installation is left untouched. `omp update` still runs its own updater with its original launcher first on `PATH`, so update detection and verification do not target the Pimantis wrapper. The next session prepares a version-matched copy of the newly installed package with `patches/omp.patch` (prompt and reply-row hooks) applied. It never keeps running an older version silently: if the patch conflicts, source assets are unavailable, or an update switches to a standalone binary, it warns and starts official OMP without the local hook. This integration currently supports Bun/npm source-package installs. Source sessions do not run OMP's background auto-updater; use `omp update` explicitly.

Setup is repeatable. Override discovery with `bun run setup:omp --stock /absolute/path/to/official/omp`. To bypass the hook for one run, use `PIMANTIS_OMP_STOCK=1 omp`. To remove the normal-command integration, run `bun run setup:omp --uninstall`; this preserves Pimantis settings, the official installation, and the review checkout. The hook patch was prepared against OMP 19.8.9; review/rebase it when a future update no longer applies. Nothing is submitted upstream by setup.

### Flowcharts

Flowcharts look best with [termaid](https://github.com/fasouto/termaid) installed: `uv tool install termaid`. Pimantis finds it on `PATH` or in `~/.local/bin` (override with `PIMANTIS_TERMAID`; empty turns it off) and draws each flowchart sideways when that fits the pane, or top-down when it does not. Without it, or when neither layout fits, the built-in layout is used.

In OMP a flowchart keeps its layout when the pane is resized. `/pimantis refresh` lays all of them out again for the current width.

## Usage

Run `/pimantis demo` to preview everything in chat, or `/pimantis setup` to open the side-by-side settings wizard.

- `/pimantis setup [step]` opens the live-preview setup overlay (`theme`, `prompts`, `replies`, `tables`, `code`, `diffs`, `headings`, `pies`, etc.).
- `/pimantis theme <name>` switches between `terminal` and 19 built-in themes (`tokyo-night`, `catppuccin-mocha`, `catppuccin-latte`, `dracula`, `nord`, `gruvbox-dark`, `gruvbox-light`, `rose-pine`, `solarized-dark`, `solarized-light`, and more).
- `/pimantis set <key> <value>` changes any option directly.
- `/pimantis on`, `/pimantis off`, `/pimantis reset`, `/pimantis status`, `/pimantis refresh` (OMP).

Settings save to `~/.pi/agent/pimantis.json`.

The default `terminal` theme follows [Noctalia](https://github.com/noctalia-dev/noctalia-shell) light and dark palettes when installed, and falls back to your terminal's ANSI colors otherwise.

## Credits

The rendering core, table skins, chart and Mermaid layout, and color presets are adapted from [prismantis](https://github.com/NahumLitvin/prismantis) by Nahum Litvin, used under the MIT license. See [LICENSE-PRISMANTIS](LICENSE-PRISMANTIS) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

# pimantis

A port of [prismantis](https://github.com/NahumLitvin/prismantis) to [Pi](https://pi.dev). It draws tables, bar and line charts, Kitty graphics pie charts, Mermaid diagrams, syntax-highlighted code blocks, callouts, and framed prompts directly in Pi's terminal chat.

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

## Usage

Run `/pimantis demo` to preview everything in chat, or `/pimantis setup` to open the side-by-side settings wizard.

- `/pimantis setup [step]` opens the live-preview setup overlay (`theme`, `prompts`, `replies`, `tables`, `code`, `diffs`, `headings`, `pies`, etc.).
- `/pimantis theme <name>` switches between `terminal` and 19 built-in themes (`tokyo-night`, `catppuccin-mocha`, `catppuccin-latte`, `dracula`, `nord`, `gruvbox-dark`, `gruvbox-light`, `rose-pine`, `solarized-dark`, `solarized-light`, and more).
- `/pimantis set <key> <value>` changes any option directly.
- `/pimantis on`, `/pimantis off`, `/pimantis reset`, `/pimantis status`.

Settings save to `~/.pi/agent/pimantis.json`.

The default `terminal` theme follows [Noctalia](https://github.com/noctalia-dev/noctalia-shell) light and dark palettes when installed, and falls back to your terminal's ANSI colors otherwise.

## Credits

The rendering core, table skins, chart and Mermaid layout, and color presets are adapted from [prismantis](https://github.com/NahumLitvin/prismantis) by Nahum Litvin, used under the MIT license. See [LICENSE-PRISMANTIS](LICENSE-PRISMANTIS) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

// src/extension.ts
import { existsSync as existsSync3, unwatchFile, watchFile } from "node:fs";
import { homedir as homedir4 } from "node:os";
import { join as join5 } from "node:path";
import { getCellDimensions as getCellDimensions2, Markdown, matchesKey, visibleWidth as visibleWidth2, wrapTextWithAnsi } from "@earendil-works/pi-tui";

// src/config.ts
import { existsSync as existsSync2, mkdirSync, readFileSync as readFileSync2, writeFileSync } from "node:fs";
import { homedir as homedir2 } from "node:os";
import { dirname, join as join2 } from "node:path";

// src/core/presets.ts
var PRESETS = {
  "catppuccin-mocha": {
    accent: "#cba6f7",
    heading: "#f9e2af",
    tableHeader: "#f9e2af",
    strong: "#ffffff",
    emphasis: "#f5c2e7",
    inlineCode: "#89dceb",
    codeText: "#cdd6f4",
    codeCommand: "#89b4fa",
    codeFlag: "#f38ba8",
    codeString: "#a6e3a1",
    codeComment: "#6c7086",
    link: "#89b4fa",
    path: "#89dceb",
    number: "#a6e3a1",
    quote: "#9399b2",
    rule: "#45475a",
    tableRule: "#585b70",
    bullet: "#cba6f7",
    diagram: "#89b4fa",
    diagramText: "#cdd6f4",
    diffAdded: "#a6e3a1",
    diffRemoved: "#f38ba8",
    alertNote: "#89b4fa",
    alertTip: "#a6e3a1",
    alertImportant: "#cba6f7",
    alertWarning: "#f9e2af",
    alertCaution: "#f38ba8"
  },
  "catppuccin-latte": {
    accent: "#8839ef",
    heading: "#df8e1d",
    tableHeader: "#df8e1d",
    strong: "#11111b",
    emphasis: "#ea76cb",
    inlineCode: "#04a5e5",
    codeText: "#4c4f69",
    codeCommand: "#1e66f5",
    codeFlag: "#d20f39",
    codeString: "#40a02b",
    codeComment: "#9ca0b0",
    link: "#1e66f5",
    path: "#209fb5",
    number: "#40a02b",
    quote: "#6c6f85",
    rule: "#bcc0cc",
    tableRule: "#acb0be",
    bullet: "#8839ef",
    diagram: "#1e66f5",
    diagramText: "#4c4f69",
    diffAdded: "#3f9e2b",
    diffRemoved: "#d20f39",
    alertNote: "#1e66f5",
    alertTip: "#40a02b",
    alertImportant: "#8839ef",
    alertWarning: "#df8e1d",
    alertCaution: "#d20f39"
  },
  dracula: {
    accent: "#bd93f9",
    heading: "#bd93f9",
    tableHeader: "#f1fa8c",
    strong: "#f8f8f2",
    emphasis: "#ff79c6",
    inlineCode: "#8be9fd",
    codeText: "#f8f8f2",
    codeCommand: "#50fa7b",
    codeFlag: "#ff79c6",
    codeString: "#f1fa8c",
    codeComment: "#6272a4",
    link: "#8be9fd",
    path: "#ffb86c",
    number: "#bd93f9",
    quote: "#6272a4",
    rule: "#44475a",
    tableRule: "#6272a4",
    bullet: "#ff79c6",
    diagram: "#bd93f9",
    diagramText: "#f8f8f2",
    diffAdded: "#50fa7b",
    diffRemoved: "#ff5555",
    alertNote: "#8be9fd",
    alertTip: "#50fa7b",
    alertImportant: "#bd93f9",
    alertWarning: "#f1fa8c",
    alertCaution: "#ff5555"
  },
  nord: {
    accent: "#88c0d0",
    heading: "#88c0d0",
    tableHeader: "#ebcb8b",
    strong: "#eceff4",
    emphasis: "#b48ead",
    inlineCode: "#8fbcbb",
    codeText: "#d8dee9",
    codeCommand: "#88c0d0",
    codeFlag: "#81a1c1",
    codeString: "#a3be8c",
    codeComment: "#4c566a",
    link: "#88c0d0",
    path: "#8fbcbb",
    number: "#b48ead",
    quote: "#81a1c1",
    rule: "#3b4252",
    tableRule: "#4c566a",
    bullet: "#88c0d0",
    diagram: "#81a1c1",
    diagramText: "#d8dee9",
    diffAdded: "#a3be8c",
    diffRemoved: "#bf616a",
    alertNote: "#81a1c1",
    alertTip: "#a3be8c",
    alertImportant: "#b48ead",
    alertWarning: "#ebcb8b",
    alertCaution: "#bf616a"
  },
  "tokyo-night": {
    accent: "#bb9af7",
    heading: "#7dcfff",
    tableHeader: "#e0af68",
    strong: "#c0caf5",
    emphasis: "#f7768e",
    inlineCode: "#7dcfff",
    codeText: "#a9b1d6",
    codeCommand: "#7aa2f7",
    codeFlag: "#bb9af7",
    codeString: "#9ece6a",
    codeComment: "#565f89",
    link: "#73daca",
    path: "#2ac3de",
    number: "#ff9e64",
    quote: "#9aa5ce",
    rule: "#414868",
    tableRule: "#565f89",
    bullet: "#bb9af7",
    diagram: "#7aa2f7",
    diagramText: "#c0caf5",
    diffAdded: "#9ece6a",
    diffRemoved: "#f7768e",
    alertNote: "#7aa2f7",
    alertTip: "#9ece6a",
    alertImportant: "#bb9af7",
    alertWarning: "#e0af68",
    alertCaution: "#f7768e"
  },
  "gruvbox-dark": {
    accent: "#d3869b",
    heading: "#fabd2f",
    tableHeader: "#fabd2f",
    strong: "#fbf1c7",
    emphasis: "#d3869b",
    inlineCode: "#8ec07c",
    codeText: "#ebdbb2",
    codeCommand: "#83a598",
    codeFlag: "#fe8019",
    codeString: "#b8bb26",
    codeComment: "#928374",
    link: "#83a598",
    path: "#8ec07c",
    number: "#d3869b",
    quote: "#a89984",
    rule: "#3c3836",
    tableRule: "#504945",
    bullet: "#fe8019",
    diagram: "#83a598",
    diagramText: "#ebdbb2",
    diffAdded: "#b8bb26",
    diffRemoved: "#fb4934",
    alertNote: "#83a598",
    alertTip: "#b8bb26",
    alertImportant: "#d3869b",
    alertWarning: "#fabd2f",
    alertCaution: "#fb4934"
  },
  "gruvbox-light": {
    accent: "#8f3f71",
    heading: "#b57614",
    tableHeader: "#b57614",
    strong: "#282828",
    emphasis: "#8f3f71",
    inlineCode: "#427b58",
    codeText: "#3c3836",
    codeCommand: "#076678",
    codeFlag: "#af3a03",
    codeString: "#79740e",
    codeComment: "#928374",
    link: "#076678",
    path: "#427b58",
    number: "#8f3f71",
    quote: "#7c6f64",
    rule: "#ebdbb2",
    tableRule: "#a89984",
    bullet: "#af3a03",
    diagram: "#076678",
    diagramText: "#3c3836",
    diffAdded: "#79740e",
    diffRemoved: "#9d0006",
    alertNote: "#076678",
    alertTip: "#79740e",
    alertImportant: "#8f3f71",
    alertWarning: "#b57614",
    alertCaution: "#9d0006"
  },
  "rose-pine": {
    accent: "#c4a7e7",
    heading: "#c4a7e7",
    tableHeader: "#f6c177",
    strong: "#e0def4",
    emphasis: "#ebbcba",
    inlineCode: "#9ccfd8",
    codeText: "#e0def4",
    codeCommand: "#9ccfd8",
    codeFlag: "#eb6f92",
    codeString: "#f6c177",
    codeComment: "#6e6a86",
    link: "#c4a7e7",
    path: "#9ccfd8",
    number: "#ebbcba",
    quote: "#908caa",
    rule: "#26233a",
    tableRule: "#6e6a86",
    bullet: "#eb6f92",
    diagram: "#c4a7e7",
    diagramText: "#e0def4",
    diffAdded: "#9ccfd8",
    diffRemoved: "#eb6f92",
    alertNote: "#9ccfd8",
    alertTip: "#31748f",
    alertImportant: "#c4a7e7",
    alertWarning: "#f6c177",
    alertCaution: "#eb6f92"
  },
  "rose-pine-dawn": {
    accent: "#907aa9",
    heading: "#907aa9",
    tableHeader: "#ea9d34",
    strong: "#464261",
    emphasis: "#d7827e",
    inlineCode: "#56949f",
    codeText: "#464261",
    codeCommand: "#56949f",
    codeFlag: "#b4637a",
    codeString: "#ea9d34",
    codeComment: "#9893a5",
    link: "#907aa9",
    path: "#286983",
    number: "#d7827e",
    quote: "#797593",
    rule: "#f2e9e1",
    tableRule: "#9893a5",
    bullet: "#b4637a",
    diagram: "#907aa9",
    diagramText: "#464261",
    diffAdded: "#56949f",
    diffRemoved: "#b4637a",
    alertNote: "#56949f",
    alertTip: "#286983",
    alertImportant: "#907aa9",
    alertWarning: "#ea9d34",
    alertCaution: "#b4637a"
  },
  everforest: {
    accent: "#a7c080",
    heading: "#e69875",
    tableHeader: "#dbbc7f",
    strong: "#d3c6aa",
    emphasis: "#d699b6",
    inlineCode: "#83c092",
    codeText: "#d3c6aa",
    codeCommand: "#7fbbb3",
    codeFlag: "#e67e80",
    codeString: "#a7c080",
    codeComment: "#859289",
    link: "#7fbbb3",
    path: "#83c092",
    number: "#d699b6",
    quote: "#9da9a0",
    rule: "#475258",
    tableRule: "#7a8478",
    bullet: "#e69875",
    diagram: "#7fbbb3",
    diagramText: "#d3c6aa",
    diffAdded: "#a7c080",
    diffRemoved: "#e67e80",
    alertNote: "#7fbbb3",
    alertTip: "#a7c080",
    alertImportant: "#d699b6",
    alertWarning: "#dbbc7f",
    alertCaution: "#e67e80"
  },
  "everforest-light": {
    accent: "#8da101",
    heading: "#f57d26",
    tableHeader: "#dfa000",
    strong: "#5c6a72",
    emphasis: "#df69ba",
    inlineCode: "#35a77c",
    codeText: "#5c6a72",
    codeCommand: "#3a94c5",
    codeFlag: "#f85552",
    codeString: "#8da101",
    codeComment: "#939f91",
    link: "#3a94c5",
    path: "#35a77c",
    number: "#df69ba",
    quote: "#829181",
    rule: "#e0dcc7",
    tableRule: "#a6b0a0",
    bullet: "#f57d26",
    diagram: "#3a94c5",
    diagramText: "#5c6a72",
    diffAdded: "#8da101",
    diffRemoved: "#f85552",
    alertNote: "#3a94c5",
    alertTip: "#8da101",
    alertImportant: "#df69ba",
    alertWarning: "#dfa000",
    alertCaution: "#f85552"
  },
  "github-dark": {
    accent: "#d2a8ff",
    heading: "#79c0ff",
    tableHeader: "#ffa657",
    strong: "#e6edf3",
    emphasis: "#d2a8ff",
    inlineCode: "#79c0ff",
    codeText: "#e6edf3",
    codeCommand: "#d2a8ff",
    codeFlag: "#ff7b72",
    codeString: "#a5d6ff",
    codeComment: "#7d8590",
    link: "#58a6ff",
    path: "#7ee787",
    number: "#79c0ff",
    quote: "#7d8590",
    rule: "#30363d",
    tableRule: "#8b949e",
    bullet: "#ff7b72",
    diagram: "#58a6ff",
    diagramText: "#e6edf3",
    diffAdded: "#3fb950",
    diffRemoved: "#f85149",
    alertNote: "#58a6ff",
    alertTip: "#3fb950",
    alertImportant: "#d2a8ff",
    alertWarning: "#ffa657",
    alertCaution: "#f85149"
  },
  "github-light": {
    accent: "#8250df",
    heading: "#0550ae",
    tableHeader: "#953800",
    strong: "#1f2328",
    emphasis: "#8250df",
    inlineCode: "#0550ae",
    codeText: "#1f2328",
    codeCommand: "#8250df",
    codeFlag: "#cf222e",
    codeString: "#0a3069",
    codeComment: "#6e7781",
    link: "#0969da",
    path: "#116329",
    number: "#0550ae",
    quote: "#656d76",
    rule: "#d0d7de",
    tableRule: "#6e7781",
    bullet: "#cf222e",
    diagram: "#0969da",
    diagramText: "#1f2328",
    diffAdded: "#1a7f37",
    diffRemoved: "#cf222e",
    alertNote: "#0969da",
    alertTip: "#1a7f37",
    alertImportant: "#8250df",
    alertWarning: "#953800",
    alertCaution: "#cf222e"
  },
  "one-dark": {
    accent: "#c678dd",
    heading: "#e06c75",
    tableHeader: "#e5c07b",
    strong: "#d19a66",
    emphasis: "#c678dd",
    inlineCode: "#56b6c2",
    codeText: "#abb2bf",
    codeCommand: "#61afef",
    codeFlag: "#e06c75",
    codeString: "#98c379",
    codeComment: "#5c6370",
    link: "#61afef",
    path: "#56b6c2",
    number: "#d19a66",
    quote: "#828997",
    rule: "#3a3f4b",
    tableRule: "#5c6370",
    bullet: "#c678dd",
    diagram: "#61afef",
    diagramText: "#abb2bf",
    diffAdded: "#98c379",
    diffRemoved: "#e06c75",
    alertNote: "#61afef",
    alertTip: "#98c379",
    alertImportant: "#c678dd",
    alertWarning: "#e5c07b",
    alertCaution: "#e06c75"
  },
  "solarized-dark": {
    accent: "#6c71c4",
    heading: "#b58900",
    tableHeader: "#b58900",
    strong: "#eee8d5",
    emphasis: "#d33682",
    inlineCode: "#2aa198",
    codeText: "#93a1a1",
    codeCommand: "#268bd2",
    codeFlag: "#cb4b16",
    codeString: "#859900",
    codeComment: "#586e75",
    link: "#268bd2",
    path: "#2aa198",
    number: "#859900",
    quote: "#657b83",
    rule: "#073642",
    tableRule: "#586e75",
    bullet: "#6c71c4",
    diagram: "#268bd2",
    diagramText: "#93a1a1",
    diffAdded: "#859900",
    diffRemoved: "#dc322f",
    alertNote: "#268bd2",
    alertTip: "#859900",
    alertImportant: "#6c71c4",
    alertWarning: "#b58900",
    alertCaution: "#dc322f"
  },
  "solarized-light": {
    accent: "#6c71c4",
    heading: "#b58900",
    tableHeader: "#b58900",
    strong: "#073642",
    emphasis: "#d33682",
    inlineCode: "#2aa198",
    codeText: "#586e75",
    codeCommand: "#268bd2",
    codeFlag: "#cb4b16",
    codeString: "#859900",
    codeComment: "#93a1a1",
    link: "#268bd2",
    path: "#2aa198",
    number: "#859900",
    quote: "#839496",
    rule: "#eee8d5",
    tableRule: "#93a1a1",
    bullet: "#6c71c4",
    diagram: "#268bd2",
    diagramText: "#586e75",
    diffAdded: "#849800",
    diffRemoved: "#dc322f",
    alertNote: "#268bd2",
    alertTip: "#859900",
    alertImportant: "#6c71c4",
    alertWarning: "#b58900",
    alertCaution: "#dc322f"
  },
  neon: {
    accent: "#00e5ff",
    heading: "#00e5ff",
    tableHeader: "#00e5ff",
    strong: "#00e5ff",
    emphasis: "#a77bff",
    inlineCode: "#ffcc33",
    codeText: "#c9d4f2",
    codeCommand: "#a77bff",
    codeFlag: "#ff3ea5",
    codeString: "#3dff9a",
    codeComment: "#66708f",
    link: "#a77bff",
    path: "#ffcc33",
    number: "#3dff9a",
    quote: "#c9d4f2",
    rule: "#343c5c",
    tableRule: "#343c5c",
    bullet: "#8b95b8",
    diagram: "#66708f",
    diagramText: "#c9d4f2",
    diffAdded: "#3dff9a",
    diffRemoved: "#ff4d6d",
    alertNote: "#00e5ff",
    alertTip: "#3dff9a",
    alertImportant: "#a77bff",
    alertWarning: "#ffcc33",
    alertCaution: "#ff4d6d"
  },
  "kanagawa-wave": {
    accent: "#957fb8",
    heading: "#ffa066",
    tableHeader: "#e6c384",
    strong: "#dcd7ba",
    emphasis: "#d27e99",
    inlineCode: "#7fb4ca",
    codeText: "#dcd7ba",
    codeCommand: "#7e9cd8",
    codeFlag: "#e46876",
    codeString: "#98bb6c",
    codeComment: "#727169",
    link: "#7e9cd8",
    path: "#7aa89f",
    number: "#98bb6c",
    quote: "#938aa9",
    rule: "#2a2a37",
    tableRule: "#54546d",
    bullet: "#957fb8",
    diagram: "#7e9cd8",
    diagramText: "#dcd7ba",
    diffAdded: "#76946a",
    diffRemoved: "#c34043",
    alertNote: "#7e9cd8",
    alertTip: "#98bb6c",
    alertImportant: "#957fb8",
    alertWarning: "#e6c384",
    alertCaution: "#e46876"
  },
  "morning-haze": {
    accent: "#c4b7dc",
    heading: "#c4b7dc",
    tableHeader: "#f8e6d2",
    strong: "#e9cc97",
    emphasis: "#dcc0d2",
    inlineCode: "#9ec3c0",
    codeText: "#ccd9ec",
    codeCommand: "#a8c98c",
    codeFlag: "#dcc0d2",
    codeString: "#c2d8b9",
    codeComment: "#8191ad",
    link: "#8fb8d6",
    path: "#a1b5d8",
    number: "#b7d6a6",
    quote: "#8191ad",
    rule: "#394152",
    tableRule: "#8191ad",
    bullet: "#c4b7dc",
    diagram: "#a1b5d8",
    diagramText: "#ccd9ec",
    diffAdded: "#b7d6a6",
    diffRemoved: "#e3968f",
    alertNote: "#a1b5d8",
    alertTip: "#b7d6a6",
    alertImportant: "#c4b7dc",
    alertWarning: "#ebc98e",
    alertCaution: "#e3968f"
  },
  mono: {}
};
var PRESET_NAMES = Object.keys(PRESETS);
var PRESET_BACKGROUNDS = {
  "catppuccin-mocha": "#1e1e2e",
  "catppuccin-latte": "#eff1f5",
  dracula: "#282a36",
  nord: "#2e3440",
  "tokyo-night": "#1a1b26",
  "gruvbox-dark": "#282828",
  "gruvbox-light": "#fbf1c7",
  "rose-pine": "#191724",
  "rose-pine-dawn": "#faf4ed",
  everforest: "#2d353b",
  "everforest-light": "#fdf6e3",
  "github-dark": "#0d1117",
  "github-light": "#ffffff",
  "one-dark": "#282c34",
  "solarized-dark": "#002b36",
  "solarized-light": "#fdf6e3",
  neon: "#0b0e1a",
  "kanagawa-wave": "#1f1f28",
  "morning-haze": "#252a34"
};

// src/core/rtl.ts
var TERMINALS = {
  warp: "visual",
  ghostty: "visual",
  wezterm: "visual",
  vscode: "visual",
  alacritty: "visual",
  "windows-terminal": "engine",
  "apple-terminal": "inverse",
  kitty: "words",
  iterm: "mirror",
  gnome: "logical",
  konsole: "logical"
};
var R = /[֐-׿؀-ٟ٪-ۯۺ-ݿࢠ-ࣿיִ-﷿ﹰ-\uFEFF]/;
var L = /[A-Za-z0-9À-ɏ٠-٩۰-۹]/;
var LATIN = /[A-Za-zÀ-ɏ]/;
var MARK = /\p{M}/u;
var MIRROR = { "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{", "<": ">", ">": "<" };
var DIGIT = /[0-9\u0660-\u0669\u06F0-\u06F9]/;
var TERMINATOR = /[#%\u2030\u00B0$\u20AC\u00A3\u00A5\u20AA]/;
var COMMENT = /^(.*?)((?:^|\s)(?:#|\/\/)\s+)(.*)$/;
var classify = (ch) => R.test(ch) ? "R" : L.test(ch) ? "L" : null;
var byDigit = (us, i) => TERMINATOR.test(us[i].ch) && (DIGIT.test(us[i - 1]?.ch ?? "") || DIGIT.test(us[i + 1]?.ch ?? ""));
var units = (text, fmt) => {
  const out = [];
  for (const cp of text) {
    const last = out.at(-1);
    if (last && MARK.test(cp))
      last.ch += cp;
    else
      out.push({ ch: cp, fmt });
  }
  return out;
};
var flatten = (nodes, wrap = []) => nodes.flatMap((n) => {
  switch (n.kind) {
    case "strong":
    case "emphasis":
    case "strike":
      return flatten(n.children, [...wrap, n.kind]);
    case "link":
      return units(n.text, { wrap, leaf: "link", href: n.href });
    case "image":
      return units(n.text, { wrap, leaf: "text" });
    case "path": {
      const [, body = n.text, dot = ""] = /^(.*\w)(\.)$/.exec(n.text) ?? [];
      return [...units(body, { wrap, leaf: "path", href: n.href }), ...units(dot, { wrap, leaf: "text" })];
    }
    default:
      return units(n.text, { wrap, leaf: n.kind });
  }
});
var sameFmt = (a, b) => a.leaf === b.leaf && a.href === b.href && a.wrap.length === b.wrap.length && a.wrap.every((k, i) => k === b.wrap[i]);
var leafNode = ({ leaf, href }, text) => leaf === "link" ? { kind: "link", text, href } : leaf === "path" && href ? { kind: "path", text, href } : { kind: leaf, text };
var rebuild = (all) => {
  const out = [];
  let i = 0;
  while (i < all.length) {
    const fmt = all[i].fmt;
    let text = "";
    let j = i;
    while (j < all.length && sameFmt(all[j].fmt, fmt))
      text += all[j++].ch;
    out.push(fmt.wrap.reduceRight((inner, kind) => ({ kind, children: [inner] }), leafNode(fmt, text)));
    i = j;
  }
  return out;
};
var baseOf = (all) => {
  const words = all.map((u) => u.ch).join("").split(/\s+/);
  const rw = words.filter((w) => R.test(w)).length;
  const lw = words.filter((w) => LATIN.test(w) && !R.test(w)).length;
  if (rw !== lw)
    return rw > lw ? "R" : "L";
  return all.map((u) => classify(u.ch)).find(Boolean) ?? "R";
};
var turn = (us) => us.map((u) => ({ ...u, ch: MIRROR[u.ch] ?? u.ch })).reverse();
var reorder = (all, base) => {
  const strong = all.map((u, i) => {
    const own = classify(u.ch);
    if (own)
      return own;
    if (u.fmt.leaf === "code" || u.fmt.leaf === "math" || u.fmt.leaf === "path" || u.fmt.leaf === "link" && /^file:/i.test(u.fmt.href ?? ""))
      return "L";
    return byDigit(all, i) ? "L" : null;
  });
  const prev = [];
  let seen = null;
  strong.forEach((s, i) => {
    seen = s ?? seen;
    prev[i] = seen;
  });
  const next = [];
  seen = null;
  for (let i = strong.length - 1;i >= 0; i--) {
    seen = strong[i] ?? seen;
    next[i] = seen;
  }
  const dir = strong.map((s, i) => s ?? ((prev[i] ?? base) === (next[i] ?? base) ? prev[i] ?? base : base));
  const runs = [];
  all.forEach((u, i) => {
    const last = runs.at(-1);
    if (last && last.d === dir[i])
      last.u.push(u);
    else
      runs.push({ d: dir[i], u: [u] });
  });
  const out = runs.map((r) => r.d === "R" ? turn(r.u) : r.u);
  return (base === "R" ? out.reverse() : out).flat();
};
var LRM = "‎";
var bidiClass = (ch) => ch === LRM ? "L" : R.test(ch) ? "R" : /[٠-٩]/.test(ch) ? "AN" : /[0-9۰-۹]/.test(ch) ? "EN" : /\p{L}/u.test(ch) ? "L" : /[+-]/.test(ch) ? "ES" : /[#$%°£€¥₪‰¢]/.test(ch) ? "ET" : /[,.:/]/.test(ch) ? "CS" : "N";
var levelsOf = (all, base) => {
  const t = all.map((u) => bidiClass(u.ch));
  t.forEach((c, i) => {
    if ((c === "ES" || c === "CS") && t[i - 1] === "EN" && t[i + 1] === "EN")
      t[i] = "EN";
    else if (c === "CS" && t[i - 1] === "AN" && t[i + 1] === "AN")
      t[i] = "AN";
  });
  for (let i = 1;i < t.length; i++)
    if (t[i] === "ET" && t[i - 1] === "EN")
      t[i] = "EN";
  for (let i = t.length - 2;i >= 0; i--)
    if (t[i] === "ET" && t[i + 1] === "EN")
      t[i] = "EN";
  let strong = base;
  const w = t.map((c) => {
    if (c === "L" || c === "R")
      strong = c;
    return c === "EN" && strong === "L" ? "L" : c === "ES" || c === "ET" || c === "CS" ? "N" : c;
  });
  const rtlSide = (c) => (c ?? base) !== "L";
  const ltr = base === "L" ? 0 : 2;
  const rtl = 1;
  return w.map((c, i) => {
    if (c !== "N")
      return c === "L" ? ltr : c === "R" ? rtl : 2;
    let a = i;
    while (w[a] === "N")
      a--;
    let b = i;
    while (w[b] === "N")
      b++;
    const [before, after] = [rtlSide(w[a]), rtlSide(w[b])];
    return before === after ? before ? rtl : ltr : base === "L" ? 0 : 1;
  });
};
var terminalBidi = (all, mirror = true) => {
  const levels = levelsOf(all, "L");
  let out = all.map((u, i) => ({ u: mirror && levels[i] % 2 ? { ...u, ch: MIRROR[u.ch] ?? u.ch } : u, l: levels[i] }));
  for (let l = 2;l >= 1; l--) {
    const done = [];
    let run = [];
    for (const x of out) {
      if (x.l >= l)
        run.push(x);
      else {
        done.push(...run.reverse(), x);
        run = [];
      }
    }
    out = [...done, ...run.reverse()];
  }
  return out.map((x) => x.u);
};
var terminalLine = (nodes) => rebuild(terminalBidi(flatten(nodes)));
var wrapUnits = (all, max, measure) => {
  const tokens = [];
  all.forEach((u, i) => {
    if (i === 0 || u.ch !== " " && all[i - 1].ch === " ")
      tokens.push([]);
    tokens.at(-1).push(u);
  });
  const lines = [[]];
  let used = 0;
  const trim = (line) => {
    while (line.at(-1)?.ch === " ")
      line.pop();
  };
  for (const token of tokens) {
    let core = token.length;
    while (core > 0 && token[core - 1].ch === " ")
      core--;
    const w = token.slice(0, core).reduce((sum, u) => sum + measure(u.ch), 0);
    if (lines.at(-1).length && used + w > max) {
      trim(lines.at(-1));
      lines.push([]);
      used = 0;
    }
    lines.at(-1).push(...token);
    used += w + (token.length - core);
  }
  trim(lines.at(-1));
  return lines;
};
var clusters = (text) => units(text, { wrap: [], leaf: "text" }).map((u) => u.ch);
var RUN = new RegExp(`(?:${R.source}|\\p{M})+`, "gu");
var shapeText = (text, shape) => !R.test(text) ? text : shape === "words" ? text.replace(RUN, (run) => clusters(run).reverse().join("")) : shape === "inverse" ? terminalBidi(units(text, { wrap: [], leaf: "text" })).map((u) => u.ch).join("") : text;
var shapeNodes = (nodes, shape) => nodes.map((n) => {
  if ("children" in n)
    return { ...n, children: shapeNodes(n.children, shape) };
  return { ...n, text: shapeText(n.text, shape) };
});
var containsRtl = (nodes) => nodes.some((n) => ("children" in n) ? containsRtl(n.children) : R.test(n.text));
var WALL = "׀";
var ROW_MARK_TEXT = `${WALL} `;
var ROW_MARK = { kind: "dim", text: ROW_MARK_TEXT };
var asWritten = (shape) => shape === "logical" || shape === "mirror" || shape === "engine";
var ISOLATED = ["code", "math", "path"];
var HELD_EDGES = [...ISOLATED, "link"];
var isolate = (all) => all.flatMap((u, i) => {
  if (!ISOLATED.includes(u.fmt.leaf))
    return [u];
  const mark = { ch: LRM, fmt: u.fmt };
  const opens = i === 0 || !sameFmt(all[i - 1].fmt, u.fmt);
  const closes = i === all.length - 1 || !sameFmt(all[i + 1].fmt, u.fmt);
  return [...opens ? [mark] : [], u, ...closes ? [mark] : []];
});
var strongFrom = (line, i, step) => {
  for (let j = i;j >= 0 && j < line.length; j += step) {
    const c = bidiClass(line[j].ch);
    if (c === "L" || c === "R")
      return c;
  }
  return "R";
};
var anchored = (span, i) => classify(span[i].ch) !== null || byDigit(span, i);
var swapEdges = (span) => {
  let a = 0;
  while (a < span.length && !anchored(span, a))
    a++;
  let b = span.length;
  while (b > a && !anchored(span, b - 1))
    b--;
  return [...turn(span.slice(b)), ...span.slice(a, b), ...turn(span.slice(0, a))];
};
var holdEdges = (line) => {
  const out = [...line];
  for (let i = 0, j = 0;i < line.length; i = j) {
    j = i + 1;
    if (!HELD_EDGES.includes(line[i].fmt.leaf))
      continue;
    while (j < line.length && sameFmt(line[j].fmt, line[i].fmt))
      j++;
    const span = line.slice(i, j);
    if (!span.some((u) => classify(u.ch) === "R") && strongFrom(line, i - 1, -1) !== "L" && strongFrom(line, j, 1) !== "L")
      out.splice(i, span.length, ...swapEdges(span));
  }
  return out;
};
var forEngine = (line, lead) => {
  const first = isolate(line).map((u) => bidiClass(u.ch)).find((c) => c === "L" || c === "R");
  const base = lead || first === "R" ? "R" : "L";
  const all = isolate(base === "L" ? bindNumber(line) : line);
  const levels = levelsOf(all, base);
  return all.map((u, i) => levels[i] % 2 ? { ...u, ch: MIRROR[u.ch] ?? u.ch } : u);
};
var startsLatin = (line) => line.map((u) => bidiClass(u.ch)).find((c) => c === "L" || c === "R") === "L";
var opensLatin = (text) => startsLatin(units(text, { wrap: [], leaf: "text" }));
var ordered = (line, shape, base, lead) => shape === "engine" ? forEngine(line, lead) : shape === "mirror" ? holdEdges(line) : asWritten(shape) ? line : shape === "inverse" ? terminalBidi(reorder(line, base)) : reorder(line, base);
var breakLines = (all) => all.reduce((rows, u) => (u.ch === `
` ? rows.push([]) : rows.at(-1).push(u), rows), [[]]);
var flow = (nodes, columns, measure, shape = "visual", mark = true) => {
  if (!containsRtl(nodes))
    return null;
  const all = flatten(nodes);
  const base = shape === "mirror" ? "R" : baseOf(all);
  const marked = mark && asWritten(shape) && base === "R" && all.some((u) => bidiClass(u.ch) === "L");
  const logical = base === "R" ? breakLines(all).flatMap((line) => wrapUnits(line, columns - (marked ? measure(ROW_MARK_TEXT) : 0), measure)) : [all];
  const lines = logical.map((line) => {
    const lead = marked && startsLatin(line);
    const built = rebuild(ordered(line, shape, base, lead));
    return lead ? [ROW_MARK, ...built] : built;
  });
  return { base, lines: shape === "words" ? lines.map((line) => shapeNodes(line, shape)) : lines };
};
var visualText = (text, command = false) => {
  if (!R.test(text))
    return text;
  const all = units(text, { wrap: [], leaf: "text" });
  return reorder(all, command && startsLatin(all) ? "L" : baseOf(all)).map((u) => u.ch).join("");
};
var commentTail = (line, shape = "visual") => {
  if (asWritten(shape) || !R.test(line))
    return null;
  const m = COMMENT.exec(line);
  return m && R.test(m[3]) ? { head: m[1], marker: m[2], tail: shapeText(visualText(m[3]), shape) } : null;
};
var commentVisual = (text, shape = "visual") => {
  const c = commentTail(text, shape);
  return c ? c.head + c.marker + c.tail : text;
};
var codeVisual = (text, shape = "visual", max = Infinity, measure = (s) => s.length, command = false) => asWritten(shape) || !R.test(text) ? text : text.split(`
`).flatMap((line) => measure(line) > max ? wrapUnits(units(line, { wrap: [], leaf: "text" }), max, measure).map((row) => row.map((u) => u.ch).join("")) : [line]).map((line) => shapeText(visualText(line, command), shape)).join(`
`);
var hasRtl = (text) => R.test(text);
var LTR_BLANK = "⠀";
var bindNumber = (all) => all.map((u, i) => {
  if (u.ch !== " " || !R.test(all[i - 1]?.ch ?? "") || !DIGIT.test(all[i + 1]?.ch ?? ""))
    return u;
  const next = all.slice(i + 1).find((n) => bidiClass(n.ch) === "L" || R.test(n.ch));
  return next && R.test(next.ch) ? u : { ...u, ch: LTR_BLANK };
});
var WORD = /[\p{L}\p{M}\p{N}\p{P}]/u;
var DRAWN = /[←-⇿─-◿]/u;
var ASCII_DRAWN = /[-+|<>]/;
var LETTER = /[\p{L}\p{N}]/u;
var drawnChar = (ch, a, b) => DRAWN.test(ch) || ASCII_DRAWN.test(ch) && !(LETTER.test(a) && LETTER.test(b));
var drawnAt = (all, i) => drawnChar(all[i].ch, all[i - 1]?.ch ?? "", all[i + 1]?.ch ?? "");
var inLabel = (chars, c) => {
  const [a = "", b = ""] = [chars[c - 1], chars[c + 1]];
  return WORD.test(a) && WORD.test(b) && (R.test(a) || R.test(b));
};
var WORD_CHAR = /[\p{L}\p{M}\p{N}]/u;
var LETTER_CHAR = /[\p{L}\p{M}]/u;
var joins = (chars, c) => {
  const [a = "", b = ""] = [chars[c - 1], chars[c + 1]];
  return chars[c] === " " && WORD_CHAR.test(a) && WORD_CHAR.test(b) && (LETTER_CHAR.test(a) || LETTER_CHAR.test(b));
};
var mixedSpaces = (chars) => {
  const mixed = new Set;
  let spaces = [];
  let rtl = false;
  const close = () => {
    if (rtl)
      for (const c of spaces)
        mixed.add(c);
    spaces = [];
    rtl = false;
  };
  chars.forEach((ch, i) => {
    if (joins(chars, i))
      spaces.push(i);
    else if (ch === " " || drawnChar(ch, chars[i - 1] ?? "", chars[i + 1] ?? ""))
      close();
    else
      rtl ||= R.test(ch);
  });
  close();
  return mixed;
};
var PLAIN = { wrap: [], leaf: "text" };
var rightToLeft = (all) => baseOf(all) !== "R" ? bindNumber(all) : all.some((u) => bidiClass(u.ch) === "L") ? terminalBidi(reorder(all, "R")) : all;
var heldCell = (nodes) => {
  if (!containsRtl(nodes))
    return null;
  const all = flatten(nodes);
  return { base: baseOf(all), lines: [rebuild(rightToLeft(all))] };
};
var byWords = (label) => (all) => {
  const out = [];
  let words = [];
  const flush = () => {
    out.push(...words.some((u) => R.test(u.ch)) ? label(words) : words);
    words = [];
  };
  all.forEach((u, i) => {
    if (!drawnAt(all, i))
      words.push(u);
    else {
      flush();
      out.push(u);
    }
  });
  flush();
  return out;
};
var engineLabel = byWords((words) => baseOf(words) === "R" ? terminalBidi(reorder(words, "R"), false) : words);
var visualLabel = byWords((words) => reorder(words, baseOf(words)));
var hold = (chars, label, blank) => {
  const held = { cells: [], from: [] };
  let run = [];
  const flush = () => {
    for (const u of label(run)) {
      held.cells.push(u.ch);
      held.from.push(u.at);
    }
    run = [];
  };
  const mixed = mixedSpaces(chars);
  chars.forEach((ch, c) => {
    if (ch === " " && !inLabel(chars, c) && !mixed.has(c)) {
      flush();
      for (const b of blank) {
        held.cells.push(b);
        held.from.push(c);
      }
    } else if (MARK.test(ch) && run.length)
      run.at(-1).ch += ch;
    else
      run.push({ ch, fmt: PLAIN, at: c });
  });
  flush();
  return held;
};
var asIs = (chars) => ({ cells: chars, from: chars.map((_, c) => c) });
var holdText = (chars) => hold(chars, rightToLeft, [LTR_BLANK]);
var listMarker = (marker, shape) => shape === "logical" ? marker : marker.replace(/^(\d+)([.)])$/, (_, n, p) => (MIRROR[p] ?? p) + n);
var holdEngine = (chars) => chars.some((ch) => R.test(ch)) ? hold(chars, engineLabel, [LRM, " "]) : asIs(chars);
var holdVisual = (chars) => chars.some((ch) => R.test(ch)) ? hold(chars, visualLabel, [" "]) : asIs(chars);
var holdRow = (chars) => chars.some((ch) => R.test(ch)) ? holdText(chars) : asIs(chars);
var led = (chars, held) => {
  const blank = chars.some((ch) => R.test(ch)) ? LTR_BLANK : " ";
  return { cells: [blank, blank, ...held.cells], from: [-1, -1, ...held.from] };
};
var engineProse = (text) => {
  const line = units(text, { wrap: [], leaf: "text" });
  return startsLatin(line) || !R.test(text) ? null : forEngine(line, false).map((u) => u.ch).join("");
};

// src/core/theme.ts
var TOKENS = [
  "accent",
  "heading",
  "strong",
  "emphasis",
  "inlineCode",
  "codeText",
  "codeCommand",
  "codeFlag",
  "codeString",
  "codeComment",
  "codeFill",
  "codeBorder",
  "link",
  "path",
  "number",
  "quote",
  "rule",
  "tableHeader",
  "tableRule",
  "tableText",
  "bullet",
  "diagram",
  "diagramText",
  "diffAdded",
  "diffRemoved",
  "promptFill",
  "promptBorder",
  "promptText",
  "replyFill",
  "alertNote",
  "alertTip",
  "alertImportant",
  "alertWarning",
  "alertCaution",
  "replyBorder",
  "pngBackground"
];
var COLOR = /^(#[0-9a-f]{3}|#[0-9a-f]{6}|rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)|ansi256\(\d{1,3}\)|(black|red|green|yellow|blue|magenta|cyan|white|gray|grey)(Bright)?)$/i;
var isColor = (value) => typeof value === "string" && COLOR.test(value.trim());
var longHex = (color) => color.replace(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i, "#$1$1$2$2$3$3");
var SURFACES = ["terminal", "desktop", "vscode", "mobile"];
var surfacesOf = (value) => {
  const named = String(value ?? "").toLowerCase().split(",").map((s) => s.trim()).filter((s) => SURFACES.includes(s));
  return named.length ? named : undefined;
};
var pick = (value, allowed, fallback) => allowed.includes(value) ? value : fallback;
var RANDOM_THEMES = PRESET_NAMES.filter((t) => !/latte|light|dawn/.test(t) && t !== "mono");
var resolveStyle = (options) => {
  const preset = PRESET_NAMES.includes(String(options.theme)) ? String(options.theme) : "catppuccin-mocha";
  const base = PRESETS[preset];
  const fromFields = Object.fromEntries(TOKENS.filter((k) => isColor(options[`${k}Color`])).map((k) => [k, longHex(String(options[`${k}Color`]).trim())]));
  const rtl = pick(options.rtl, ["auto", "off", ...Object.keys(TERMINALS)], "auto");
  return {
    theme: { ...base, ...fromFields },
    ...PRESET_BACKGROUNDS[preset] ? { background: PRESET_BACKGROUNDS[preset] } : {},
    desktopColors: pick(options.desktopColors, ["off", "match"], "off"),
    headingStyle: pick(options.headingStyle, ["bold", "underline", "uppercase", "banner"], "banner"),
    tableStyle: pick(options.tableStyle, ["box", "rules", "grid", "minimal"], "box"),
    tableLayout: pick(options.tableLayout, ["classic", "auto", "compact", "stacked"], "classic"),
    statusMatrix: pick(options.statusMatrix, ["off", "color", "summary", "group"], "off"),
    testMatrix: pick(options.testMatrix, ["off", "report"], "off"),
    benchTable: pick(options.benchTable, ["trend", "color", "off"], "off"),
    schemaTable: pick(options.schemaTable, ["full", "types", "keys", "off"], "off"),
    compareTable: pick(options.compareTable, ["full", "rank", "pick", "off"], "off"),
    apiTable: pick(options.apiTable, ["full", "verbs", "auth", "off"], "off"),
    kvTable: pick(options.kvTable, ["full", "sources", "overrides", "off"], "off"),
    groupTable: pick(options.groupTable, ["full", "count", "merge", "off"], "off"),
    taskStyle: pick(options.taskStyle, ["checks", "ticks", "box", "progress"], "checks"),
    listMarker: pick(options.listMarker, ["dots", "dash"], "dots"),
    promptStyle: pick(options.promptStyle, ["bubble", "framed", "wide", "bar", "chevron", "off"], "bubble"),
    replyStyle: pick(options.replyStyle, ["auto", "bubble", "bleed", "solid", "framed", "off"], "auto"),
    bubbleLabels: pick(options.bubbleLabels, ["large", "small", "off"], "large"),
    clock: pick(options.clock, ["off", "24h", "12h"], "off"),
    toolStyle: pick(options.toolStyle, ["chat", "tree-dim", "tree-bold", "classic"], "chat"),
    toolOutput: pick(options.toolOutput, ["full", "quiet", "rows"], "full"),
    runningDot: pick(options.runningDot, ["ring", "blink"], "ring"),
    unreadPrompts: options.unreadPrompts === true,
    diffStyle: pick(options.diffStyle, ["card", "full", "marks", "bar"], "card"),
    codeStyle: pick(options.codeStyle, ["plain", "framed", "filled", "card"], "plain"),
    pieStyle: pick(options.pieStyle, ["round", "bars"], "round"),
    highlightNumbers: options.highlightNumbers !== false,
    surfaces: surfacesOf(options.surfaces),
    highlightPaths: options.highlightPaths !== false,
    fullPaths: options.fullPaths === true,
    mermaid: options.mermaid !== false,
    mermaidAscii: options.mermaidAscii === true,
    copyButtons: options.copyButtons !== false,
    folds: pick(options.folds, ["closed", "open"], "closed"),
    copyButtonStyle: pick(options.copyButtonStyle, ["dim", "inline", "hover"], "dim"),
    textCopyButtons: options.textCopyButtons !== false,
    sectionCopyButtons: options.sectionCopyButtons === true,
    htmlCopy: null,
    images: false,
    httpLinks: false,
    editorLinks: false,
    obsidianLinks: false,
    fileLinks: null,
    pathLinks: false,
    hyperlinks: false,
    diagramHints: options.diagramHints !== false && options.mermaid !== false,
    issueHint: options.issueHint !== false,
    keyPointHint: options.keyPointHint === true,
    rtl,
    reorder: rtl !== "auto" && rtl !== "off",
    shape: rtl === "auto" || rtl === "off" ? "visual" : TERMINALS[rtl],
    latex: options.latex === true,
    cwd: "",
    home: ""
  };
};

// src/noctalia.ts
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
var HEX_RE = /^#[0-9a-fA-F]{6}$/;
function isLightHex(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = n >> 16 & 255;
  const g = n >> 8 & 255;
  const b = n & 255;
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.55;
}
var ANSI_FALLBACK_THEME = {
  accent: "magenta",
  heading: "cyan",
  tableHeader: "yellow",
  strong: "whiteBright",
  emphasis: "magenta",
  inlineCode: "cyan",
  codeText: "white",
  codeCommand: "blue",
  codeFlag: "magenta",
  codeString: "green",
  codeComment: "gray",
  codeBorder: "gray",
  link: "blue",
  path: "cyan",
  number: "yellow",
  quote: "gray",
  rule: "gray",
  tableRule: "gray",
  tableText: "white",
  bullet: "magenta",
  diagram: "blue",
  diagramText: "white",
  diffAdded: "green",
  diffRemoved: "red",
  promptBorder: "magenta",
  promptText: "white",
  replyBorder: "gray",
  alertNote: "blue",
  alertTip: "green",
  alertImportant: "magenta",
  alertWarning: "yellow",
  alertCaution: "red"
};
function resolveNoctaliaColors(env = process.env, home = homedir()) {
  if (env.PI_PRISMANTIS_NO_NOCTALIA === "1") {
    return { source: "ansi-fallback", mode: "dark", options: {} };
  }
  const prismantisCachePath = env.PI_PRISMANTIS_NOCTALIA_CACHE || join(home, ".cache", "noctalia", "prismantis-colors.json");
  if (existsSync(prismantisCachePath)) {
    try {
      const raw = JSON.parse(readFileSync(prismantisCachePath, "utf8"));
      const valid = {};
      let allValid = true;
      for (const [k, v] of Object.entries(raw)) {
        if (typeof v === "string" && HEX_RE.test(v))
          valid[k] = v;
        else
          allValid = false;
      }
      if (allValid && Object.keys(valid).length > 10) {
        const bg = valid.pngBackgroundColor;
        const fg = valid.strongColor;
        const mode = bg && isLightHex(bg) ? "light" : "dark";
        return {
          source: "prismantis-cache",
          mode,
          background: bg,
          foreground: fg,
          options: valid
        };
      }
    } catch {}
  }
  const sharedPath = env.PI_PRISMANTIS_NOCTALIA_COLORS || join(home, ".config", "noctalia", "colors.json");
  if (existsSync(sharedPath)) {
    try {
      const c = JSON.parse(readFileSync(sharedPath, "utf8"));
      if (HEX_RE.test(c.mPrimary ?? "") && HEX_RE.test(c.mSurface ?? "") && HEX_RE.test(c.mOnSurface ?? "")) {
        const mode = isLightHex(c.mSurface) ? "light" : "dark";
        const options = {
          accentColor: c.mPrimary,
          headingColor: c.mPrimary,
          tableHeaderColor: c.mPrimary,
          bulletColor: c.mPrimary,
          diagramColor: c.mPrimary,
          codeCommandColor: c.mPrimary,
          promptBorderColor: c.mPrimary,
          alertNoteColor: c.mPrimary,
          pathColor: c.mSecondary || c.mPrimary,
          codeStringColor: c.mSecondary || c.mPrimary,
          emphasisColor: c.mSecondary || c.mPrimary,
          numberColor: c.mTertiary || c.mPrimary,
          linkColor: c.mTertiary || c.mPrimary,
          inlineCodeColor: c.mTertiary || c.mPrimary,
          codeFlagColor: c.mTertiary || c.mPrimary,
          alertImportantColor: c.mTertiary || c.mPrimary,
          strongColor: c.mOnSurface,
          codeTextColor: c.mOnSurface,
          tableTextColor: c.mOnSurface,
          diagramTextColor: c.mOnSurface,
          promptTextColor: c.mOnSurface,
          quoteColor: c.mOnSurfaceVariant || c.mOnSurface,
          codeCommentColor: c.mOutline || c.mOnSurfaceVariant || c.mOnSurface,
          ruleColor: c.mOutline || c.mSurfaceVariant || c.mOnSurface,
          tableRuleColor: c.mOutline || c.mSurfaceVariant || c.mOnSurface,
          codeBorderColor: c.mOutline || c.mSurfaceVariant || c.mOnSurface,
          replyBorderColor: c.mOutline || c.mOnSurfaceVariant || c.mOnSurface,
          codeFillColor: c.mSurfaceVariant || c.mSurface,
          replyFillColor: c.mSurfaceVariant || c.mSurface,
          promptFillColor: c.mSurfaceVariant || c.mSurface,
          pngBackgroundColor: c.mSurface,
          diffAddedColor: c.mPrimary,
          alertTipColor: c.mPrimary,
          alertWarningColor: c.mSecondary || c.mTertiary || c.mPrimary,
          diffRemovedColor: c.mError || "#ba1a1a",
          alertCautionColor: c.mError || "#ba1a1a"
        };
        return {
          source: "noctalia-colors",
          mode,
          background: c.mSurface,
          foreground: c.mOnSurface,
          options
        };
      }
    } catch {}
  }
  return { source: "ansi-fallback", mode: "dark", options: {} };
}

// src/config.ts
var DEFAULT_CONFIG = {
  enabled: true,
  theme: "terminal",
  headingStyle: "underline",
  tableStyle: "box",
  tableLayout: "classic",
  statusMatrix: "color",
  testMatrix: "report",
  benchTable: "trend",
  schemaTable: "full",
  compareTable: "full",
  apiTable: "full",
  kvTable: "full",
  groupTable: "full",
  taskStyle: "checks",
  listMarker: "dots",
  promptStyle: "wide",
  replyStyle: "off",
  bubbleLabels: "off",
  clock: "off",
  toolStyle: "chat",
  toolOutput: "quiet",
  editDiff: true,
  diffStyle: "card",
  codeStyle: "plain",
  pieStyle: "round",
  highlightNumbers: true,
  highlightPaths: true,
  fullPaths: false,
  mermaid: true,
  mermaidAscii: false,
  copyButtons: false,
  folds: "closed",
  latex: false
};
var ALL_THEMES = ["terminal", ...PRESET_NAMES];
var agentDirOverride;
function getAgentDir(env = process.env, home = homedir2()) {
  if (agentDirOverride)
    return agentDirOverride;
  const configured = env.PI_CODING_AGENT_DIR;
  if (!configured)
    return join2(home, ".pi", "agent");
  if (configured === "~")
    return home;
  if (configured.startsWith("~/"))
    return join2(home, configured.slice(2));
  return configured;
}
function getConfigPath(env = process.env, home = homedir2()) {
  return join2(getAgentDir(env, home), "pimantis.json");
}
function loadConfig(env = process.env, home = homedir2()) {
  const path = getConfigPath(env, home);
  const legacyPath = join2(getAgentDir(env, home), "prismantis.json");
  const sourcePath = existsSync2(path) ? path : existsSync2(legacyPath) ? legacyPath : null;
  if (!sourcePath)
    return { ...DEFAULT_CONFIG };
  try {
    const parsed = JSON.parse(readFileSync2(sourcePath, "utf8"));
    return { ...DEFAULT_CONFIG, ...parsed };
  } catch {
    return { ...DEFAULT_CONFIG };
  }
}
function saveConfig(config, env = process.env, home = homedir2()) {
  const path = getConfigPath(env, home);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(config, null, 2) + `
`, "utf8");
}
function supportsKittyImages(env = process.env) {
  if (env.PI_PRISMANTIS_NO_IMAGES === "1")
    return false;
  if (env.KITTY_WINDOW_ID || env.GHOSTTY_RESOURCES_DIR || env.HC_TERMINAL_ID)
    return true;
  const tp = (env.TERM_PROGRAM ?? "").toLowerCase();
  const term = (env.TERM ?? "").toLowerCase();
  return tp.includes("ghostty") || tp.includes("kitty") || tp.includes("wezterm") || term.includes("kitty") || term.includes("ghostty");
}
var ANSI_LIGHT_SWAP = { white: "black", whiteBright: "blackBright" };
function buildStyle(config, cwd = process.cwd(), env = process.env, home = homedir2(), appearance) {
  const images = supportsKittyImages(env);
  if (config.theme === "terminal") {
    const noctalia = resolveNoctaliaColors(env, home);
    if (noctalia.source === "ansi-fallback") {
      const mode = appearance ?? noctalia.mode;
      const paired = mode === "light" ? config.lightTheme : config.darkTheme;
      if (typeof paired === "string" && PRESET_NAMES.includes(paired)) {
        const style = resolveStyle({ ...config, theme: paired });
        return { style: { ...style, images, octants: images, cwd, home }, noctalia: { ...noctalia, mode } };
      }
      const base = resolveStyle({ ...config, theme: "catppuccin-mocha" });
      const theme = { ...ANSI_FALLBACK_THEME };
      if (mode === "light") {
        for (const [key, value] of Object.entries(theme)) {
          const swap = ANSI_LIGHT_SWAP[value];
          if (swap)
            theme[key] = swap;
        }
      }
      return {
        style: {
          ...base,
          theme,
          background: undefined,
          images,
          octants: images,
          cwd,
          home
        },
        noctalia: { ...noctalia, mode }
      };
    }
    const basePreset = noctalia.mode === "light" ? "solarized-light" : "catppuccin-mocha";
    const mergedOptions = {
      ...config,
      ...noctalia.options,
      theme: basePreset
    };
    const style = resolveStyle(mergedOptions);
    return {
      style: {
        ...style,
        background: noctalia.background ?? style.background,
        images,
        octants: images,
        cwd,
        home
      },
      noctalia
    };
  }
  const style = resolveStyle(config);
  return {
    style: {
      ...style,
      images,
      octants: images,
      cwd,
      home
    },
    noctalia: null
  };
}

// src/ansi-layout.ts
import { deflateSync } from "node:zlib";

// src/core/layout.ts
var WIDE = /[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6\u{20000}-\u{3FFFD}\u20E3]|\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F/u;
var segmenter = new Intl.Segmenter;
var DEFAULT_COLUMNS = 100;
var graphemes = (s) => [...segmenter.segment(s)].map((g) => g.segment);
var cells = (s) => /^[ -~]*$/.test(s) ? [...s] : graphemes(s).flatMap((g) => WIDE.test(g) ? [g, ""] : [g]);
var ZERO = /^[\p{M}\p{Default_Ignorable_Code_Point}]+$/u;
var width = (s) => /^[ -~]*$/.test(s) ? s.length : s.length === 1 ? ZERO.test(s) ? 0 : WIDE.test(s) ? 2 : 1 : graphemes(s).reduce((w, g) => ZERO.test(g) ? w : w + (WIDE.test(g) ? 2 : 1), 0);
var widestLine = (text) => Math.max(...text.split(`
`).map(width));
var wrapRanges = (text, w) => {
  const br = text.indexOf(`
`);
  if (br >= 0)
    return [...wrapRanges(text.slice(0, br), w), ...wrapRanges(text.slice(br + 1), w).map(([a, b]) => [a + br + 1, b + br + 1])];
  if (width(text) <= w)
    return [[0, text.length]];
  const out = [];
  let line;
  let used = 0;
  for (const word of text.matchAll(/\S+/g)) {
    let start = word.index;
    const end = start + word[0].length;
    let size = width(word[0]);
    if (size > w) {
      if (line)
        out.push(line);
      line = undefined;
      let cut = start;
      let taken = 0;
      for (const g of graphemes(text.slice(start, end))) {
        const step = width(g);
        if (cut > start && taken + step > w) {
          out.push([start, cut]);
          start = cut;
          size -= taken;
          taken = 0;
          if (size <= w)
            break;
        }
        cut += g.length;
        taken += step;
      }
    }
    if (start === end)
      continue;
    const joined = line ? used + width(text.slice(line[1], start)) + size : Infinity;
    if (line && joined <= w) {
      line = [line[0], end];
      used = joined;
    } else {
      if (line)
        out.push(line);
      line = [start, end];
      used = size;
    }
  }
  if (line)
    out.push(line);
  return out.length ? out : [[0, 0]];
};
var mostLines = (text, w) => (text.match(/\S+/g)?.length ?? 0) + Math.ceil(width(text) / Math.max(1, w));
var textRows = (text, w) => text.split(`
`).reduce((sum, line) => sum + (width(line) <= w ? 1 : mostLines(line, w)), 0);
var IDEOGRAPHIC = /([ᄀ-ᅟ⺀-鿿ꀀ-꓏가-힣豈-﫿︰-﹏＀-｠\u{20000}-\u{3FFFD}])/u;
var longestWord = (text) => Math.max(0, ...text.split(/\s+/).flatMap((word) => word.split(IDEOGRAPHIC)).map(width));
var columnWidths = (natural, available, gap, words = []) => {
  const room = Math.max(natural.length, available - gap * (natural.length - 1));
  const total = natural.reduce((a, b) => a + b, 0);
  if (total <= room)
    return natural;
  const minimum = natural.map((w, c) => Math.min(w, Math.max(1, words[c] ?? 1)));
  const widths = natural.map(() => 0);
  let open = natural.map((_, c) => c);
  let left = room;
  for (let fixed = [-1];fixed.length; ) {
    const share = Math.floor(left / open.length);
    const claim = (c) => natural[c] <= share ? natural[c] : minimum[c];
    const minimumsFit = open.reduce((a, c) => a + minimum[c], 0) <= left;
    const needed = open.reduce((a, c) => a + claim(c), 0);
    fixed = open.filter((c) => natural[c] <= share);
    if (minimumsFit && (!fixed.length || needed > left))
      fixed = open.filter((c) => minimum[c] > share);
    fixed.forEach((c) => (widths[c] = claim(c), left -= widths[c]));
    open = open.filter((c) => !fixed.includes(c));
  }
  open.forEach((c, i) => widths[c] = Math.max(1, Math.floor(left / open.length) + (i < left % open.length ? 1 : 0)));
  while (widths.reduce((a, b) => a + b, 0) > room) {
    const widest = widths.indexOf(Math.max(...widths));
    if (widths[widest] <= 1)
      break;
    widths[widest]--;
  }
  return widths;
};

// src/ansi-layout.ts
var getCellDimensions = () => ({ widthPx: 9, heightPx: 20 });
function setCellDimensionsProvider(provider) {
  getCellDimensions = provider;
}
var ANSI_RE = /\x1b(?:\][^\x07\x1b]*(?:\x07|\x1b\\)|_[^\x1b]*\x1b\\|\[[0-9;?]*[ -/]*[@-~])/g;
function stripAnsi(s) {
  return s.replace(ANSI_RE, "");
}
function visibleWidth(s) {
  return width(stripAnsi(s));
}
var NAMED_FG = {
  black: 30,
  red: 31,
  green: 32,
  yellow: 33,
  blue: 34,
  magenta: 35,
  cyan: 36,
  white: 37,
  gray: 90,
  grey: 90,
  blackBright: 90,
  redBright: 91,
  greenBright: 92,
  yellowBright: 93,
  blueBright: 94,
  magentaBright: 95,
  cyanBright: 96,
  whiteBright: 97
};
var NAMED_BG = {
  black: 40,
  red: 41,
  green: 42,
  yellow: 43,
  blue: 44,
  magenta: 45,
  cyan: 46,
  white: 47,
  gray: 100,
  grey: 100,
  blackBright: 100,
  redBright: 101,
  greenBright: 102,
  yellowBright: 103,
  blueBright: 104,
  magentaBright: 105,
  cyanBright: 106,
  whiteBright: 107
};
function parseHex(color) {
  const m6 = /^#([0-9a-fA-F]{6})$/.exec(color);
  if (m6) {
    const n = parseInt(m6[1], 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255];
  }
  const m3 = /^#([0-9a-fA-F]{3})$/.exec(color);
  if (m3) {
    const h2 = m3[1];
    return [parseInt(h2[0] + h2[0], 16), parseInt(h2[1] + h2[1], 16), parseInt(h2[2] + h2[2], 16)];
  }
  return null;
}
function fgCode(color) {
  if (!color)
    return "";
  const rgb = parseHex(color);
  if (rgb)
    return `\x1B[38;2;${rgb[0]};${rgb[1]};${rgb[2]}m`;
  if (color in NAMED_FG)
    return `\x1B[${NAMED_FG[color]}m`;
  return "";
}
function bgCode(color) {
  if (!color)
    return "";
  const rgb = parseHex(color);
  if (rgb)
    return `\x1B[48;2;${rgb[0]};${rgb[1]};${rgb[2]}m`;
  if (color in NAMED_BG)
    return `\x1B[${NAMED_BG[color]}m`;
  return "";
}
function styleOpen(st) {
  let out = "";
  if (st.bold)
    out += "\x1B[1m";
  if (st.dimColor)
    out += "\x1B[2m";
  if (st.italic)
    out += "\x1B[3m";
  if (st.underline)
    out += "\x1B[4m";
  if (st.strikethrough)
    out += "\x1B[9m";
  if (st.color)
    out += fgCode(st.color);
  if (st.backgroundColor)
    out += bgCode(st.backgroundColor);
  return out;
}
function applyStyle(text, st) {
  if (!text)
    return "";
  const open = styleOpen(st);
  let out = open ? `${open}${text}\x1B[0m` : text;
  if (st.url && !/[\x00-\x20\x7f-\x9f]/.test(st.url)) {
    out = `\x1B]8;;${st.url}\x07${out}\x1B]8;;\x07`;
  }
  return out;
}
function collectSpans(node, inherited, out) {
  if (node === null || node === undefined || typeof node === "boolean")
    return;
  if (typeof node === "string" || typeof node === "number") {
    out.push({ text: String(node), style: inherited });
    return;
  }
  if (Array.isArray(node)) {
    for (const c of node)
      collectSpans(c, inherited, out);
    return;
  }
  const p = node.props;
  const isLink = node.type === "Link";
  const next = {
    color: p.color ?? inherited.color,
    backgroundColor: p.backgroundColor ?? inherited.backgroundColor,
    bold: p.bold !== undefined ? Boolean(p.bold) : inherited.bold,
    italic: p.italic !== undefined ? Boolean(p.italic) : inherited.italic,
    dimColor: p.dimColor !== undefined ? Boolean(p.dimColor) : inherited.dimColor,
    underline: p.underline !== undefined ? Boolean(p.underline) : inherited.underline,
    strikethrough: p.strikethrough !== undefined ? Boolean(p.strikethrough) : inherited.strikethrough,
    url: (isLink ? p.href ?? p.url : p.url) ?? inherited.url
  };
  const children = isLink && node.children.length === 0 ? [String(p.label ?? p.href ?? p.url ?? "")] : node.children;
  for (const c of children)
    collectSpans(c, next, out);
}
function renderSpansToLines(spans, maxWidth, wrapMode) {
  const rawLines = [[]];
  for (const sp of spans) {
    const parts = sp.text.split(`
`);
    for (let i = 0;i < parts.length; i++) {
      if (i > 0)
        rawLines.push([]);
      if (parts[i].length > 0)
        rawLines[rawLines.length - 1].push({ text: parts[i], style: sp.style });
    }
  }
  const outLines = [];
  const noWrap = wrapMode === "truncate" || wrapMode === "truncate-end" || wrapMode === "truncate-middle" || wrapMode === "truncate-start" || wrapMode === "none";
  for (const lineSpans of rawLines) {
    if (lineSpans.length === 0) {
      outLines.push("");
      continue;
    }
    const totalW = lineSpans.reduce((acc, s) => acc + width(s.text), 0);
    if (totalW <= maxWidth || maxWidth <= 0) {
      outLines.push(lineSpans.map((s) => applyStyle(s.text, s.style)).join(""));
      continue;
    }
    if (noWrap) {
      let used = 0;
      let line = "";
      const limit = Math.max(1, maxWidth - (wrapMode === "none" ? 0 : 1));
      for (const s of lineSpans) {
        let chunk = "";
        for (const g of graphemes(s.text)) {
          const gw = width(g);
          if (used + gw > limit)
            break;
          chunk += g;
          used += gw;
        }
        if (chunk)
          line += applyStyle(chunk, s.style);
        if (used >= limit)
          break;
      }
      if (wrapMode !== "none" && totalW > maxWidth)
        line += "…";
      outLines.push(line);
      continue;
    }
    let cur = "";
    let curW = 0;
    for (const s of lineSpans) {
      const tokens = s.text.match(/\S+|\s+/g) ?? [];
      for (const tok of tokens) {
        const tw = width(tok);
        if (curW > 0 && curW + tw > maxWidth) {
          outLines.push(cur.replace(/\s+$/, ""));
          cur = "";
          curW = 0;
          if (/^\s+$/.test(tok))
            continue;
        }
        if (tw > maxWidth) {
          let chunk = "";
          let cw = 0;
          for (const g of graphemes(tok)) {
            const gw = width(g);
            if (curW + cw + gw > maxWidth && curW + cw > 0) {
              if (chunk)
                cur += applyStyle(chunk, s.style);
              outLines.push(cur);
              cur = "";
              curW = 0;
              chunk = "";
              cw = 0;
            }
            chunk += g;
            cw += gw;
          }
          if (chunk) {
            cur += applyStyle(chunk, s.style);
            curW += cw;
          }
        } else {
          cur += applyStyle(tok, s.style);
          curW += tw;
        }
      }
    }
    outLines.push(cur);
  }
  return outLines;
}
var BORDERS = {
  round: { tl: "╭", t: "─", tr: "╮", l: "│", r: "│", bl: "╰", b: "─", br: "╯" },
  single: { tl: "┌", t: "─", tr: "┐", l: "│", r: "│", bl: "└", b: "─", br: "┘" },
  double: { tl: "╔", t: "═", tr: "╗", l: "║", r: "║", bl: "╚", b: "═", br: "╝" },
  bold: { tl: "┏", t: "━", tr: "┓", l: "┃", r: "┃", bl: "┗", b: "━", br: "┛" },
  classic: { tl: "+", t: "-", tr: "+", l: "|", r: "|", bl: "+", b: "-", br: "+" }
};
function padLineRight(line, targetW, bg) {
  const w = visibleWidth(line);
  const pad = Math.max(0, targetW - w);
  if (!bg)
    return line + " ".repeat(pad);
  const bgEsc = bgCode(bg);
  const painted = line.replace(/\x1b\[0m/g, `\x1B[0m${bgEsc}`);
  return `${bgEsc}${painted}${" ".repeat(pad)}\x1B[0m`;
}
function isElement(node) {
  return Boolean(node && typeof node === "object" && !Array.isArray(node) && "type" in node);
}
function isStretchClip(node) {
  if (!isElement(node) || node.type !== "Box" || node.props.flexDirection !== "column" || node.children.length !== 1)
    return false;
  if (Object.keys(node.props).some((key) => key !== "key" && key !== "flexDirection" && key !== "minWidth"))
    return false;
  const child = node.children[0];
  return isElement(child) && child.type === "Box" && child.props.height === 0 && Number(child.props.flexGrow ?? 0) > 0 && child.props.overflow === "hidden";
}
function renderNode(node, maxWidth, inheritedBg) {
  if (node === null || node === undefined || typeof node === "boolean")
    return [];
  if (typeof node === "string" || typeof node === "number") {
    return renderSpansToLines([{ text: String(node), style: { backgroundColor: inheritedBg } }], maxWidth);
  }
  if (Array.isArray(node)) {
    const out = [];
    for (const c of node)
      out.push(...renderNode(c, maxWidth, inheritedBg));
    return out;
  }
  if (node.type === "Fragment") {
    const out = [];
    for (const c of node.children)
      out.push(...renderNode(c, maxWidth, inheritedBg));
    return out;
  }
  if (node.type === "Text" || node.type === "Link") {
    const spans = [];
    collectSpans(node, { backgroundColor: inheritedBg }, spans);
    return renderSpansToLines(spans, maxWidth, node.props.wrap);
  }
  if (node.type === "Image") {
    const src = node.props.source;
    const cols = Math.max(1, Number(node.props.columns ?? 16));
    const rows = Math.max(1, Number(node.props.rows ?? 8));
    if (!src?.rgba || !src.width || !src.height)
      return Array.from({ length: rows }, () => " ".repeat(cols));
    const cell = (() => {
      try {
        return getCellDimensions();
      } catch {
        return { widthPx: 9, heightPx: 20 };
      }
    })();
    const reserveCols = Math.max(cols, Math.ceil(rows * cell.heightPx * (src.width / src.height) / Math.max(1, cell.widthPx)));
    const raw = Buffer.from(src.rgba, "base64");
    const rowBytes = src.width * 4;
    const CHUNK = 4096;
    const blank = " ".repeat(reserveCols);
    const lines = [];
    for (let r = 0;r < rows; r++) {
      const y0 = Math.round(r * src.height / rows);
      const y1 = Math.round((r + 1) * src.height / rows);
      const stripH = Math.max(1, y1 - y0);
      const slice = raw.subarray(y0 * rowBytes, y1 * rowBytes);
      const compressed = deflateSync(slice).toString("base64");
      const params = `a=T,f=32,o=z,s=${src.width},v=${stripH},r=1,C=1,q=2`;
      let seq = "";
      if (compressed.length <= CHUNK) {
        seq = `\x1B_G${params};${compressed}\x1B\\`;
      } else {
        for (let off = 0;off < compressed.length; off += CHUNK) {
          const chunk = compressed.slice(off, off + CHUNK);
          const last = off + CHUNK >= compressed.length;
          if (off === 0)
            seq += `\x1B_G${params},m=1;${chunk}\x1B\\`;
          else if (last)
            seq += `\x1B_Gm=0;${chunk}\x1B\\`;
          else
            seq += `\x1B_Gm=1;${chunk}\x1B\\`;
        }
      }
      lines.push(seq + blank);
    }
    return lines;
  }
  const p = node.props;
  if (p.display === "none")
    return [];
  const dir = p.flexDirection ?? "row";
  const marginTop = Number(p.marginTop ?? 0);
  const marginBottom = Number(p.marginBottom ?? 0);
  const marginLeft = Number(p.marginLeft ?? 0);
  const marginRight = Number(p.marginRight ?? 0);
  const padX = Number(p.paddingX ?? p.padding ?? 0);
  const padY = Number(p.paddingY ?? p.padding ?? 0);
  const padLeft = Number(p.paddingLeft ?? padX);
  const padRight = Number(p.paddingRight ?? padX);
  const padTop = Number(p.paddingTop ?? padY);
  const padBottom = Number(p.paddingBottom ?? padY);
  const rowGap = Number(p.rowGap ?? p.gap ?? 0);
  const colGap = Number(p.columnGap ?? p.gap ?? 0);
  const borderStyle = p.borderStyle;
  const border = borderStyle ? BORDERS[borderStyle] ?? BORDERS.round : null;
  const borderTop = border ? p.borderTop !== false : false;
  const borderBottom = border ? p.borderBottom !== false : false;
  const borderLeft = border ? p.borderLeft !== false : false;
  const borderRight = border ? p.borderRight !== false : false;
  const borderColor = p.borderColor;
  const bg = p.backgroundColor ?? inheritedBg;
  const justify = p.justifyContent ?? "flex-start";
  const align = p.alignItems ?? "flex-start";
  const borderW = (borderLeft ? 1 : 0) + (borderRight ? 1 : 0);
  const availParentW = Math.max(1, maxWidth - marginLeft - marginRight);
  let explicitW;
  if (typeof p.width === "number") {
    explicitW = Math.min(p.width, availParentW);
  } else if (typeof p.width === "string") {
    const pct = /^(\d+(?:\.\d+)?)%$/.exec(p.width.trim());
    if (pct)
      explicitW = Math.max(1, Math.floor(availParentW * Number(pct[1]) / 100));
  }
  const minW = typeof p.minWidth === "number" ? p.minWidth : 0;
  const availOuterW = explicitW ?? availParentW;
  const innerMaxW = Math.max(1, availOuterW - borderW - padLeft - padRight);
  const children = node.children.filter((c) => c !== null && c !== undefined && typeof c !== "boolean");
  let contentLines = [];
  if (dir === "column") {
    let first = true;
    for (const child of children) {
      const lines = renderNode(child, innerMaxW, bg);
      if (lines.length === 0)
        continue;
      if (!first && rowGap > 0) {
        for (let g = 0;g < rowGap; g++)
          contentLines.push("");
      }
      first = false;
      const childAlign = isElement(child) ? child.props.alignSelf ?? align : align;
      if (childAlign === "flex-end" || childAlign === "center") {
        for (const l of lines) {
          const w = visibleWidth(l);
          const space = Math.max(0, innerMaxW - w);
          const left = childAlign === "center" ? Math.floor(space / 2) : space;
          contentLines.push(" ".repeat(left) + l);
        }
      } else {
        contentLines.push(...lines);
      }
    }
  } else {
    if (children.length === 1 && !isElement(children[0])) {
      contentLines = renderNode(children[0], innerMaxW, bg);
    } else if (p.flexWrap === "wrap" && children.every((c) => !isElement(c) || !Number(c.props.flexGrow ?? 0))) {
      const items = children.map((c) => {
        const lines = renderNode(c, innerMaxW, bg);
        return { lines, w: lines.reduce((a, l) => Math.max(a, visibleWidth(l)), 0) };
      });
      const rowsOfItems = [];
      let lineW = 0;
      for (const item of items) {
        const current = rowsOfItems.at(-1);
        if (current && lineW + colGap + item.w <= innerMaxW) {
          current.push(item);
          lineW += colGap + item.w;
        } else {
          rowsOfItems.push([item]);
          lineW = item.w;
        }
      }
      contentLines = [];
      for (const [i, line] of rowsOfItems.entries()) {
        if (i > 0)
          for (let g = 0;g < rowGap; g++)
            contentLines.push("");
        const height = line.reduce((a, item) => Math.max(a, item.lines.length), 0);
        for (let r = 0;r < height; r++) {
          contentLines.push(line.map((item) => padLineRight(item.lines[r] ?? "", item.w, undefined)).join(" ".repeat(colGap)));
        }
      }
    } else if (children.length > 0) {
      const renderedChildren = [];
      const gapsTotal = Math.max(0, children.length - 1) * colGap;
      let fixedTotal = 0;
      let growCount = 0;
      const meta = children.map((c) => {
        const grow = isElement(c) ? Number(c.props.flexGrow ?? 0) : 0;
        const cWidth = isElement(c) && typeof c.props.width === "number" ? c.props.width : undefined;
        const shrink = isElement(c) && c.props.flexShrink !== undefined ? Number(c.props.flexShrink) : 1;
        return { node: c, grow, cWidth, shrink, stretchClip: align === "stretch" && isStretchClip(c) };
      });
      for (const m of meta) {
        if (m.grow > 0) {
          growCount += m.grow;
        } else {
          const wLimit = m.cWidth ?? Math.max(1, innerMaxW - fixedTotal - gapsTotal);
          const lines = renderNode(m.node, wLimit, bg);
          const w = m.cWidth ?? lines.reduce((a, l) => Math.max(a, visibleWidth(l)), 0);
          fixedTotal += w;
          renderedChildren.push({ lines, w, grow: 0 });
        }
      }
      const remForGrow = Math.max(0, innerMaxW - fixedTotal - gapsTotal);
      const finalBlocks = [];
      let fixedIdx = 0;
      for (const m of meta) {
        if (m.grow > 0) {
          const share = Math.max(1, Math.floor(remForGrow * m.grow / growCount));
          const lines = renderNode(m.node, share, bg);
          finalBlocks.push({ lines, w: share });
        } else {
          const rc = renderedChildren[fixedIdx++];
          finalBlocks.push({ lines: rc.lines, w: rc.w });
        }
      }
      const sizingBlocks = finalBlocks.filter((_, i) => !meta[i].stretchClip);
      const maxH = (sizingBlocks.length ? sizingBlocks : finalBlocks).reduce((a, b) => Math.max(a, b.lines.length), 0);
      const totalUsedW = finalBlocks.reduce((a, b) => a + b.w, 0) + gapsTotal;
      const targetRowW = explicitW !== undefined || justify === "flex-end" || justify === "space-between" || justify === "center" ? Math.max(innerMaxW, totalUsedW) : totalUsedW;
      const extra = Math.max(0, targetRowW - totalUsedW);
      for (let r = 0;r < maxH; r++) {
        let rowStr = "";
        if (justify === "flex-end")
          rowStr += " ".repeat(extra);
        else if (justify === "center")
          rowStr += " ".repeat(Math.floor(extra / 2));
        for (let i = 0;i < finalBlocks.length; i++) {
          if (i > 0) {
            if (justify === "space-between" && finalBlocks.length > 1) {
              const between = Math.floor(extra / (finalBlocks.length - 1));
              rowStr += " ".repeat(colGap + between);
            } else {
              rowStr += " ".repeat(colGap);
            }
          }
          const b = finalBlocks[i];
          const cell = b.lines[r] ?? "";
          rowStr += padLineRight(cell, b.w, undefined);
        }
        contentLines.push(rowStr);
      }
    }
  }
  const measuredContentW = contentLines.reduce((a, l) => Math.max(a, visibleWidth(l)), 0);
  let innerW = measuredContentW;
  if (explicitW !== undefined)
    innerW = Math.max(1, explicitW - borderW - padLeft - padRight);
  else if (minW > 0)
    innerW = Math.max(innerW, minW - borderW - padLeft - padRight);
  else if (justify === "flex-end" || justify === "space-between" || justify === "center")
    innerW = Math.max(innerW, innerMaxW);
  const boxInnerTotalW = innerW + padLeft + padRight;
  const paddedLines = [];
  for (let i = 0;i < padTop; i++)
    paddedLines.push(padLineRight("", boxInnerTotalW, bg));
  for (const l of contentLines) {
    const lineWithPad = " ".repeat(padLeft) + l;
    paddedLines.push(padLineRight(lineWithPad, boxInnerTotalW, bg));
  }
  for (let i = 0;i < padBottom; i++)
    paddedLines.push(padLineRight("", boxInnerTotalW, bg));
  const bgBleed = p.borderBackground === true && bg ? bgCode(bg) : "";
  const bcOpen = bgBleed + (borderColor ? fgCode(borderColor) : "");
  const bcClose = bcOpen ? "\x1B[0m" : "";
  const paintB = (s) => bcOpen ? `${bcOpen}${s}${bcClose}` : s;
  const framed = [];
  if (border && borderTop) {
    framed.push(paintB((borderLeft ? border.tl : "") + border.t.repeat(boxInnerTotalW) + (borderRight ? border.tr : "")));
  }
  for (const l of paddedLines) {
    framed.push((border && borderLeft ? paintB(border.l) : "") + l + (border && borderRight ? paintB(border.r) : ""));
  }
  if (border && borderBottom) {
    framed.push(paintB((borderLeft ? border.bl : "") + border.b.repeat(boxInnerTotalW) + (borderRight ? border.br : "")));
  }
  const out = [];
  for (let i = 0;i < marginTop; i++)
    out.push("");
  const mLeft = " ".repeat(marginLeft);
  for (const l of framed)
    out.push(mLeft + l);
  for (let i = 0;i < marginBottom; i++)
    out.push("");
  return out;
}

// src/commands.ts
var PIMANTIS_SUBCOMMANDS = ["setup", "demo", "theme", "set", "status", "refresh", "on", "off", "reset"];
function pimantisCompletions(prefix) {
  const parts = prefix.trimStart().split(/\s+/);
  if (parts.length <= 1) {
    return PIMANTIS_SUBCOMMANDS.filter((s) => s.startsWith(parts[0] ?? "")).map((s) => ({ value: s, label: s }));
  }
  if (parts[0] === "theme") {
    const q = parts[1] ?? "";
    return ALL_THEMES.filter((t) => t.startsWith(q)).map((t) => ({ value: `theme ${t}`, label: t }));
  }
  if (parts[0] === "set") {
    const key = parts[1] ?? "";
    if (parts.length === 2) {
      return Object.keys(SETTING_CHOICES).filter((k) => k.startsWith(key)).map((k) => ({ value: `set ${k} `, label: k }));
    }
    const choices = SETTING_CHOICES[key];
    if (choices) {
      const valPrefix = parts[2] ?? "";
      return choices.map(String).filter((v) => v.startsWith(valPrefix)).map((v) => ({ value: `set ${key} ${v}`, label: v }));
    }
  }
  return null;
}
var SETTING_CHOICES = {
  theme: ALL_THEMES,
  headingStyle: ["underline", "bold", "uppercase", "banner"],
  tableStyle: ["box", "rules", "grid", "minimal"],
  tableLayout: ["classic", "auto", "compact", "stacked"],
  codeStyle: ["plain", "framed", "filled", "card"],
  diffStyle: ["card", "full", "marks", "bar"],
  promptStyle: ["framed", "bubble", "wide", "bar", "chevron", "off"],
  replyStyle: ["off", "auto", "bubble", "bleed", "solid", "framed"],
  listMarker: ["dots", "dash"],
  taskStyle: ["checks", "ticks", "box", "progress"],
  clock: ["off", "24h", "12h"],
  toolStyle: ["chat", "tree-dim", "tree-bold", "classic"],
  toolOutput: ["quiet", "full", "rows"],
  editDiff: [true, false],
  pieStyle: ["round", "bars"],
  mermaid: [true, false],
  highlightNumbers: [true, false],
  highlightPaths: [true, false],
  statusMatrix: ["color", "summary", "group", "off"],
  testMatrix: ["report", "off"],
  benchTable: ["trend", "color", "off"],
  schemaTable: ["full", "types", "keys", "off"],
  compareTable: ["full", "rank", "pick", "off"],
  apiTable: ["full", "verbs", "auth", "off"],
  kvTable: ["full", "sources", "overrides", "off"],
  groupTable: ["full", "count", "merge", "off"],
  latex: [false, true]
};
var DEMO_MARKDOWN = `# Pimantis

**Status:** Rendered 3 views in 14 ms, latency down 18% to 45 ms. Config at ~/.pi/agent/pimantis.json.

> [!TIP]
> Switch themes live with \`/pimantis theme tokyo-night\` or \`/pimantis theme terminal\` to follow Noctalia's dynamic light and dark palette.

## Latency & throughput

| Hour (UTC) | p95 (ms) | RPS | Result |
| :--- | ---: | ---: | :--- |
| 11:00 | 45 | 432 | ✓ |
| 12:00 | 47 | 431 | ✓ |
| 13:00 | 46 | 430 | ✓ |
| 14:00 | 2029 | 429 | failed |

\`\`\`mermaid
xychart-beta
    title "p95 latency (ms) by hour"
    x-axis ["11:00", "12:00", "13:00", "14:00"]
    y-axis "ms" 0 --> 2500
    bar [45, 47, 46, 2029]
\`\`\`

\`\`\`mermaid
pie showData
    title Request share by route
    "API" : 45
    "Auth" : 20
    "Assets" : 18
    "Search" : 12
    "Health" : 5
\`\`\`

## Pipeline

\`\`\`mermaid
graph LR
  Prompt --> Parse --> Draw --> Screen
\`\`\`

## Follow-up checklist

- [x] Tables, charts, and diagrams drawn in the terminal
- [x] Noctalia dynamic light and dark theming with terminal fallback
- [ ] Run \`/pimantis setup\` to customize every style option

\`\`\`typescript
export async function connectWithRetry(maxAttempts = 5) {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const delay = Math.min(2000, 100 * 2 ** attempt)
    await new Promise((r) => setTimeout(r, delay))
  }
}
\`\`\`
`;

// src/jsx-runtime.ts
var Fragment = "Fragment";
function flatten2(items, out = []) {
  for (const item of items) {
    if (item === null || item === undefined || typeof item === "boolean")
      continue;
    if (Array.isArray(item))
      flatten2(item, out);
    else
      out.push(item);
  }
  return out;
}
function h2(type, props, ...children) {
  const flat = flatten2(children);
  if (typeof type === "function") {
    const res = type({ ...props ?? {}, children: flat });
    if (res && typeof res === "object" && !Array.isArray(res) && "type" in res)
      return res;
    return { type: Fragment, props: {}, children: flatten2([res]) };
  }
  return { type, props: props ?? {}, children: flat };
}
var EL = {
  Box: "Box",
  Text: "Text",
  Link: "Link",
  Image: "Image",
  Fragment
};

// src/core/markdown.ts
var ALERT = /^\[!(note|tip|important|warning|caution)\]\s*(.*)$/i;
var FIGURE_ROLES = ["accent", "warn", "ok", "note", "dim", "strong"];
var ROLE_MARKUP = new RegExp(`\\{(?:${FIGURE_ROLES.join("|")}):([^{}]*)\\}`, "g");
var MAX_INLINE = 4000;
var MAX_QUOTE_DEPTH = 8;
var MAX_TEX_DEPTH = 32;
var QUOTE = /^\s*>/;
var TABLE_SEP = /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/;
var LIST_ITEM = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
var FENCE = /^\s*(`{3,}|~{3,})\s*([\w+-]*)/;
var PREFIXED_FENCE = /^(\[[^\]\n]{1,40}\])[ \t]+(?=(?:`{3,}|~{3,})[\w+-]*[ \t]*$)/gm;
var NOTE_DEF = /^\[\^([^\]\s]+)\]:\s*(.*)$/;
var TAG_LINE = /^\s*<\/?(?!br\b(?!>))[a-z][\w-]*(?:\s[^<>]*)?>\s*$/i;
var SETEXT = /^ {0,3}(?:=+|-+)\s*$/;
var SUPERSCRIPT = "⁰¹²³⁴⁵⁶⁷⁸⁹";
var splitRow = (line) => {
  const trimmed = line.trim().replace(/^\|/, "").replace(/(?<!\\)\|$/, "");
  const cells = [];
  let cell = "";
  for (let i = 0;i < trimmed.length; i++) {
    const ch = trimmed[i];
    if (ch === "\\" && trimmed[i + 1] === "|") {
      cell += "|";
      i++;
    } else if (ch === "|") {
      cells.push(cell.trim());
      cell = "";
    } else {
      cell += ch;
    }
  }
  cells.push(cell.trim());
  return cells;
};
var CELL_BREAK = /(`+)(?!`).+?(?<!`)\1(?!`)|<br\s*\/?>/gi;
var parseCell = (text, hl) => {
  if (text.length > MAX_INLINE)
    return parseInline(text, hl);
  const out = [];
  let at = 0;
  for (const m of text.matchAll(CELL_BREAK)) {
    if (m[1] !== undefined)
      continue;
    out.push(...parseInline(text.slice(at, m.index).trim(), hl), { kind: "text", text: `
` });
    at = m.index + m[0].length;
  }
  return at ? [...out, ...parseInline(text.slice(at).trim(), hl)] : parseInline(text, hl);
};
var INLINE = /(`+)(?!`)(.+?)(?<!`)\1(?!`)|\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)(?:\s+(?:"[^"\n]*"|'[^'\n]*'))?\)|\*\*(?!\s)((?:[^*]|\*[^*\s][^*]*?(?<!\s)\*)+?)(?<!\s)\*\*|(?<![\w_])__(?!\s)([^_]+?)(?<!\s)__(?![\w_])|~~([^~]+?)~~|(?<![\w*])\*([^*\s][^*]*?)(?<!\s)\*(?!\w)|(?<![\w_])_([^_\s][^_]*?)(?<!\s)_(?!\w)|(https?:\/\/(?:[^\s<>()]|\([^\s<>()]*\))*(?:[^\s<>().,;:!?'"]|\([^\s<>()]*\)))|(?<![\\$\w])\$(?=\S)((?:\\.|[^$\n\\])+?)(?<=\S)\$(?![\w$])|\[\^([^\]\s]+)\]|!\[([^\]]*)\]\(((?:[^()\s]|\([^()\s]*\))+)(?:\s+(?:"[^"\n]*"|'[^'\n]*'))?\)|<(https?:\/\/[^\s<>]+)>|\\([!-/:-@[-`{-~])/g;
var NUMBER = /(?<![\w.#/-]|\d[.,:])((?:(?<!\p{L})-(?=\d))?v?\d+(?:[.,:]\d+)*(?:%|ms|s|m|h|d|Gi|Mi|GB|MB|KB|x)?)(?![\w/])/gu;
var PATH = /(?<![\p{L}\p{M}\p{N}_/.:])((?:~|\.{1,2})?\/[\p{L}\p{M}\p{N}_.@+-]+(?:\/[\p{L}\p{M}\p{N}_.@+-]*)*)/gu;
var WHOLE_PATH = new RegExp(`^(?:${PATH.source})$`, PATH.flags.replace("g", ""));
var isPathSpelling = (text) => WHOLE_PATH.test(text);
var NAMED = {
  amp: "&",
  AMP: "&",
  lt: "<",
  LT: "<",
  gt: ">",
  GT: ">",
  quot: '"',
  QUOT: '"',
  apos: "'",
  nbsp: " ",
  COPY: "©",
  REG: "®",
  copy: "©",
  reg: "®",
  trade: "™",
  mdash: "—",
  ndash: "–",
  hellip: "…",
  minus: "−",
  times: "×",
  divide: "÷",
  plusmn: "±",
  deg: "°",
  middot: "·",
  bull: "•",
  sect: "§",
  para: "¶",
  micro: "µ",
  laquo: "«",
  raquo: "»",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
  sbquo: "‚",
  bdquo: "„",
  euro: "€",
  pound: "£",
  yen: "¥",
  cent: "¢",
  frac12: "½",
  frac14: "¼",
  frac34: "¾",
  sup2: "²",
  sup3: "³",
  larr: "←",
  rarr: "→",
  uarr: "↑",
  darr: "↓",
  harr: "↔",
  lArr: "⇐",
  rArr: "⇒",
  hArr: "⇔",
  le: "≤",
  ge: "≥",
  ne: "≠",
  asymp: "≈",
  infin: "∞",
  check: "✓",
  cross: "✗",
  star: "☆",
  hearts: "♥",
  ensp: " ",
  emsp: " ",
  thinsp: " "
};
var ENTITY = /&(?:#(\d{1,7})|#[xX]([\da-fA-F]{1,6})|([A-Za-z][A-Za-z\d]{1,31}));/g;
var codePoint = (n) => String.fromCodePoint(n > 0 && n <= 1114111 && (n < 55296 || n > 57343) ? n : 65533);
var decodeEntities = (text) => text.includes("&") ? text.replace(ENTITY, (m, dec, hex, name) => name ? Object.hasOwn(NAMED, name) ? NAMED[name] : m : codePoint(dec ? Number(dec) : parseInt(hex, 16))).replace(CONTROL, "") : text;
var linkText = (text) => /^`[^`]+`$/.test(text) ? text.slice(1, -1) : decodeEntities(text);
var decorate = (raw, hl) => {
  const text = decodeEntities(raw.replace(ROLE_MARKUP, "$1"));
  if (!hl.numbers && !hl.paths)
    return [{ kind: "text", text }];
  const marks = [];
  if (hl.paths)
    for (const m of text.matchAll(PATH))
      marks.push({ start: m.index, end: m.index + m[0].length, kind: "path" });
  if (hl.numbers) {
    for (const m of text.matchAll(NUMBER)) {
      const start = m.index;
      if (!marks.some((p) => start < p.end && start + m[0].length > p.start)) {
        marks.push({ start, end: start + m[0].length, kind: "number" });
      }
    }
  }
  marks.sort((a, b) => a.start - b.start);
  const out = [];
  let at = 0;
  for (const m of marks) {
    if (m.start > at)
      out.push({ kind: "text", text: text.slice(at, m.start) });
    out.push({ kind: m.kind, text: text.slice(m.start, m.end) });
    at = m.end;
  }
  if (at < text.length)
    out.push({ kind: "text", text: text.slice(at) });
  return out;
};
var inlineOf = (m, hl) => {
  if (m[2] !== undefined)
    return [{ kind: "code", text: m[2].replace(/^ ([^]*[^ ][^]*) $/, "$1") }];
  if (m[3] !== undefined)
    return [{ kind: "link", text: linkText(m[3]), href: m[4] }];
  if (m[5] !== undefined || m[6] !== undefined)
    return [{ kind: "strong", children: parseInline(m[5] ?? m[6] ?? "", hl) }];
  if (m[7] !== undefined)
    return [{ kind: "strike", children: parseInline(m[7], hl) }];
  if (m[8] !== undefined || m[9] !== undefined)
    return [{ kind: "emphasis", children: parseInline(m[8] ?? m[9] ?? "", hl) }];
  if (m[11] !== undefined)
    return isTex(m[11]) ? [{ kind: "math", text: texText(m[11]) }] : decorate(m[0], hl);
  if (m[12] !== undefined)
    return [{ kind: "footnote", text: m[12] }];
  if (m[14] !== undefined)
    return [{ kind: "image", text: m[13] || "image", src: m[14] }];
  const url = m[10] ?? m[15];
  return url === undefined ? [] : [{ kind: "link", text: url, href: url }];
};
var parseInline = (text, hl) => {
  if (text.length > MAX_INLINE)
    return [{ kind: "text", text: dropTints(text) }];
  const out = [];
  let at = 0;
  let plain = "";
  for (const m of text.matchAll(INLINE)) {
    plain += text.slice(at, m.index);
    at = m.index + m[0].length;
    if (m[16] !== undefined) {
      plain += m[16];
      continue;
    }
    if (plain)
      out.push(...tinted(plain, hl));
    plain = "";
    out.push(...inlineOf(m, hl));
  }
  plain += text.slice(at);
  if (plain)
    out.push(...tinted(plain, hl));
  return out;
};
var TEX = {
  alpha: "α",
  beta: "β",
  gamma: "γ",
  Gamma: "Γ",
  delta: "δ",
  Delta: "Δ",
  epsilon: "ε",
  varepsilon: "ε",
  zeta: "ζ",
  eta: "η",
  theta: "θ",
  Theta: "Θ",
  iota: "ι",
  kappa: "κ",
  lambda: "λ",
  Lambda: "Λ",
  mu: "μ",
  nu: "ν",
  xi: "ξ",
  Xi: "Ξ",
  pi: "π",
  Pi: "Π",
  rho: "ρ",
  sigma: "σ",
  Sigma: "Σ",
  tau: "τ",
  upsilon: "υ",
  phi: "φ",
  varphi: "φ",
  Phi: "Φ",
  chi: "χ",
  psi: "ψ",
  Psi: "Ψ",
  omega: "ω",
  Omega: "Ω",
  cdot: "·",
  times: "×",
  div: "÷",
  pm: "±",
  mp: "∓",
  le: "≤",
  leq: "≤",
  ge: "≥",
  geq: "≥",
  neq: "≠",
  ne: "≠",
  approx: "≈",
  sim: "∼",
  equiv: "≡",
  propto: "∝",
  infty: "∞",
  to: "→",
  rightarrow: "→",
  leftarrow: "←",
  Rightarrow: "⇒",
  iff: "⇔",
  mapsto: "↦",
  sum: "Σ",
  prod: "∏",
  int: "∫",
  iint: "∬",
  oint: "∮",
  partial: "∂",
  nabla: "∇",
  in: "∈",
  notin: "∉",
  subset: "⊂",
  subseteq: "⊆",
  cup: "∪",
  cap: "∩",
  forall: "∀",
  exists: "∃",
  neg: "¬",
  land: "∧",
  lor: "∨",
  emptyset: "∅",
  ldots: "…",
  cdots: "⋯",
  dots: "…",
  ell: "ℓ",
  hbar: "ℏ",
  lceil: "⌈",
  rceil: "⌉",
  lfloor: "⌊",
  rfloor: "⌋",
  langle: "⟨",
  rangle: "⟩",
  mid: "∣",
  quad: " ",
  qquad: "  "
};
var FUNCTIONS = new Set(["ln", "log", "exp", "min", "max", "sin", "cos", "tan", "lim", "det", "sup", "inf", "arg", "deg", "gcd", "Pr"]);
var PLAIN2 = new Set(["text", "mathrm", "mathit", "mathbf", "textbf", "texttt", "mathsf", "operatorname", "boldsymbol"]);
var SPACES = { ",": " ", ";": " ", ":": " ", " ": " ", "!": "", "\\": " ", "{": "{", "}": "}", "%": "%", $: "$", "&": "&", "#": "#", _: "_" };
var scriptMap = (from, to) => new Map(Array.from(from).map((c, i) => [c, Array.from(to)[i]]));
var SUP = scriptMap("0123456789+-−=()niabcdefghjklmoprstuvwxyzABDEGHIJKLMNOPRTUVW", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁻⁼⁽⁾ⁿⁱᵃᵇᶜᵈᵉᶠᵍʰʲᵏˡᵐᵒᵖʳˢᵗᵘᵛʷˣʸᶻᴬᴮᴰᴱᴳᴴᴵᴶᴷᴸᴹᴺᴼᴾᴿᵀᵁⱽᵂ");
var SUB = scriptMap("0123456789+-−=()aehijklmnoprstuvx", "₀₁₂₃₄₅₆₇₈₉₊₋₋₌₍₎ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓ");
var LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var FONTS = { mathbb: "\uD835\uDD38\uD835\uDD39ℂ\uD835\uDD3B\uD835\uDD3C\uD835\uDD3D\uD835\uDD3Eℍ\uD835\uDD40\uD835\uDD41\uD835\uDD42\uD835\uDD43\uD835\uDD44ℕ\uD835\uDD46ℙℚℝ\uD835\uDD4A\uD835\uDD4B\uD835\uDD4C\uD835\uDD4D\uD835\uDD4E\uD835\uDD4F\uD835\uDD50ℤ", mathcal: "\uD835\uDC9Cℬ\uD835\uDC9E\uD835\uDC9Fℰℱ\uD835\uDCA2ℋℐ\uD835\uDCA5\uD835\uDCA6ℒℳ\uD835\uDCA9\uD835\uDCAA\uD835\uDCAB\uD835\uDCACℛ\uD835\uDCAE\uD835\uDCAF\uD835\uDCB0\uD835\uDCB1\uD835\uDCB2\uD835\uDCB3\uD835\uDCB4\uD835\uDCB5" };
var FN = "\x00";
var script = (text, map, mark) => {
  const chars = Array.from(text);
  const values = new Set(map.values());
  if (chars.length > 0 && chars.every((c) => map.has(c) || values.has(c)))
    return chars.map((c) => map.get(c) ?? c).join("");
  return mark + (chars.length === 1 ? text : `(${text})`);
};
var atomic = (text) => /^√?[\p{L}\p{N}.,]+$/u.test(text) || Array.from(text).length === 1;
var texUnicode = (tex) => {
  let i = 0;
  const name = () => {
    const m = /^[A-Za-z]+/.exec(tex.slice(i));
    if (m)
      return i += m[0].length, m[0];
    return tex[i++] ?? "";
  };
  const arg = () => {
    while (tex[i] === " ")
      i++;
    if (tex[i] === "{") {
      let depth = 0;
      const start = ++i;
      for (;i < tex.length; i++) {
        if (tex[i] === "\\")
          i++;
        else if (tex[i] === "{")
          depth++;
        else if (tex[i] === "}" && depth-- === 0)
          break;
      }
      return tex.slice(start, i++);
    }
    if (tex[i] === "\\")
      return i++, `\\${name()}`;
    return tex[i++] ?? "";
  };
  const out = [];
  const prev = () => out.join("").slice(-1);
  while (i < tex.length) {
    const c = tex[i++];
    if (c === "\\") {
      const cmd = name();
      if (Object.hasOwn(SPACES, cmd))
        out.push(SPACES[cmd]);
      else if (cmd === "frac" || cmd === "dfrac" || cmd === "tfrac") {
        const top = texUnicode(arg());
        const bottom = texUnicode(arg());
        const frac = `${atomic(top) ? top : `(${top})`}/${atomic(bottom) ? bottom : `(${bottom})`}`;
        const loose = /^$|[\s(=,[]$/.test(prev()) && /^(\s|$|\\right|[)\],])/.test(tex.slice(i));
        out.push(loose ? frac : `(${frac})`);
      } else if (cmd === "sqrt") {
        const inner = texUnicode(arg());
        out.push(`√${atomic(inner) ? inner : `(${inner})`}`);
      } else if (PLAIN2.has(cmd))
        out.push(cmd === "text" ? arg() : texUnicode(arg()));
      else if (Object.hasOwn(FONTS, cmd))
        out.push(Array.from(arg()).map((l) => LETTERS.includes(l) ? Array.from(FONTS[cmd])[LETTERS.indexOf(l)] : l).join(""));
      else if (cmd === "left" || cmd === "right" || cmd === "big" || cmd === "Big" || cmd === "bigg") {
        const d = tex[i] === "\\" ? (i++, name()) : tex[i++] ?? "";
        out.push(d === "." ? "" : d === "{" || d === "}" ? d : Object.hasOwn(TEX, d) ? TEX[d] : d);
      } else if (FUNCTIONS.has(cmd))
        out.push(cmd + FN);
      else
        out.push(Object.hasOwn(TEX, cmd) ? TEX[cmd] : `\\${cmd}`);
    } else if (c === "^" || c === "_")
      out.push(script(texUnicode(arg()), c === "^" ? SUP : SUB, c));
    else if (c === "{") {
      i--;
      out.push(texUnicode(arg()));
    } else if (c === "}")
      continue;
    else if (c === "~" || c === "&")
      out.push(" ");
    else
      out.push(c);
  }
  return out.join("");
};
var isTex = (tex) => /[\\^_={}]/.test(tex) || /^[A-Za-z]$/.test(tex);
var texParses = (tex) => {
  if (tex.length > MAX_INLINE)
    return false;
  let depth = 0;
  for (let i = 0;i < tex.length; i++) {
    if (tex[i] === "\\")
      i++;
    else if (tex[i] === "{" && ++depth > MAX_TEX_DEPTH)
      return false;
    else if (tex[i] === "}" && --depth < 0)
      return false;
  }
  return depth === 0;
};
var texText = (tex) => !texParses(tex) ? tex : texUnicode(tex).replace(new RegExp(`${FN}(?=[\\p{L}\\p{N}])`, "gu"), " ").replaceAll(FN, "").replace(/\)\(/g, ")·(").replace(/ {2,}/g, " ").trim();
var inlineText = (inline) => inline.map((n) => ("children" in n) ? inlineText(n.children) : n.text).join("");
var mathAt = (lines, start, miss) => {
  const trimmed = (n) => (lines[n] ?? "").trim();
  const first = trimmed(start);
  if (start < miss.end || !first.startsWith("$$"))
    return null;
  const open = first.slice(2);
  let end = start;
  if (!(open.length >= 2 && open.endsWith("$$"))) {
    end = start + 1;
    while (end < lines.length && !trimmed(end).endsWith("$$")) {
      if (trimmed(end) === "")
        return miss.end = end, null;
      end++;
    }
    if (end === lines.length)
      return miss.end = end, null;
  }
  const body = end === start ? [open.slice(0, -2)] : [open, ...lines.slice(start + 1, end), trimmed(end).slice(0, -2)];
  const tex = body.filter((line) => line.trim() !== "").map((line, i, all) => i === 0 || i === all.length - 1 ? line.trim() : line);
  return tex.length ? { lines: tex, end } : null;
};
var displayText = (inline) => inline.map((n) => n.kind === "link" && n.text !== n.href ? `${n.text} (${n.href})` : ("children" in n) ? displayText(n.children) : n.text).join("");
var isWebLink = (href) => /^(https?:|mailto:)/i.test(href);
var markOf = (n) => [...String(n)].map((d) => SUPERSCRIPT[Number(d)]).join("");
var numberNotes = (blocks, defs, hl) => {
  const order = new Map;
  const seen = (nodes) => nodes.forEach((n) => {
    if (n.kind === "footnote" && defs.has(n.text) && !order.has(n.text))
      order.set(n.text, order.size + 1);
    else if ("children" in n)
      seen(n.children);
  });
  const fix = (nodes) => nodes.map((n) => n.kind === "footnote" ? order.has(n.text) ? { kind: "footnote", text: markOf(order.get(n.text)), note: order.get(n.text) } : { kind: "text", text: `[^${n.text}]` } : ("children" in n) ? { ...n, children: fix(n.children) } : n);
  const mapInlines = (b, f) => ("inline" in b) ? { ...b, inline: f(b.inline) } : b.kind === "list" ? { ...b, items: b.items.map((it) => ({ ...it, inline: f(it.inline), ...it.blocks ? { blocks: it.blocks.map((c) => mapInlines(c, f)) } : {} })) } : b.kind === "table" ? { ...b, header: b.header.map(f), rows: b.rows.map((r) => r.map(f)) } : b.kind === "quote" || b.kind === "alert" ? { ...b, blocks: b.blocks.map((c) => mapInlines(c, f)) } : b;
  blocks.forEach((b) => mapInlines(b, (nodes) => (seen(nodes), nodes)));
  for (const label of defs.keys())
    if (!order.has(label))
      order.set(label, order.size + 1);
  const out = blocks.map((b) => mapInlines(b, fix));
  const notes = [...defs].sort(([a], [b]) => order.get(a) - order.get(b)).map(([label, text]) => ({ mark: markOf(order.get(label)), inline: fix(parseInline(text, hl)), note: order.get(label) }));
  return defs.size ? [...out, { kind: "notes", notes, raw: "" }] : out;
};
var CONTROL = /\u001b\][^\u0007\u001b\n]{0,1024}(?:\u0007|\u001b\\)?|\u001b\[[0-?]*[ -/]*[@-~]|\u001b[@-_]?|[\u0000-\u0008\u000b-\u001f\u007f-\u009f]/g;
var TINT_ON = { "2": "dim", "3": "italic", "90": "gray", "36": "cyan", "32": "green", "33": "yellow" };
var TINT_KEYS = Object.keys(TINT_ON);
var keepTints = (raw) => raw.replace(/\u001b\[(\d+)m/g, (m, code) => (code in TINT_ON) ? `${String.fromCharCode(57600 + TINT_KEYS.indexOf(code))}` : code === "22" || code === "23" || code === "39" ? "" : m);
var TINTED = /\uE000([\uE100-\uE1FF])([^\uE000\uE001]*)\uE001?/g;
var breakBefore = (line) => line.trimStart().startsWith("") ? `
` : " ";
var joinLines = (lines) => lines.map((l, i) => {
  const t = l.trim();
  if (i === lines.length - 1)
    return t;
  return / {2,}$/.test(l) || t.endsWith("\\") ? `${t.replace(/\\$/, "")}
` : `${t}${breakBefore(lines[i + 1])}`;
}).join("");
var dropTints = (text) => text.replace(/\uE000[\uE100-\uE1FF]?|\uE001/g, "");
var tinted = (text, hl) => {
  if (!text.includes("") && !text.includes(""))
    return decorate(text, hl);
  const out = [];
  let at = 0;
  for (const m of text.matchAll(TINTED)) {
    if (m.index > at)
      out.push(...decorate(dropTints(text.slice(at, m.index)), hl));
    if (m[2])
      out.push({ kind: "dim", text: m[2].replace(ROLE_MARKUP, "$1"), tint: TINT_ON[TINT_KEYS[m[1].charCodeAt(0) - 57600]] });
    at = m.index + m[0].length;
  }
  if (at < text.length)
    out.push(...decorate(dropTints(text.slice(at)), hl));
  return out;
};
var untint = (b) => {
  const raw = dropTints(b.raw);
  if (b.kind === "code")
    return { ...b, raw, lines: b.lines.map(dropTints) };
  if (b.kind === "quote" || b.kind === "alert")
    return { ...b, raw, blocks: b.blocks.map(untint) };
  if (b.kind === "list")
    return { ...b, raw, items: b.items.map((it) => it.blocks ? { ...it, blocks: it.blocks.map(untint) } : it) };
  return { ...b, raw };
};
var parse = (raw, hl) => {
  const source = keepTints(raw).replace(CONTROL, "").replace(PREFIXED_FENCE, `$1
`);
  const parsed = parseBlocks(source, hl);
  const blocks = /[\uE000\uE001]/.test(source) ? parsed.map(untint) : parsed;
  return source.includes("[^") ? numberNotes(blocks, notesOf(source), hl) : blocks;
};
var notesOf = (source, defs = new Map, depth = 0) => {
  const lines = source.replace(/\r\n?/g, `
`).split(`
`);
  let closer;
  let last;
  for (let i = 0;i < lines.length; i++) {
    const line = lines[i];
    if (!closer && depth < MAX_QUOTE_DEPTH && QUOTE.test(line)) {
      const body = [];
      while (i < lines.length && QUOTE.test(lines[i]))
        body.push(lines[i++].replace(/^\s*>\s?/, ""));
      i--;
      notesOf(body.join(`
`), defs, depth + 1);
      last = undefined;
      continue;
    }
    const run = FENCE.exec(line)?.[1];
    const fenced = closer !== undefined || run !== undefined;
    if (closer?.test(line))
      closer = undefined;
    else if (!closer && run)
      closer = closerOf(run);
    const def = fenced ? null : NOTE_DEF.exec(line);
    if (def) {
      last = def[1];
      if (!defs.has(last))
        defs.set(last, def[2] ?? "");
    } else if (last !== undefined && /^\s{2,}\S/.test(line))
      defs.set(last, `${defs.get(last)} ${line.trim()}`);
    else
      last = undefined;
  }
  return defs;
};
var indentOf = (line) => (line.match(/^\s*/)?.[0] ?? "").replace(/\t/g, "  ").length;
var closerOf = (run) => new RegExp(`^\\s*\\${run[0]}{${run.length},}\\s*$`);
var tableRows = (lines, width, hl) => {
  const end = lines.findIndex((l) => !l.includes("|") || l.trim() === "");
  return lines.slice(0, end < 0 ? lines.length : end).map((l) => {
    const cells = splitRow(l);
    return Array.from({ length: width }, (_, c) => parseCell(cells[c] ?? "", hl));
  });
};
var attachLine = (lines, i, list, hl, depth) => {
  const at = (n) => lines[n] ?? "";
  const { items, contentIndent, texts } = list;
  const indent = indentOf(at(i));
  let owner = items.length - 1;
  while (owner > 0 && contentIndent[owner] > indent)
    owner--;
  const target = items[owner];
  const fence = FENCE.exec(at(i));
  const last = target.blocks?.at(-1);
  if (fence) {
    const from = i;
    const run = fence[1] ?? "```";
    const closer = closerOf(run);
    const strip = new RegExp(`^ {0,${indent}}`);
    const body = [];
    i++;
    while (i < lines.length && !closer.test(at(i)) && (at(i).trim() === "" || indentOf(at(i)) >= indent))
      body.push(at(i++).replace(strip, ""));
    const isOpen = i === lines.length;
    if (!isOpen && !closer.test(at(i))) {
      while (body.at(-1)?.trim() === "")
        body.pop();
      i--;
    }
    target.blocks = [...target.blocks ?? [], { kind: "code", lang: fence[2] ?? "", lines: body, ...isOpen ? { isOpen: true } : {}, raw: lines.slice(from, i + 1).join(`
`) }];
  } else if (depth < MAX_QUOTE_DEPTH && QUOTE.test(at(i))) {
    const from = i;
    while (QUOTE.test(at(i + 1)) && indentOf(at(i + 1)) >= 2)
      i++;
    target.blocks = [...target.blocks ?? [], ...parseBlocks(lines.slice(from, i + 1).join(`
`), hl, depth)];
  } else if (last?.kind === "paragraph") {
    last.raw += `
${at(i)}`;
    last.inline = parseInline(joinLines(last.raw.split(`
`)), hl);
  } else if (last) {
    target.blocks.push({ kind: "paragraph", inline: parseInline(at(i).trim(), hl), raw: at(i) });
  } else {
    texts[owner].push(at(i));
  }
  return i;
};
var lineBlock = (line, hl) => {
  if (TAG_LINE.test(line))
    return { kind: "paragraph", inline: [{ kind: "dim", text: line.trim() }] };
  const heading = /^(#{1,6})\s+(.*?)(?:\s+#+)?\s*$/.exec(line);
  if (heading)
    return { kind: "heading", level: (heading[1] ?? "#").length, inline: parseInline(heading[2] ?? "", hl) };
  return /^\s*([-*_])(\s*\1){2,}\s*$/.test(line) ? { kind: "rule" } : null;
};
var parseBlocks = (source, hl, depth = 0) => {
  const lines = source.replace(/\r\n?/g, `
`).split(`
`);
  const at = (n) => lines[n] ?? "";
  const blocks = [];
  const add = (block, from, to) => blocks.push({ ...block, raw: lines.slice(from, to).join(`
`) });
  const mathMiss = { end: -1 };
  let paraStart = 0;
  let para = [];
  const flush = (end) => {
    if (para.length)
      add({ kind: "paragraph", inline: parseInline(joinLines(para), hl) }, paraStart, end);
    para = [];
  };
  for (let i = 0;i < lines.length; i++) {
    const line = at(i);
    const fence = FENCE.exec(line);
    if (fence) {
      flush(i);
      const start = i;
      const run = fence[1] ?? "```";
      const closer = closerOf(run);
      const body = [];
      i++;
      while (i < lines.length && !closer.test(at(i)))
        body.push(at(i++));
      add({ kind: "code", lang: fence[2] ?? "", lines: body, ...i < lines.length ? {} : { isOpen: true } }, start, i + 1);
      continue;
    }
    const math = mathAt(lines, i, mathMiss);
    if (math) {
      flush(i);
      add({ kind: "code", lang: "math", lines: math.lines }, i, math.end + 1);
      i = math.end;
      continue;
    }
    if (line.trim() === "") {
      flush(i);
      continue;
    }
    if (NOTE_DEF.test(line)) {
      flush(i);
      while (/^\s{2,}\S/.test(at(i + 1)))
        i++;
      continue;
    }
    if (para.length && SETEXT.test(line)) {
      add({ kind: "heading", level: line.trim().startsWith("=") ? 1 : 2, inline: parseInline(joinLines(para), hl) }, paraStart, i + 1);
      para = [];
      continue;
    }
    const single = lineBlock(line, hl);
    if (single) {
      flush(i);
      add(single, i, i + 1);
      continue;
    }
    if (line.includes("|") && i + 1 < lines.length && TABLE_SEP.test(at(i + 1))) {
      flush(i);
      const start = i;
      const header = splitRow(line);
      const align = Array.from({ length: header.length }, (_, c) => {
        const sep = splitRow(at(i + 1))[c] ?? "";
        return sep.startsWith(":") && sep.endsWith(":") ? "center" : sep.endsWith(":") ? "right" : "left";
      });
      const rows = tableRows(lines.slice(i + 2), header.length, hl);
      i += 2 + rows.length;
      add({ kind: "table", header: header.map((c) => parseCell(c, { numbers: false, paths: false })), align, rows }, start, i);
      i--;
      continue;
    }
    if (depth < MAX_QUOTE_DEPTH && QUOTE.test(line)) {
      flush(i);
      const start = i;
      const body = [];
      while (i < lines.length && QUOTE.test(at(i)))
        body.push(at(i++).replace(/^\s*>\s?/, ""));
      const alert = ALERT.exec(body[0] ?? "");
      const inner = (rows) => parseBlocks(rows.join(`
`), hl, depth + 1);
      if (alert)
        add({ kind: "alert", level: alert[1].toLowerCase(), blocks: inner([alert[2], ...body.slice(1)]) }, start, i);
      else {
        const quoted = inner(body);
        if (quoted.length)
          add({ kind: "quote", blocks: quoted }, start, i);
      }
      i--;
      continue;
    }
    const item = LIST_ITEM.exec(line);
    if (item) {
      flush(i);
      const start = i;
      const ordered = /\d/.test(item[2] ?? "");
      const items = [];
      const contentIndent = [];
      const texts = [];
      while (i < lines.length) {
        const it = LIST_ITEM.exec(at(i));
        if (it) {
          const lead = indentOf(it[1] ?? "");
          contentIndent.push(lead + (it[2] ?? "").length + 1);
          const task = /^\[([ xX])\]\s+(.*)$/.exec(it[3] ?? "");
          texts.push([task ? task[2] : it[3] ?? ""]);
          items.push({ marker: it[2] ?? "-", depth: Math.floor(lead / 2), ...task ? { task: task[1] !== " " } : {}, inline: parseInline(texts.at(-1)[0], hl) });
        } else if (/^\s{2,}\S/.test(at(i)) && items.length) {
          i = attachLine(lines, i, { items, contentIndent, texts }, hl, depth);
        } else {
          break;
        }
        i++;
      }
      texts.forEach((t, k) => {
        if (t.length > 1)
          items[k].inline = parseInline(joinLines(t), hl);
      });
      add({ kind: "list", ordered, items }, start, i);
      i--;
      continue;
    }
    if (!para.length)
      paraStart = i;
    para.push(line);
  }
  flush(lines.length);
  return blocks;
};

// src/core/charts.ts
var DAY = 86400000;
var STEPS = [1, 5, 15, 30, 60, 120, 360, 720, 1440, 2880, 10080, 20160, 43200, 129600, 525600].map((m) => m * 60000);
var UNIT = { ms: 1, s: 1000, m: 60000, h: 3600000, d: DAY, w: 7 * DAY };
var TAGS = /^(done|active|crit|milestone)$/i;
var IGNORED = /^(dateformat|axisformat|tickinterval|excludes|includes|todaymarker|weekday|weekend|inclusiveenddates|topaxis|displaymode|acctitle|accdescr|click)\b/i;
var body = (source) => source.split(`
`).map((l) => l.trim()).filter((l) => l && !l.startsWith("%%"));
var fit = (label, max) => {
  if (width(label) <= max)
    return label;
  let out = "";
  for (const g of graphemes(label)) {
    if (width(out + g) > max - 1)
      break;
    out += g;
  }
  return `${out.trimEnd()}…`;
};
var pad = (text, size) => text + " ".repeat(Math.max(0, size - width(text)));
var clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
var QUADRANTS = " ▘▝▀▖▌▞▛▗▚▐▜▄▙▟█";
var OCTANT_OLD = {
  0: " ",
  1: "\uD833\uDEA8",
  2: "\uD833\uDEAB",
  3: "\uD83E\uDF82",
  5: "▘",
  10: "▝",
  15: "▀",
  20: "\uD83E\uDFE6",
  40: "\uD83E\uDFE7",
  63: "\uD83E\uDF85",
  64: "\uD833\uDEA3",
  80: "▖",
  85: "▌",
  90: "▞",
  95: "▛",
  128: "\uD833\uDEA0",
  160: "▗",
  165: "▚",
  170: "▐",
  175: "▜",
  192: "▂",
  240: "▄",
  245: "▙",
  250: "▟",
  252: "▆",
  255: "█"
};
var OCTANTS = (() => {
  let next = 118016;
  return Array.from({ length: 256 }, (_, mask) => OCTANT_OLD[mask] ?? String.fromCodePoint(next++));
})();
var quadrantCell = (sliceAt, cx, cy) => {
  let mask = 0;
  const votes = new Map;
  for (const [bit, sx, sy] of [[1, 0, 0], [2, 1, 0], [4, 0, 1], [8, 1, 1]]) {
    const slice = sliceAt(cx + (sx + 0.5) / 2, 2 * cy + sy + 0.5);
    if (slice < 0)
      continue;
    mask |= bit;
    votes.set(slice, (votes.get(slice) ?? 0) + 1);
  }
  return [QUADRANTS[mask], mask ? [...votes].sort((a, b) => b[1] - a[1])[0][0] : -1, -1];
};
var octantCell = (sliceAt, cx, cy) => {
  const at = Array.from({ length: 8 }, (_, k) => sliceAt(cx + (k % 2 + 0.5) / 2, 2 * cy + (Math.floor(k / 2) + 0.5) / 2));
  const votes = new Map;
  for (const slice of at)
    if (slice >= 0)
      votes.set(slice, (votes.get(slice) ?? 0) + 1);
  if (votes.size === 0)
    return [" ", -1, -1];
  const ranked = [...votes].sort((a, b) => b[1] - a[1]).map(([slice]) => slice);
  const hue = ranked[0];
  const rim = at.some((slice) => slice < 0);
  const shared = !rim && ranked.length > 1;
  const mask = at.reduce((bits, slice, k) => (shared ? slice === hue : slice >= 0) ? bits | 1 << k : bits, 0);
  return [OCTANTS[mask], hue, shared ? ranked[1] : -1];
};
var roundPie = (colors, title, slices, legend, columns, aspect, octants) => {
  const radius = Math.min(6, Math.floor((columns - 10 - Math.max(...legend.map(width))) / (2 * aspect)));
  if (radius < 4 || slices.length > colors)
    return null;
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  let seen = 0;
  const bounds = slices.map((s) => seen += s.value / total);
  const sliceAt = (x, y) => {
    const dx = x - aspect * radius;
    const dy = (y - 2 * radius) * aspect / 2;
    if (dx * dx + dy * dy > aspect * aspect * radius * radius)
      return -1;
    const turn = (Math.atan2(dx, -dy) / (2 * Math.PI) + 1) % 1;
    return bounds.findIndex((b) => turn < b);
  };
  const cell = octants ? octantCell : quadrantCell;
  const cells = Array.from({ length: 2 * radius }, (_, cy) => Array.from({ length: Math.round(2 * aspect * radius) }, (_, cx) => cell(sliceAt, cx, cy)));
  const rows = cells.map((row) => row.map(([glyph]) => glyph).join(""));
  const hues = cells.map((row) => row.map(([, hue]) => hue));
  const backs = cells.map((row) => row.map(([, , back]) => back));
  const offset = Math.floor((rows.length - legend.length) / 2);
  legend.forEach((line, i) => {
    rows[offset + i] += `   ██ ${line}`;
    hues[offset + i].push(-1, -1, -1, i, i);
    backs[offset + i].push(-1, -1, -1, -1, -1);
  });
  const trimmed = rows.map((r) => r.trimEnd());
  const chartWidth = Math.max(0, ...trimmed.map(width));
  const heading = title ? `${" ".repeat(Math.max(0, Math.floor((chartWidth - width(title.trim())) / 2)))}${title.trim()}` : undefined;
  return {
    text: [...heading ? [heading, ""] : [], ...trimmed].join(`
`),
    slices: [...heading ? [[], []] : [], ...hues],
    backs: octants ? [...heading ? [[], []] : [], ...backs] : undefined,
    pie: { bounds, radius, legend, title: title?.trim() || undefined }
  };
};
var sliceOf = (bounds, dx, dy) => {
  const turn = (Math.atan2(dx, -dy) / (2 * Math.PI) + 1) % 1;
  let i = 0;
  while (i < bounds.length - 1 && turn >= bounds[i])
    i++;
  return i;
};
var raysOf = (bounds) => bounds.length > 1 ? bounds.map((b) => [Math.sin(2 * Math.PI * b), -Math.cos(2 * Math.PI * b)]) : [];
var nearRay = (rays, dx, dy) => rays.some(([ux, uy]) => dx * ux + dy * uy > -1 && Math.abs(dx * uy - dy * ux) < 1);
var SUBSAMPLES = 4;
var paintPixel = ({ out, bounds, rays, colors, radius }, at, dx, dy) => {
  const steps = Math.abs(Math.hypot(dx, dy) - radius) < 1 || nearRay(rays, dx, dy) ? SUBSAMPLES : 1;
  let r = 0;
  let g = 0;
  let b = 0;
  let inside = 0;
  for (let sy = 0;sy < steps; sy++)
    for (let sx = 0;sx < steps; sx++) {
      const x = dx + (sx + 0.5) / steps - 0.5;
      const y = dy + (sy + 0.5) / steps - 0.5;
      if (x * x + y * y > radius * radius)
        continue;
      const color = colors[sliceOf(bounds, x, y) % colors.length];
      r += color[0];
      g += color[1];
      b += color[2];
      inside++;
    }
  if (inside === 0)
    return;
  out.set([Math.round(r / inside), Math.round(g / inside), Math.round(b / inside), Math.round(255 * inside / (steps * steps))], at);
};
var pieRgba = (bounds, colors, side) => {
  const center = side / 2;
  const raster = { out: new Uint8Array(side * side * 4), bounds, rays: raysOf(bounds), colors, radius: center - 1 };
  for (let y = 0;y < side; y++)
    for (let x = 0;x < side; x++)
      paintPixel(raster, (y * side + x) * 4, x + 0.5 - center, y + 0.5 - center);
  return raster.out;
};
var shares = (slices, showData) => {
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  const labelWidth = Math.max(...slices.map((s) => width(s.label)));
  const percents = slices.map((s) => {
    const pct = Math.round(s.value / total * 100);
    return `${pct === 0 && s.value > 0 ? "<1" : pct}%`;
  });
  const valueWidth = Math.max(...slices.map((s) => s.text.length));
  const pctWidth = Math.max(...percents.map((p) => p.length));
  return slices.map((s, i) => ({ label: pad(s.label, labelWidth), tail: `${showData ? `${s.text.padStart(valueWidth)}  ` : ""}${percents[i].padStart(pctWidth)}` }));
};
var barPie = (slices, rows, ascii, columns) => {
  const max = slices[0].value;
  const bar = clamp(columns - 6 - width(rows[0].label) - width(rows[0].tail), 8, 40);
  return slices.map((s, i) => {
    const cells = s.value > 0 ? Math.max(1, Math.round(s.value / max * bar)) : 0;
    return `${rows[i].label}  ${(ascii ? "#" : "█").repeat(cells).padEnd(bar)} ${rows[i].tail}`;
  });
};
var unquote = (text) => text?.trim().replace(/^"(.*)"$/, "$1");
var pieLines = (lines, heading, data) => {
  let title = heading;
  let showData = data;
  const slices = [];
  for (const line of lines) {
    const named = /^title\s+(.*)$/i.exec(line);
    if (named)
      title = unquote(named[1]);
    else if (/^showData$/i.test(line))
      showData = true;
    else if (!/^acc(Title|Descr)\b/.test(line)) {
      const slice = /^"([^"]*)"\s*:\s*([\d.]+)$/.exec(line);
      const value = Number(slice?.[2]);
      if (!slice || !Number.isFinite(value))
        return null;
      slices.push({ label: fit(slice[1], 20), text: slice[2], value });
    }
  }
  return slices.reduce((sum, s) => sum + s.value, 0) > 0 ? { title, showData, slices } : null;
};
var pieText = (source, ascii, columns, colors = 0, aspect = 2, octants = false) => {
  const [first = "", ...rest] = body(source);
  const head = /^pie\b(\s+showData)?(?:\s+title\s+(.*))?$/i.exec(first);
  if (!head)
    return null;
  const parsed = pieLines(rest, unquote(head[2]), !!head[1]);
  if (!parsed)
    return null;
  const { title, showData, slices } = parsed;
  slices.sort((a, b) => b.value - a.value);
  const rows = shares(slices, showData);
  return roundPie(ascii ? 0 : colors, title, slices, rows.map((r) => `${r.label} ${r.tail}`), columns, aspect, octants) ?? { text: [...title ? [title.trim()] : [], ...barPie(slices, rows, ascii, columns)].join(`
`) };
};
var dateParser = (format) => {
  const order = [];
  let pattern = "";
  for (const [token, literal] of format.matchAll(/\[([^\]]*)\]|YYYY|MM|DD|HH|mm|ss|[\s\S]/g)) {
    if (token.length > 1 && literal === undefined) {
      order.push(token);
      pattern += token === "YYYY" ? "(\\d{4})" : "(\\d{1,2})";
    } else if (/^[YMDHhmsSAaXxQwk]$/.test(token))
      return null;
    else
      pattern += (literal ?? token).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  const exact = new RegExp(`^${pattern}$`);
  return (text) => {
    const m = exact.exec(text);
    if (!m)
      return;
    const part = (token, fallback) => order.includes(token) ? Number(m[order.indexOf(token) + 1]) : fallback;
    return Date.UTC(part("YYYY", 1970), part("MM", 1) - 1, part("DD", 1), part("HH", 0), part("mm", 0), part("ss", 0));
  };
};
var stamp = (t, span, sameYear) => {
  const iso = new Date(t).toISOString();
  return span < 2 * DAY ? iso.slice(11, 16) : sameYear ? iso.slice(5, 10) : iso.slice(0, 10);
};
var EIGHTHS = " ▏▎▍▌▋▊▉";
var fineBar = (from, to, fallback) => {
  const half = from % 1 >= 0.25 && from % 1 < 0.75;
  const start = half ? Math.floor(from) + 1 : Math.round(from);
  const eighths = Math.round(to * 8);
  const whole = Math.floor(eighths / 8) - start;
  if (whole < 1)
    return " ".repeat(fallback) + "█";
  return " ".repeat(start - (half ? 1 : 0)) + (half ? "▐" : "") + "█".repeat(whole) + (eighths % 8 > 1 ? EIGHTHS[eighths % 8] : "");
};
var ganttText = (source, ascii, columns) => {
  const [first = "", ...rest] = body(source);
  if (!/^gantt$/i.test(first))
    return null;
  const format = /^dateFormat\s+(.+)$/im.exec(rest.join(`
`))?.[1]?.trim() ?? "YYYY-MM-DD";
  const parse = dateParser(format);
  if (!parse)
    return null;
  let title;
  const rows = [];
  const ends = new Map;
  let previous;
  for (const line of rest) {
    const named = /^title\s+(.*)$/i.exec(line);
    const section = /^section\s+(.*)$/i.exec(line);
    if (named)
      title = named[1];
    else if (section)
      rows.push({ section: fit(section[1].trim(), 24) });
    else if (!IGNORED.test(line)) {
      const colon = line.indexOf(":");
      if (colon < 1)
        return null;
      const items = line.slice(colon + 1).split(",").map((s) => s.trim());
      let milestone = false;
      while (items.length > 1 && TAGS.test(items[0]))
        milestone = /milestone/i.test(items.shift()) || milestone;
      if (items.length > 3)
        return null;
      const [id, from, to] = items.length === 3 ? items : items.length === 2 ? [undefined, ...items] : [undefined, undefined, items[0]];
      const after = /^after\s+(.+)$/i.exec(from ?? "");
      const start = from === undefined ? previous : after ? Math.max(...after[1].split(/\s+/).map((ref) => ends.get(ref)?.end ?? NaN)) : parse(from);
      if (start === undefined || !Number.isFinite(start))
        return null;
      const duration = /^(\d+(?:\.\d+)?)(ms|s|m|h|d|w)$/.exec(to ?? "");
      const until = /^until\s+(\S+)$/i.exec(to ?? "");
      const end = duration ? start + Number(duration[1]) * UNIT[duration[2]] : until ? ends.get(until[1])?.start : parse(to ?? "");
      if (end === undefined || end < start)
        return null;
      if (id)
        ends.set(id, { start, end });
      previous = end;
      rows.push({ name: fit(line.slice(0, colon).trim(), 22), start, end, milestone });
    }
  }
  const tasks = rows.flatMap((r) => ("name" in r) ? [r] : []);
  if (!tasks.length)
    return null;
  const min = Math.min(...tasks.map((t) => t.start));
  const max = Math.max(...tasks.map((t) => t.end));
  const span = max - min || DAY;
  const sameYear = new Date(min).getUTCFullYear() === new Date(max).getUTCFullYear();
  const labelWidth = Math.max(...rows.map((r) => ("name" in r) ? width(r.name) + 2 : width(r.section)));
  const chart = clamp(columns - 6 - labelWidth, 10, 60);
  const col = (t) => Math.round((t - min) / span * chart);
  const tickText = stamp(min, span, sameYear).length;
  const room = Math.max(1, Math.floor(chart / (tickText + 3)));
  const step = STEPS.find((ms) => span / ms <= room) ?? span;
  const ticks = Array.from({ length: Math.floor(span / step) + 1 }, (_, i) => min + i * step);
  const axis = [...(ascii ? "-" : "─").repeat(chart + 1)];
  const labels = [..." ".repeat(chart + 1)];
  let free = 0;
  for (const t of ticks) {
    const at = col(t);
    axis[at] = ascii ? "|" : "▏";
    const text = stamp(t, span, sameYear);
    const from = Math.min(at, chart + 1 - text.length);
    if (from < free)
      continue;
    labels.splice(from, text.length, ...text);
    free = from + text.length + 1;
  }
  const lead = " ".repeat(labelWidth + 2);
  const lines = rows.map((r) => {
    if (!("name" in r))
      return r.section;
    const a = Math.min(col(r.start), chart - 1);
    const cells = r.milestone ? ascii ? "*" : "◆" : ascii ? "#".repeat(Math.max(1, col(r.end) - a)) : null;
    return `${pad(`  ${r.name}`, labelWidth)}  ${cells === null ? fineBar((r.start - min) / span * chart, (r.end - min) / span * chart, a) : " ".repeat(a) + cells}`;
  });
  return [...title ? [title.trim()] : [], lead + labels.join("").trimEnd(), lead + axis.join(""), ...lines].join(`
`);
};

// src/core/latex.ts
var LATEX_FONT_PX = 80;
var LATEX_DPR = 1;
var PX_PER_ROW = LATEX_FONT_PX * LATEX_DPR;
var MAX_IMAGE_BYTES = 2 * 1024 * 1024;
var ANSI16 = ["000000", "cd0000", "00cd00", "cdcd00", "0000ee", "cd00cd", "00cdcd", "e5e5e5", "7f7f7f", "ff0000", "00ff00", "ffff00", "5c5cff", "ff00ff", "00ffff", "ffffff"];
var ANSI_NAMES = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"];
var hex = (...rgb) => `#${rgb.map((n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, "0")).join("")}`;
var ansi256 = (n) => {
  if (n < 16)
    return `#${ANSI16[n]}`;
  const level = (v) => v ? 55 + v * 40 : 0;
  if (n < 232)
    return hex(level(Math.floor((n - 16) / 36)), level(Math.floor((n - 16) / 6) % 6), level((n - 16) % 6));
  const gray = 8 + (n - 232) * 10;
  return hex(gray, gray, gray);
};
var ratexColor = (color) => {
  const c = color.trim();
  const rgb = /^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/i.exec(c);
  if (rgb)
    return hex(...rgb.slice(1).map(Number));
  const ansi = /^ansi256\((\d+)\)$/i.exec(c);
  if (ansi)
    return ansi256(Number(ansi[1]));
  const name = /^(black|red|green|yellow|blue|magenta|cyan|white|gray|grey)(bright)?$/i.exec(c);
  if (!name?.[2])
    return c;
  const base = name[1].toLowerCase();
  return `#${ANSI16[base === "gray" || base === "grey" ? 8 : ANSI_NAMES.indexOf(base) + 8]}`;
};
var CACHE_BYTES = 32 * 1024 * 1024;
var mathOf = (block) => {
  if (block.kind !== "code" || block.lang.toLowerCase() !== "math" || block.isOpen)
    return null;
  const tex = block.lines.map((line) => line.replace(/(^|[^\\])%.*$/, "$1")).join(" ").replace(/\s+/g, " ").trim();
  return tex === "" || tex.startsWith("#") ? null : tex;
};

// src/core/clipboard.ts
var rgbOf = (color, fallback) => {
  const hex = color === undefined ? "" : longHex(ratexColor(color));
  return /^#[0-9a-f]{6}$/i.test(hex) ? [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) : fallback;
};
var QUARTERS = [[0, 0, 0.5, 0.5], [0.5, 0, 1, 0.5], [0, 0.5, 0.5, 1], [0.5, 0.5, 1, 1]];
var blockFill = (glyph) => {
  const quadrant = QUADRANTS.indexOf(glyph);
  if (quadrant > 0)
    return QUARTERS.filter((_, i) => quadrant >> i & 1);
  const octant = OCTANTS.indexOf(glyph);
  if (octant > 0)
    return [...Array(8).keys()].filter((k) => octant >> k & 1).map((k) => [k % 2 / 2, Math.floor(k / 2) / 4, (k % 2 + 1) / 2, (Math.floor(k / 2) + 1) / 4]);
  const code = glyph.codePointAt(0) ?? 0;
  if (code > 9600 && code < 9608)
    return [[0, (9608 - code) / 8, 1, 1]];
  if (code > 9608 && code < 9616)
    return [[0, 0, (9616 - code) / 8, 1]];
  return glyph === "▔" ? [[0, 0, 1, 0.125]] : glyph === "▕" ? [[0.875, 0, 1, 1]] : undefined;
};
var imageLines = (text, tint = () => {
  return;
}) => text.split(`
`).map((line, row) => {
  const { cells: shown, from } = holdVisual(cells(line));
  return shown.flatMap((g, at) => {
    const fill = blockFill(g);
    return g.trim() ? [{ at, text: g, ...tint(row, from[at] ?? at, g), ...fill ? { fill } : {} }] : [];
  });
});
var luma = ([r, g, b]) => (0.299 * r + 0.587 * g + 0.114 * b) / 255;
var readable = (foreground, background) => Math.abs(luma(foreground) - luma(background)) >= 0.4 ? foreground : luma(background) > 0.5 ? [0, 0, 0] : [255, 255, 255];
var dimmed = (foreground, background) => foreground.map((v, i) => Math.round((v + background[i]) / 2));
var inkOf = (look, background, foreground, art) => {
  const rgb = rgbOf(look.color, []);
  if (rgb.length)
    return art ? rgb : readable(rgb, background);
  return look.dim ? dimmed(foreground, background) : [];
};
var faceOf = (ink, background, foreground, art) => {
  const look = typeof ink === "object" ? ink : { color: ink };
  const rgb = inkOf(look, background, foreground, art);
  const face = { ...rgb.length ? { color: rgb } : {}, ...look.bold ? { bold: true } : {}, ...look.italic ? { italic: true } : {} };
  return Object.keys(face).length ? face : undefined;
};
var artColors = (style) => ({ foreground: style.theme.diagramText ?? style.theme.codeText, background: style.theme.pngBackground, themeBackground: style.background });
var artPicture = (text, colors, hues) => {
  const background = rgbOf(colors.background, rgbOf(colors.themeBackground, [255, 255, 255]));
  const foreground = readable(rgbOf(colors.foreground, [0, 0, 0]), background);
  const lines = imageLines(text, (row, cell, glyph) => faceOf(hues?.[row]?.[cell], background, foreground, /^[─-╿·]$/.test(glyph)));
  return { lines, columns: Math.max(0, ...text.split(`
`).map(width)), foreground, background };
};

// src/core/html.ts
var tsvCell = (cell) => {
  const text = displayText(cell);
  return /[\t\r\n"]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};
var tableText = (table) => [table.header, ...table.rows].map((row) => row.map(tsvCell).join("\t")).join(`
`);
var ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
var escapeHtml = (text) => text.replace(/[&<>"']/g, (c) => ENTITIES[c]);
var inlineHtml = (nodes) => nodes.map((node) => {
  switch (node.kind) {
    case "strong":
      return `<strong>${inlineHtml(node.children)}</strong>`;
    case "emphasis":
      return `<em>${inlineHtml(node.children)}</em>`;
    case "strike":
      return `<del>${inlineHtml(node.children)}</del>`;
    case "code":
      return `<code style="white-space: pre-wrap">${escapeHtml(node.text)}</code>`;
    case "math":
      return `<em>${escapeHtml(node.text)}</em>`;
    case "link":
      return isWebLink(node.href) ? `<a href="${escapeHtml(node.href)}">${escapeHtml(node.text)}</a>` : escapeHtml(node.text);
    default:
      return escapeHtml(node.text).replace(/\n/g, "<br>");
  }
}).join("");
var tableHtml = (table, rtl = false) => {
  const row = (cells, tag) => `    <tr>${cells.map((cell, i) => `<${tag} style="text-align: ${table.align[i]}">${inlineHtml(cell)}</${tag}>`).join("")}</tr>`;
  return [
    rtl ? '<table dir="rtl">' : "<table>",
    "  <thead>",
    row(table.header, "th"),
    "  </thead>",
    "  <tbody>",
    ...table.rows.map((cells) => row(cells, "td")),
    "  </tbody>",
    "</table>"
  ].join(`
`);
};

// src/core/status.tsx
var BUCKETS = ["pass", "fail", "warn", "wait"];
var WORDS = {
  pass: ["✓", "✔", "passed", "pass", "succeeded", "succeeds", "succeed", "success", "ok", "okay", "done", "healthy", "completed", "complete", "online", "active", "ready"],
  fail: ["✗", "✘", "failed", "fail", "failure", "errored", "error", "broken", "down", "offline", "inactive", "dead", "critical", "rejected", "denied"],
  warn: ["⚠", "▲", "warning", "warn", "degraded", "stale", "flaky", "timeout", "retrying", "retried"],
  wait: ["●", "○", "pending", "running", "queued", "waiting", "in-progress", "scheduled", "paused", "skipped", "skip"]
};
var GLYPH = { pass: "✓", fail: "✗", warn: "⚠", wait: "●" };
var TOKEN = { pass: "codeString", fail: "diffRemoved", warn: "tableHeader", wait: "codeComment" };
var BYWORD = {};
for (const bucket of BUCKETS)
  for (const word of WORDS[bucket])
    BYWORD[word] = bucket;
var BYGLYPH = { "✓": "pass", "✗": "fail", "⚠": "warn", "●": "wait" };
var bucketOf = (cell) => BYWORD[inlineText(cell).trim().toLowerCase()];
var countsOf = (buckets) => {
  const counts = {};
  for (const bucket of buckets)
    if (bucket)
      counts[bucket] = (counts[bucket] ?? 0) + 1;
  return counts;
};
var columnOf = (block) => {
  let chosen;
  let best = 1;
  for (let c = 0;c < block.header.length; c++) {
    let count = 0;
    const buckets = block.rows.map((row) => {
      const bucket = bucketOf(row[c]);
      if (bucket)
        count++;
      return bucket;
    });
    if (count >= 2 && count * 2 > block.rows.length && (!chosen || count > best)) {
      chosen = { column: c, buckets, counts: countsOf(buckets) };
      best = count;
    }
  }
  return chosen;
};
var statusOf = (block, option, stacked) => {
  if (option === "off" || stacked || block.rows.length < 2)
    return;
  return columnOf(block);
};
var statusRows = (block, status, option) => {
  if (!status)
    return { rows: block.rows, buckets: [] };
  if (option !== "group")
    return { rows: block.rows, buckets: status.buckets };
  const grouped = [...BUCKETS, undefined].flatMap((bucket) => block.rows.map((cells, r) => ({ cells, bucket: status.buckets[r] })).filter((cell) => cell.bucket === bucket));
  return { rows: grouped.map((cell) => cell.cells), buckets: grouped.map((cell) => cell.bucket) };
};
var statusLook = (t, status, c, cell, plain = {}) => {
  if (!status || c !== status.column)
    return plain;
  const text = inlineText(cell).trim().toLowerCase();
  const bucket = BYWORD[text] ?? BYGLYPH[inlineText(cell).trim()[0] ?? ""];
  return bucket ? { color: t[TOKEN[bucket]] } : plain;
};
var statusHeavy = (option, buckets, i) => option === "group" && buckets[i] !== buckets[i + 1];
var statusEdge = (option, buckets, i, plain, heavy) => statusHeavy(option, buckets, i) ? heavy : plain;
var statusFooter = ({ Text }, t, status, option, key) => {
  if (!status || option === "off" || option === "color")
    return;
  const row = BUCKETS.filter((b) => (status.counts[b] ?? 0) > 0).flatMap((b, i) => [
    ...i > 0 ? [/* @__PURE__ */ h(Text, {
      key: `${key}.s${i}`,
      dimColor: true
    }, " · ")] : [],
    /* @__PURE__ */ h(Text, {
      key: `${key}.${b}`,
      color: t[TOKEN[b]]
    }, `${GLYPH[b]} ${status.counts[b]}`)
  ]);
  return row.length ? /* @__PURE__ */ h(Text, {
    key
  }, row) : undefined;
};

// src/core/bench-table.tsx
var DELTA = /^([+\u2212-]|\u00b1)?\s*(\d+(?:\.\d+)?)\s*(%|x|\u00d7)$/i;
var SIZE = /^[^0-9\u00b1+-]*([-+]?\d+(?:\.\d+)?)\s*(?:\u00b5s|us|ms|s|m|h|%|x|\u00d7|kb|mb|gb|\/s|k|t)?$/i;
var BETTER = /((?:req|ops)\s*\/\s*s|qps|fps|(?:kb|mb|gb)\/s|throughput|score)/i;
var numberCell = (cell) => {
  const m = SIZE.exec(inlineText(cell).trim());
  return m ? Number(m[1]) : undefined;
};
var deltaOf = (cell) => {
  const sign = DELTA.exec(inlineText(cell).trim())?.[1];
  if (!sign || sign === "±")
    return;
  return sign !== "−" && sign !== "-";
};
var numberize = (block, read) => {
  let chosen;
  let best = 1;
  for (let c = 0;c < block.header.length; c++) {
    let count = 0;
    const values = block.rows.map((row) => {
      const value = read(row[c]);
      if (value !== undefined)
        count++;
      return value;
    });
    if (count >= 2 && count * 2 > block.rows.length && (!chosen || count > best)) {
      chosen = { column: c, values };
      best = count;
    }
  }
  return chosen;
};
var deltasOf = (block) => {
  let chosen;
  let best = 1;
  for (let c = 0;c < block.header.length; c++) {
    let count = 0;
    const deltas = block.rows.map((row) => {
      const delta = deltaOf(row[c]);
      if (delta !== undefined)
        count++;
      return delta;
    });
    if (count >= 2 && count * 2 > block.rows.length && (!chosen || count > best)) {
      chosen = { column: c, deltas };
      best = count;
    }
  }
  return chosen;
};
var benchOf = (block, option) => {
  if (option === "off" || block.rows.length < 2)
    return;
  const delta = deltasOf(block);
  if (!delta)
    return;
  return { column: delta.column, higher: block.header.some((h2) => BETTER.test(inlineText(h2))), series: numberize(block, numberCell) };
};
var benchLook = (t, bench, c, cell, plain = {}) => {
  if (!bench || c !== bench.column)
    return plain;
  const delta = deltaOf(cell);
  if (delta === undefined)
    return plain;
  return { color: delta === bench.higher ? t.diffAdded : t.diffRemoved };
};
var BLOCKS = ["▁", "▂", "▃", "▄", "▅", "▆", "▇", "█"];
var benchSpark = ({ Text }, t, block, bench, option, key) => {
  if (option !== "trend" || !bench || !bench.series)
    return;
  const values = bench.series.values;
  if (values.length !== block.rows.length || values.some((v) => v === undefined))
    return;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const row = values.map((v, i) => {
    const here = v;
    const glyph = BLOCKS[Math.round((here - min) / span * 7)];
    const prev = values[i - 1];
    if (prev === undefined || prev === here)
      return /* @__PURE__ */ h(Text, {
        key: `${key}.${i}`
      }, glyph);
    return /* @__PURE__ */ h(Text, {
      key: `${key}.${i}`,
      color: bench.higher === here > prev ? t.diffAdded : t.diffRemoved
    }, glyph);
  });
  return /* @__PURE__ */ h(Text, {
    key
  }, row);
};

// src/core/schema-table.tsx
var LABEL = /^(?:columns?|fields?)$/i;
var TYPE = /^(?:data type|types?)$/i;
var KEY = /^(?:keys?|constraints?|indexes?|indices?)$/i;
var FAMILIES = {};
for (const word of ["char", "character", "varchar", "text", "string", "uuid", "json", "jsonb", "blob", "bytea", "clob", "enum", "xml"])
  FAMILIES[word] = "text";
for (const word of ["int", "integer", "smallint", "bigint", "tinyint", "mediumint", "decimal", "numeric", "float", "double", "real", "serial", "bigserial", "smallserial", "money", "bit", "year"])
  FAMILIES[word] = "number";
for (const word of ["bool", "boolean"])
  FAMILIES[word] = "bool";
for (const word of ["date", "time", "datetime", "timestamp", "timestamptz", "timetz", "interval"])
  FAMILIES[word] = "time";
var FAMILY_TOKEN = { text: "codeString", number: "number", bool: "emphasis", time: "link" };
var KEY_TOKEN = { primary: "accent", foreign: "link", limited: "codeComment" };
var PRIMARY = /(?:^|\W)(?:pk|primary key)(?:\W|$)/i;
var FOREIGN = /(?:^|\W)(?:fk|foreign key|references)(?:\W|$)/i;
var LIMITED = /(?:^|\W)(?:unique|uq|idx|index)(?:\W|$)/i;
var familyOf = (cell) => {
  const word = inlineText(cell).trim().toLowerCase().match(/^[a-z]+/)?.[0];
  return word ? FAMILIES[word] : undefined;
};
var keyOf = (cell) => {
  const text = inlineText(cell).trim();
  if (PRIMARY.test(text))
    return "primary";
  if (FOREIGN.test(text))
    return "foreign";
  if (LIMITED.test(text))
    return "limited";
  return;
};
var columnOf2 = (block, names) => block.header.findIndex((h2) => names.test(inlineText(h2).trim()));
var keysOf = (block, keyed) => {
  if (keyed >= 0)
    return keyed;
  return block.header.findIndex((_, c) => block.rows.filter((row) => keyOf(row[c])).length * 2 > block.rows.length);
};
var schemaOf = (block, option) => {
  if (option === "off" || block.rows.length < 2)
    return;
  const types = columnOf2(block, TYPE);
  if (types < 0 || !block.header.some((h2) => LABEL.test(inlineText(h2).trim())))
    return;
  return { types: option === "keys" ? -1 : types, keys: option === "types" ? -1 : keysOf(block, columnOf2(block, KEY)) };
};
var schemaLook = (t, schema, c, cell, plain = {}) => {
  if (!schema)
    return plain;
  if (c === schema.types) {
    const family = familyOf(cell);
    if (family)
      return { color: t[FAMILY_TOKEN[family]] };
  }
  if (c === schema.keys) {
    const key = keyOf(cell);
    if (key)
      return { color: t[KEY_TOKEN[key]] };
  }
  return plain;
};

// src/core/compare-table.tsx
var SCORE = /^(?:scores?|ratings?|points?|stars?)$/i;
var RANK = /^(?:ranks?|places?|positions?)$/i;
var TOP = /^(?:1|1st|first|winners?|best)$/i;
var MEDAL = /^(?:2|3|2nd|3rd|seconds?|thirds?)$/i;
var number = (cell) => {
  const read = /-?\d+(?:\.\d+)?/.exec(inlineText(cell));
  return read ? parseFloat(read[0]) : NaN;
};
var columnOf3 = (block, names) => block.header.findIndex((h2) => names.test(inlineText(h2).trim()));
var compareOf = (block, option) => {
  if (option === "off" || block.rows.length < 2)
    return;
  const score = columnOf3(block, SCORE);
  const rank = columnOf3(block, RANK);
  if (score < 0 || rank < 0)
    return;
  const scores = block.rows.map((row) => number(row[score]));
  const best = Math.max(...scores);
  return {
    rank: option === "pick" ? -1 : rank,
    score: option === "rank" ? -1 : score,
    marks: scores.map((s) => s === best)
  };
};
var compareLook = (t, compare, at, c, cell, plain = {}) => {
  if (!compare)
    return plain;
  if (c === compare.rank) {
    const text = inlineText(cell).trim().toLowerCase();
    if (TOP.test(text))
      return { color: t.accent };
    if (MEDAL.test(text))
      return { color: t.link };
  }
  if (c === compare.score && at !== undefined && compare.marks[at])
    return { color: t.diffAdded, bold: true };
  return plain;
};

// src/core/api-table.tsx
var METHOD = /^(?:methods?|verbs?|https?)$/i;
var AUTH = /^(?:auth|authentication|authorization|permissions?|security|access)$/i;
var VERB_TOKEN = { read: "link", write: "codeString", del: "diffRemoved", misc: "codeComment" };
var VERBS = {};
for (const word of ["get", "head"])
  VERBS[word] = "read";
for (const word of ["post", "put", "patch"])
  VERBS[word] = "write";
for (const word of ["delete"])
  VERBS[word] = "del";
for (const word of ["options", "trace", "connect"])
  VERBS[word] = "misc";
var SCHEME = /(?:^|\W)(?:bearer|oauth2?|api[ -]?key|jwt|token|basic|session)(?:\W|$)/i;
var verbOf = (cell) => {
  const word = inlineText(cell).trim().toLowerCase().match(/^[a-z]+/)?.[0];
  return word ? VERBS[word] : undefined;
};
var verbColumn = (block) => {
  const named = block.header.findIndex((h2) => METHOD.test(inlineText(h2).trim()));
  if (named >= 0)
    return named;
  return block.header.findIndex((_, c) => block.rows.filter((row) => verbOf(row[c])).length * 2 > block.rows.length);
};
var authColumn = (block) => block.header.findIndex((h2) => AUTH.test(inlineText(h2).trim()));
var apiOf = (block, option) => {
  if (option === "off" || block.rows.length < 2)
    return;
  const verbs = verbColumn(block);
  if (verbs < 0)
    return;
  return { verbs: option === "auth" ? -1 : verbs, auth: option === "verbs" ? -1 : authColumn(block) };
};
var apiLook = (t, api, c, cell, plain = {}) => {
  if (!api)
    return plain;
  if (c === api.verbs) {
    const verb = verbOf(cell);
    if (verb)
      return { color: t[VERB_TOKEN[verb]] };
  }
  if (c === api.auth && SCHEME.test(inlineText(cell)))
    return { color: t.accent };
  return plain;
};

// src/core/kv-table.tsx
var OPTION = /^(?:options?|settings?|variables?|env)$/i;
var SOURCE = /^(?:sources?|origins?|from|where)$/i;
var VALUE = /^(?:values?|currents?)$/i;
var DEFAULT = /^(?:defaults?|fallbacks?)$/i;
var ENV = /(?:^|\W)(?:env|environment)(?:\W|$)/i;
var CONFIG = /(?:^|\W)(?:config|settings?|flag|cli)(?:\W|$)/i;
var UNSET = /(?:^|\W)(?:default|unset|none)(?:\W|$)/i;
var SOURCE_TOKEN = { env: "link", config: "codeString", unset: "codeComment" };
var sourceOf = (cell) => {
  const text = inlineText(cell).trim();
  if (ENV.test(text))
    return "env";
  if (CONFIG.test(text))
    return "config";
  if (UNSET.test(text))
    return "unset";
  return;
};
var columnOf4 = (block, names) => block.header.findIndex((h2) => names.test(inlineText(h2).trim()));
var kvOf = (block, option) => {
  if (option === "off" || block.rows.length < 2)
    return;
  if (!block.header.some((h2) => OPTION.test(inlineText(h2).trim())))
    return;
  const sources = columnOf4(block, SOURCE);
  const value = columnOf4(block, VALUE);
  const defaults = columnOf4(block, DEFAULT);
  if (sources < 0 && (value < 0 || defaults < 0))
    return;
  return {
    sources: option === "overrides" ? -1 : sources,
    value: option === "sources" ? -1 : value,
    marks: option === "sources" || value < 0 || defaults < 0 ? [] : block.rows.map((row) => inlineText(row[value]).trim() !== inlineText(row[defaults]).trim())
  };
};
var kvLook = (t, kv, at, c, cell, plain = {}) => {
  if (!kv)
    return plain;
  if (c === kv.sources) {
    const source = sourceOf(cell);
    if (source)
      return { color: t[SOURCE_TOKEN[source]] };
  }
  if (c === kv.value && at !== undefined && kv.marks[at])
    return { color: t.accent };
  return plain;
};

// src/core/group-table.tsx
var text = (cell) => inlineText(cell).trim();
var LETTER2 = /\p{L}/u;
var startsOf = (labels) => labels.map((label, r) => r === 0 || label !== labels[r - 1]);
var sizesOf = (labels) => {
  const sizes = labels.map(() => 0);
  let start = 0;
  labels.forEach((label, r) => {
    if (r === 0 || label === labels[r - 1])
      return;
    for (let i = start;i < r; i++)
      sizes[i] = r - start;
    start = r;
  });
  for (let i = start;i < labels.length; i++)
    sizes[i] = labels.length - start;
  return sizes;
};
var runOf = (block, c) => {
  const labels = block.rows.map((row) => text(row[c]));
  if (labels.some((label) => label === "" || !LETTER2.test(label)))
    return;
  const starts = startsOf(labels);
  const sizes = sizesOf(labels);
  const runs = starts.filter(Boolean).length;
  if (runs < 2 || runs === labels.length)
    return;
  if (starts.filter((start, r) => start && sizes[r] >= 2).length < 2)
    return;
  return { column: c, starts, sizes };
};
var groupOf = (block, option, statusGrouped) => {
  if (option === "off" || statusGrouped || block.rows.length < 4)
    return;
  for (let c = 0;c < block.header.length; c++) {
    const group = runOf(block, c);
    if (group)
      return group;
  }
  return;
};
var groupRows = (block, group, option) => {
  if (!group)
    return block.rows;
  return block.rows.map((cells, r) => {
    const label = group.starts[r] ? text(cells[group.column]) : "";
    const shown = group.starts[r] && option !== "merge" ? `${label} (${group.sizes[r]})` : label;
    return cells.map((cell, c) => c === group.column ? [{ kind: "text", text: shown }] : cell);
  });
};
var groupLook = (t, group, at, c, plain = {}) => group !== undefined && at !== undefined && c === group.column && group.starts[at] ? { color: t.accent } : plain;
var groupEdge = (option, group, i, plain, heavy) => option === "full" && group !== undefined && group.starts[i] === true ? heavy : plain;
var groupHeavy = (option, group, i) => option === "full" && group !== undefined && group.starts[i + 1] === true;

// src/core/test-report.tsx
var UNIT2 = { "µs": 0.001, us: 0.001, ms: 1, s: 1000, m: 60000, h: 3600000 };
var RUN2 = /(\d+(?:\.\d+)?)\s*(µs|us|ms|s|m|h)(?![a-z])/g;
var BARE = /^\d+(?:\.\d+)?$/;
var millisOf = (cell, bareMs) => {
  const text = cell.trim().toLowerCase();
  RUN2.lastIndex = 0;
  let total = 0;
  let runs = 0;
  for (let word = RUN2.exec(text);word; word = RUN2.exec(text)) {
    total += Number(word[1]) * UNIT2[word[2]];
    runs++;
  }
  if (runs === 0 && bareMs && BARE.test(text))
    return Number(text);
  if (runs === 0 || text.replace(RUN2, "").trim() !== "")
    return;
  return total;
};
var share = (value) => value % 1 === 0 ? value.toFixed(0) : value.toFixed(1);
var fmt = (ms) => {
  if (ms < 1)
    return `${Math.round(ms * 1000)}µs`;
  if (ms < 1000)
    return `${Math.round(ms)}ms`;
  if (ms < 60000) {
    const s = Math.round(ms / 100) / 10;
    return `${share(s)}s`;
  }
  const h2 = Math.floor(ms / 3600000);
  const m = Math.floor(ms % 3600000 / 60000);
  const s = Math.round(ms % 60000 / 1000);
  const pad = (n) => String(n).padStart(2, "0");
  return h2 > 0 ? `${h2}h ${pad(m)}m ${pad(s)}s` : `${m}m ${pad(s)}s`;
};
var timedColumnOf = (block) => {
  let chosen;
  let best = 1;
  for (let c = 0;c < block.header.length; c++) {
    const bareMs = inlineText(block.header[c]).toLowerCase().includes("ms");
    let count = 0;
    let total = 0;
    for (const row of block.rows) {
      const ms = millisOf(inlineText(row[c]), bareMs);
      if (ms !== undefined) {
        count++;
        total += ms;
      }
    }
    if (count >= 2 && count * 2 > block.rows.length && (!chosen || count > best)) {
      chosen = { column: c, total };
      best = count;
    }
  }
  return chosen;
};
var shareOf = (status, rows) => share(Math.round((status.counts.pass ?? 0) / rows * 1000) / 10);
var KINDS = ["fail", "warn", "wait"];
var testReport = ({ Text }, t, block, option, key) => {
  if (option === "off")
    return;
  const status = statusOf(block, "color", false);
  if (!status)
    return;
  const time = timedColumnOf(block);
  if (!time)
    return;
  const rows = block.rows.length;
  const row = [
    /* @__PURE__ */ h(Text, {
      key: `${key}.pass`,
      color: t[TOKEN.pass]
    }, `${GLYPH.pass} ${status.counts.pass ?? 0}`),
    /* @__PURE__ */ h(Text, {
      key: `${key}.share`
    }, ` of ${rows} (${shareOf(status, rows)}%)`),
    ...KINDS.flatMap((bucket) => (status.counts[bucket] ?? 0) > 0 ? [
      /* @__PURE__ */ h(Text, {
        key: `${key}.${bucket}.s`,
        dimColor: true
      }, " · "),
      /* @__PURE__ */ h(Text, {
        key: `${key}.${bucket}`,
        color: t[TOKEN[bucket]]
      }, `${GLYPH[bucket]} ${status.counts[bucket]}`)
    ] : []),
    /* @__PURE__ */ h(Text, {
      key: `${key}.time.s`,
      dimColor: true
    }, " · "),
    /* @__PURE__ */ h(Text, {
      key: `${key}.time`,
      dimColor: true
    }, `${fmt(time.total)} total`)
  ];
  return /* @__PURE__ */ h(Text, {
    key
  }, row);
};

// src/core/vendor/prism.js
var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var require_prism_core = __commonJS({
  "node_modules/prismjs/components/prism-core.js"(exports, module) {
    var _self = typeof window < "u" ? window : typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope ? self : {};
    var Prism3 = function(_self2) {
      var lang = /(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i, uniqueId = 0, ids = /* @__PURE__ */ new WeakMap, plainTextGrammar = {}, _ = { manual: _self2.Prism && _self2.Prism.manual, disableWorkerMessageHandler: _self2.Prism && _self2.Prism.disableWorkerMessageHandler, util: { encode: function encode(tokens) {
        return tokens instanceof Token ? new Token(tokens.type, encode(tokens.content), tokens.alias) : Array.isArray(tokens) ? tokens.map(encode) : tokens.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\u00a0/g, " ");
      }, type: function(o) {
        return Object.prototype.toString.call(o).slice(8, -1);
      }, objId: function(obj) {
        return ids.has(obj) || ids.set(obj, ++uniqueId), ids.get(obj);
      }, clone: function deepClone(o, visited) {
        visited = visited || {};
        var clone, id;
        switch (_.util.type(o)) {
          case "Object":
            if (id = _.util.objId(o), visited[id])
              return visited[id];
            clone = {}, visited[id] = clone;
            for (var key in o)
              o.hasOwnProperty(key) && (clone[key] = deepClone(o[key], visited));
            return clone;
          case "Array":
            return id = _.util.objId(o), visited[id] ? visited[id] : (clone = [], visited[id] = clone, o.forEach(function(v, i) {
              clone[i] = deepClone(v, visited);
            }), clone);
          default:
            return o;
        }
      }, getLanguage: function(element) {
        for (;element; ) {
          var m = lang.exec(element.className);
          if (m)
            return m[1].toLowerCase();
          element = element.parentElement;
        }
        return "none";
      }, setLanguage: function(element, language) {
        element.className = element.className.replace(RegExp(lang, "gi"), ""), element.classList.add("language-" + language);
      }, currentScript: function() {
        if (typeof document > "u")
          return null;
        if (document.currentScript && document.currentScript.tagName === "SCRIPT")
          return document.currentScript;
        try {
          throw new Error;
        } catch (err) {
          var src = (/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(err.stack) || [])[1];
          if (src) {
            var scripts = document.getElementsByTagName("script");
            for (var i in scripts)
              if (scripts[i].src == src)
                return scripts[i];
          }
          return null;
        }
      }, isActive: function(element, className, defaultActivation) {
        for (var no = "no-" + className;element; ) {
          var classList = element.classList;
          if (classList.contains(className))
            return true;
          if (classList.contains(no))
            return false;
          element = element.parentElement;
        }
        return !!defaultActivation;
      } }, languages: { plain: plainTextGrammar, plaintext: plainTextGrammar, text: plainTextGrammar, txt: plainTextGrammar, extend: function(id, redef) {
        var lang2 = _.util.clone(_.languages[id]);
        for (var key in redef)
          lang2[key] = redef[key];
        return lang2;
      }, insertBefore: function(inside, before, insert, root) {
        root = root || _.languages;
        var grammar = root[inside], ret = {};
        for (var token in grammar)
          if (grammar.hasOwnProperty(token)) {
            if (token == before)
              for (var newToken in insert)
                insert.hasOwnProperty(newToken) && (ret[newToken] = insert[newToken]);
            insert.hasOwnProperty(token) || (ret[token] = grammar[token]);
          }
        var old = root[inside];
        return root[inside] = ret, _.languages.DFS(_.languages, function(key, value) {
          value === old && key != inside && (this[key] = ret);
        }), ret;
      }, DFS: function DFS(o, callback, type, visited) {
        visited = visited || {};
        var objId = _.util.objId;
        for (var i in o)
          if (o.hasOwnProperty(i)) {
            callback.call(o, i, o[i], type || i);
            var property = o[i], propertyType = _.util.type(property);
            propertyType === "Object" && !visited[objId(property)] ? (visited[objId(property)] = true, DFS(property, callback, null, visited)) : propertyType === "Array" && !visited[objId(property)] && (visited[objId(property)] = true, DFS(property, callback, i, visited));
          }
      } }, plugins: {}, highlightAll: function(async, callback) {
        _.highlightAllUnder(document, async, callback);
      }, highlightAllUnder: function(container, async, callback) {
        var env = { callback, container, selector: 'code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code' };
        _.hooks.run("before-highlightall", env), env.elements = Array.prototype.slice.apply(env.container.querySelectorAll(env.selector)), _.hooks.run("before-all-elements-highlight", env);
        for (var i = 0, element;element = env.elements[i++]; )
          _.highlightElement(element, async === true, env.callback);
      }, highlightElement: function(element, async, callback) {
        var language = _.util.getLanguage(element), grammar = _.languages[language];
        _.util.setLanguage(element, language);
        var parent = element.parentElement;
        parent && parent.nodeName.toLowerCase() === "pre" && _.util.setLanguage(parent, language);
        var code = element.textContent, env = { element, language, grammar, code };
        function insertHighlightedCode(highlightedCode) {
          env.highlightedCode = highlightedCode, _.hooks.run("before-insert", env), env.element.innerHTML = env.highlightedCode, _.hooks.run("after-highlight", env), _.hooks.run("complete", env), callback && callback.call(env.element);
        }
        if (_.hooks.run("before-sanity-check", env), parent = env.element.parentElement, parent && parent.nodeName.toLowerCase() === "pre" && !parent.hasAttribute("tabindex") && parent.setAttribute("tabindex", "0"), !env.code) {
          _.hooks.run("complete", env), callback && callback.call(env.element);
          return;
        }
        if (_.hooks.run("before-highlight", env), !env.grammar) {
          insertHighlightedCode(_.util.encode(env.code));
          return;
        }
        if (async && _self2.Worker) {
          var worker = new Worker(_.filename);
          worker.onmessage = function(evt) {
            insertHighlightedCode(evt.data);
          }, worker.postMessage(JSON.stringify({ language: env.language, code: env.code, immediateClose: true }));
        } else
          insertHighlightedCode(_.highlight(env.code, env.grammar, env.language));
      }, highlight: function(text, grammar, language) {
        var env = { code: text, grammar, language };
        if (_.hooks.run("before-tokenize", env), !env.grammar)
          throw new Error('The language "' + env.language + '" has no grammar.');
        return env.tokens = _.tokenize(env.code, env.grammar), _.hooks.run("after-tokenize", env), Token.stringify(_.util.encode(env.tokens), env.language);
      }, tokenize: function(text, grammar) {
        var rest = grammar.rest;
        if (rest) {
          for (var token in rest)
            grammar[token] = rest[token];
          delete grammar.rest;
        }
        var tokenList = new LinkedList;
        return addAfter(tokenList, tokenList.head, text), matchGrammar(text, tokenList, grammar, tokenList.head, 0), toArray(tokenList);
      }, hooks: { all: {}, add: function(name, callback) {
        var hooks = _.hooks.all;
        hooks[name] = hooks[name] || [], hooks[name].push(callback);
      }, run: function(name, env) {
        var callbacks = _.hooks.all[name];
        if (!(!callbacks || !callbacks.length))
          for (var i = 0, callback;callback = callbacks[i++]; )
            callback(env);
      } }, Token };
      _self2.Prism = _;
      function Token(type, content, alias, matchedStr) {
        this.type = type, this.content = content, this.alias = alias, this.length = (matchedStr || "").length | 0;
      }
      Token.stringify = function stringify(o, language) {
        if (typeof o == "string")
          return o;
        if (Array.isArray(o)) {
          var s = "";
          return o.forEach(function(e) {
            s += stringify(e, language);
          }), s;
        }
        var env = { type: o.type, content: stringify(o.content, language), tag: "span", classes: ["token", o.type], attributes: {}, language }, aliases = o.alias;
        aliases && (Array.isArray(aliases) ? Array.prototype.push.apply(env.classes, aliases) : env.classes.push(aliases)), _.hooks.run("wrap", env);
        var attributes = "";
        for (var name in env.attributes)
          attributes += " " + name + '="' + (env.attributes[name] || "").replace(/"/g, "&quot;") + '"';
        return "<" + env.tag + ' class="' + env.classes.join(" ") + '"' + attributes + ">" + env.content + "</" + env.tag + ">";
      };
      function matchPattern(pattern, pos, text, lookbehind) {
        pattern.lastIndex = pos;
        var match = pattern.exec(text);
        if (match && lookbehind && match[1]) {
          var lookbehindLength = match[1].length;
          match.index += lookbehindLength, match[0] = match[0].slice(lookbehindLength);
        }
        return match;
      }
      function matchGrammar(text, tokenList, grammar, startNode, startPos, rematch) {
        for (var token in grammar)
          if (!(!grammar.hasOwnProperty(token) || !grammar[token])) {
            var patterns = grammar[token];
            patterns = Array.isArray(patterns) ? patterns : [patterns];
            for (var j = 0;j < patterns.length; ++j) {
              if (rematch && rematch.cause == token + "," + j)
                return;
              var patternObj = patterns[j], inside = patternObj.inside, lookbehind = !!patternObj.lookbehind, greedy = !!patternObj.greedy, alias = patternObj.alias;
              if (greedy && !patternObj.pattern.global) {
                var flags = patternObj.pattern.toString().match(/[imsuy]*$/)[0];
                patternObj.pattern = RegExp(patternObj.pattern.source, flags + "g");
              }
              for (var pattern = patternObj.pattern || patternObj, currentNode = startNode.next, pos = startPos;currentNode !== tokenList.tail && !(rematch && pos >= rematch.reach); pos += currentNode.value.length, currentNode = currentNode.next) {
                var str = currentNode.value;
                if (tokenList.length > text.length)
                  return;
                if (!(str instanceof Token)) {
                  var removeCount = 1, match;
                  if (greedy) {
                    if (match = matchPattern(pattern, pos, text, lookbehind), !match || match.index >= text.length)
                      break;
                    var from = match.index, to = match.index + match[0].length, p = pos;
                    for (p += currentNode.value.length;from >= p; )
                      currentNode = currentNode.next, p += currentNode.value.length;
                    if (p -= currentNode.value.length, pos = p, currentNode.value instanceof Token)
                      continue;
                    for (var k = currentNode;k !== tokenList.tail && (p < to || typeof k.value == "string"); k = k.next)
                      removeCount++, p += k.value.length;
                    removeCount--, str = text.slice(pos, p), match.index -= pos;
                  } else if (match = matchPattern(pattern, 0, str, lookbehind), !match)
                    continue;
                  var from = match.index, matchStr = match[0], before = str.slice(0, from), after = str.slice(from + matchStr.length), reach = pos + str.length;
                  rematch && reach > rematch.reach && (rematch.reach = reach);
                  var removeFrom = currentNode.prev;
                  before && (removeFrom = addAfter(tokenList, removeFrom, before), pos += before.length), removeRange(tokenList, removeFrom, removeCount);
                  var wrapped = new Token(token, inside ? _.tokenize(matchStr, inside) : matchStr, alias, matchStr);
                  if (currentNode = addAfter(tokenList, removeFrom, wrapped), after && addAfter(tokenList, currentNode, after), removeCount > 1) {
                    var nestedRematch = { cause: token + "," + j, reach };
                    matchGrammar(text, tokenList, grammar, currentNode.prev, pos, nestedRematch), rematch && nestedRematch.reach > rematch.reach && (rematch.reach = nestedRematch.reach);
                  }
                }
              }
            }
          }
      }
      function LinkedList() {
        var head = { value: null, prev: null, next: null }, tail = { value: null, prev: head, next: null };
        head.next = tail, this.head = head, this.tail = tail, this.length = 0;
      }
      function addAfter(list, node, value) {
        var next = node.next, newNode = { value, prev: node, next };
        return node.next = newNode, next.prev = newNode, list.length++, newNode;
      }
      function removeRange(list, node, count) {
        for (var next = node.next, i = 0;i < count && next !== list.tail; i++)
          next = next.next;
        node.next = next, next.prev = node, list.length -= i;
      }
      function toArray(list) {
        for (var array = [], node = list.head.next;node !== list.tail; )
          array.push(node.value), node = node.next;
        return array;
      }
      if (!_self2.document)
        return _self2.addEventListener && (_.disableWorkerMessageHandler || _self2.addEventListener("message", function(evt) {
          var message = JSON.parse(evt.data), { language: lang2, code, immediateClose } = message;
          _self2.postMessage(_.highlight(code, _.languages[lang2], lang2)), immediateClose && _self2.close();
        }, false)), _;
      var script = _.util.currentScript();
      script && (_.filename = script.src, script.hasAttribute("data-manual") && (_.manual = true));
      function highlightAutomaticallyCallback() {
        _.manual || _.highlightAll();
      }
      if (!_.manual) {
        var readyState = document.readyState;
        readyState === "loading" || readyState === "interactive" && script && script.defer ? document.addEventListener("DOMContentLoaded", highlightAutomaticallyCallback) : window.requestAnimationFrame ? window.requestAnimationFrame(highlightAutomaticallyCallback) : window.setTimeout(highlightAutomaticallyCallback, 16);
      }
      return _;
    }(_self);
    typeof module < "u" && module.exports && (module.exports = Prism3);
  }
});
var require_prism_clike = __commonJS({
  "node_modules/prismjs/components/prism-clike.js"() {
    Prism.languages.clike = { comment: [{ pattern: /(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/, lookbehind: true, greedy: true }, { pattern: /(^|[^\\:])\/\/.*/, lookbehind: true, greedy: true }], string: { pattern: /(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/, greedy: true }, "class-name": { pattern: /(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i, lookbehind: true, inside: { punctuation: /[.\\]/ } }, keyword: /\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/, boolean: /\b(?:false|true)\b/, function: /\b\w+(?=\()/, number: /\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i, operator: /[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/, punctuation: /[{}[\];(),.:]/ };
  }
});
var require_prism_markup = __commonJS({
  "node_modules/prismjs/components/prism-markup.js"() {
    Prism.languages.markup = { comment: { pattern: /<!--(?:(?!<!--)[\s\S])*?-->/, greedy: true }, prolog: { pattern: /<\?[\s\S]+?\?>/, greedy: true }, doctype: { pattern: /<!DOCTYPE(?:[^>"'[\]]|"[^"]*"|'[^']*')+(?:\[(?:[^<"'\]]|"[^"]*"|'[^']*'|<(?!!--)|<!--(?:[^-]|-(?!->))*-->)*\]\s*)?>/i, greedy: true, inside: { "internal-subset": { pattern: /(^[^\[]*\[)[\s\S]+(?=\]>$)/, lookbehind: true, greedy: true, inside: null }, string: { pattern: /"[^"]*"|'[^']*'/, greedy: true }, punctuation: /^<!|>$|[[\]]/, "doctype-tag": /^DOCTYPE/i, name: /[^\s<>'"]+/ } }, cdata: { pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i, greedy: true }, tag: { pattern: /<\/?(?!\d)[^\s>\/=$<%]+(?:\s(?:\s*[^\s>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))|(?=[\s/>])))+)?\s*\/?>/, greedy: true, inside: { tag: { pattern: /^<\/?[^\s>\/]+/, inside: { punctuation: /^<\/?/, namespace: /^[^\s>\/:]+:/ } }, "special-attr": [], "attr-value": { pattern: /=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+)/, inside: { punctuation: [{ pattern: /^=/, alias: "attr-equals" }, { pattern: /^(\s*)["']|["']$/, lookbehind: true }] } }, punctuation: /\/?>/, "attr-name": { pattern: /[^\s>\/]+/, inside: { namespace: /^[^\s>\/:]+:/ } } } }, entity: [{ pattern: /&[\da-z]{1,8};/i, alias: "named-entity" }, /&#x?[\da-f]{1,8};/i] };
    Prism.languages.markup.tag.inside["attr-value"].inside.entity = Prism.languages.markup.entity;
    Prism.languages.markup.doctype.inside["internal-subset"].inside = Prism.languages.markup;
    Prism.hooks.add("wrap", function(env) {
      env.type === "entity" && (env.attributes.title = env.content.replace(/&amp;/, "&"));
    });
    Object.defineProperty(Prism.languages.markup.tag, "addInlined", { value: function(tagName, lang) {
      var includedCdataInside = {};
      includedCdataInside["language-" + lang] = { pattern: /(^<!\[CDATA\[)[\s\S]+?(?=\]\]>$)/i, lookbehind: true, inside: Prism.languages[lang] }, includedCdataInside.cdata = /^<!\[CDATA\[|\]\]>$/i;
      var inside = { "included-cdata": { pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i, inside: includedCdataInside } };
      inside["language-" + lang] = { pattern: /[\s\S]+/, inside: Prism.languages[lang] };
      var def = {};
      def[tagName] = { pattern: RegExp(/(<__[^>]*>)(?:<!\[CDATA\[(?:[^\]]|\](?!\]>))*\]\]>|(?!<!\[CDATA\[)[\s\S])*?(?=<\/__>)/.source.replace(/__/g, function() {
        return tagName;
      }), "i"), lookbehind: true, greedy: true, inside }, Prism.languages.insertBefore("markup", "cdata", def);
    } });
    Object.defineProperty(Prism.languages.markup.tag, "addAttribute", { value: function(attrName, lang) {
      Prism.languages.markup.tag.inside["special-attr"].push({ pattern: RegExp(/(^|["'\s])/.source + "(?:" + attrName + ")" + /\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))/.source, "i"), lookbehind: true, inside: { "attr-name": /^[^\s=]+/, "attr-value": { pattern: /=[\s\S]+/, inside: { value: { pattern: /(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/, lookbehind: true, alias: [lang, "language-" + lang], inside: Prism.languages[lang] }, punctuation: [{ pattern: /^=/, alias: "attr-equals" }, /"|'/] } } } });
    } });
    Prism.languages.html = Prism.languages.markup;
    Prism.languages.mathml = Prism.languages.markup;
    Prism.languages.svg = Prism.languages.markup;
    Prism.languages.xml = Prism.languages.extend("markup", {});
    Prism.languages.ssml = Prism.languages.xml;
    Prism.languages.atom = Prism.languages.xml;
    Prism.languages.rss = Prism.languages.xml;
  }
});
var require_prism_markup_templating = __commonJS({
  "node_modules/prismjs/components/prism-markup-templating.js"() {
    (function(Prism22) {
      function getPlaceholder(language, index) {
        return "___" + language.toUpperCase() + index + "___";
      }
      Object.defineProperties(Prism22.languages["markup-templating"] = {}, { buildPlaceholders: { value: function(env, language, placeholderPattern, replaceFilter) {
        if (env.language === language) {
          var tokenStack = env.tokenStack = [];
          env.code = env.code.replace(placeholderPattern, function(match) {
            if (typeof replaceFilter == "function" && !replaceFilter(match))
              return match;
            for (var i = tokenStack.length, placeholder;env.code.indexOf(placeholder = getPlaceholder(language, i)) !== -1; )
              ++i;
            return tokenStack[i] = match, placeholder;
          }), env.grammar = Prism22.languages.markup;
        }
      } }, tokenizePlaceholders: { value: function(env, language) {
        if (env.language !== language || !env.tokenStack)
          return;
        env.grammar = Prism22.languages[language];
        var j = 0, keys = Object.keys(env.tokenStack);
        function walkTokens(tokens) {
          for (var i = 0;i < tokens.length && !(j >= keys.length); i++) {
            var token = tokens[i];
            if (typeof token == "string" || token.content && typeof token.content == "string") {
              var k = keys[j], t = env.tokenStack[k], s = typeof token == "string" ? token : token.content, placeholder = getPlaceholder(language, k), index = s.indexOf(placeholder);
              if (index > -1) {
                ++j;
                var before = s.substring(0, index), middle = new Prism22.Token(language, Prism22.tokenize(t, env.grammar), "language-" + language, t), after = s.substring(index + placeholder.length), replacement = [];
                before && replacement.push.apply(replacement, walkTokens([before])), replacement.push(middle), after && replacement.push.apply(replacement, walkTokens([after])), typeof token == "string" ? tokens.splice.apply(tokens, [i, 1].concat(replacement)) : token.content = replacement;
              }
            } else
              token.content && walkTokens(token.content);
          }
          return tokens;
        }
        walkTokens(env.tokens);
      } } });
    })(Prism);
  }
});
var require_prism_php = __commonJS({
  "node_modules/prismjs/components/prism-php.js"() {
    (function(Prism22) {
      var comment = /\/\*[\s\S]*?\*\/|\/\/.*|#(?!\[).*/, constant = [{ pattern: /\b(?:false|true)\b/i, alias: "boolean" }, { pattern: /(::\s*)\b[a-z_]\w*\b(?!\s*\()/i, greedy: true, lookbehind: true }, { pattern: /(\b(?:case|const)\s+)\b[a-z_]\w*(?=\s*[;=])/i, greedy: true, lookbehind: true }, /\b(?:null)\b/i, /\b[A-Z_][A-Z0-9_]*\b(?!\s*\()/], number = /\b0b[01]+(?:_[01]+)*\b|\b0o[0-7]+(?:_[0-7]+)*\b|\b0x[\da-f]+(?:_[\da-f]+)*\b|(?:\b\d+(?:_\d+)*\.?(?:\d+(?:_\d+)*)?|\B\.\d+)(?:e[+-]?\d+)?/i, operator = /<?=>|\?\?=?|\.{3}|\??->|[!=]=?=?|::|\*\*=?|--|\+\+|&&|\|\||<<|>>|[?~]|[/^|%*&<>.+-]=?/, punctuation = /[{}\[\](),:;]/;
      Prism22.languages.php = { delimiter: { pattern: /\?>$|^<\?(?:php(?=\s)|=)?/i, alias: "important" }, comment, variable: /\$+(?:\w+\b|(?=\{))/, package: { pattern: /(namespace\s+|use\s+(?:function\s+)?)(?:\\?\b[a-z_]\w*)+\b(?!\\)/i, lookbehind: true, inside: { punctuation: /\\/ } }, "class-name-definition": { pattern: /(\b(?:class|enum|interface|trait)\s+)\b[a-z_]\w*(?!\\)\b/i, lookbehind: true, alias: "class-name" }, "function-definition": { pattern: /(\bfunction\s+)[a-z_]\w*(?=\s*\()/i, lookbehind: true, alias: "function" }, keyword: [{ pattern: /(\(\s*)\b(?:array|bool|boolean|float|int|integer|object|string)\b(?=\s*\))/i, alias: "type-casting", greedy: true, lookbehind: true }, { pattern: /([(,?]\s*)\b(?:array(?!\s*\()|bool|callable|(?:false|null)(?=\s*\|)|float|int|iterable|mixed|object|self|static|string)\b(?=\s*\$)/i, alias: "type-hint", greedy: true, lookbehind: true }, { pattern: /(\)\s*:\s*(?:\?\s*)?)\b(?:array(?!\s*\()|bool|callable|(?:false|null)(?=\s*\|)|float|int|iterable|mixed|never|object|self|static|string|void)\b/i, alias: "return-type", greedy: true, lookbehind: true }, { pattern: /\b(?:array(?!\s*\()|bool|float|int|iterable|mixed|object|string|void)\b/i, alias: "type-declaration", greedy: true }, { pattern: /(\|\s*)(?:false|null)\b|\b(?:false|null)(?=\s*\|)/i, alias: "type-declaration", greedy: true, lookbehind: true }, { pattern: /\b(?:parent|self|static)(?=\s*::)/i, alias: "static-context", greedy: true }, { pattern: /(\byield\s+)from\b/i, lookbehind: true }, /\bclass\b/i, { pattern: /((?:^|[^\s>:]|(?:^|[^-])>|(?:^|[^:]):)\s*)\b(?:abstract|and|array|as|break|callable|case|catch|clone|const|continue|declare|default|die|do|echo|else|elseif|empty|enddeclare|endfor|endforeach|endif|endswitch|endwhile|enum|eval|exit|extends|final|finally|fn|for|foreach|function|global|goto|if|implements|include|include_once|instanceof|insteadof|interface|isset|list|match|namespace|never|new|or|parent|print|private|protected|public|readonly|require|require_once|return|self|static|switch|throw|trait|try|unset|use|var|while|xor|yield|__halt_compiler)\b/i, lookbehind: true }], "argument-name": { pattern: /([(,]\s*)\b[a-z_]\w*(?=\s*:(?!:))/i, lookbehind: true }, "class-name": [{ pattern: /(\b(?:extends|implements|instanceof|new(?!\s+self|\s+static))\s+|\bcatch\s*\()\b[a-z_]\w*(?!\\)\b/i, greedy: true, lookbehind: true }, { pattern: /(\|\s*)\b[a-z_]\w*(?!\\)\b/i, greedy: true, lookbehind: true }, { pattern: /\b[a-z_]\w*(?!\\)\b(?=\s*\|)/i, greedy: true }, { pattern: /(\|\s*)(?:\\?\b[a-z_]\w*)+\b/i, alias: "class-name-fully-qualified", greedy: true, lookbehind: true, inside: { punctuation: /\\/ } }, { pattern: /(?:\\?\b[a-z_]\w*)+\b(?=\s*\|)/i, alias: "class-name-fully-qualified", greedy: true, inside: { punctuation: /\\/ } }, { pattern: /(\b(?:extends|implements|instanceof|new(?!\s+self\b|\s+static\b))\s+|\bcatch\s*\()(?:\\?\b[a-z_]\w*)+\b(?!\\)/i, alias: "class-name-fully-qualified", greedy: true, lookbehind: true, inside: { punctuation: /\\/ } }, { pattern: /\b[a-z_]\w*(?=\s*\$)/i, alias: "type-declaration", greedy: true }, { pattern: /(?:\\?\b[a-z_]\w*)+(?=\s*\$)/i, alias: ["class-name-fully-qualified", "type-declaration"], greedy: true, inside: { punctuation: /\\/ } }, { pattern: /\b[a-z_]\w*(?=\s*::)/i, alias: "static-context", greedy: true }, { pattern: /(?:\\?\b[a-z_]\w*)+(?=\s*::)/i, alias: ["class-name-fully-qualified", "static-context"], greedy: true, inside: { punctuation: /\\/ } }, { pattern: /([(,?]\s*)[a-z_]\w*(?=\s*\$)/i, alias: "type-hint", greedy: true, lookbehind: true }, { pattern: /([(,?]\s*)(?:\\?\b[a-z_]\w*)+(?=\s*\$)/i, alias: ["class-name-fully-qualified", "type-hint"], greedy: true, lookbehind: true, inside: { punctuation: /\\/ } }, { pattern: /(\)\s*:\s*(?:\?\s*)?)\b[a-z_]\w*(?!\\)\b/i, alias: "return-type", greedy: true, lookbehind: true }, { pattern: /(\)\s*:\s*(?:\?\s*)?)(?:\\?\b[a-z_]\w*)+\b(?!\\)/i, alias: ["class-name-fully-qualified", "return-type"], greedy: true, lookbehind: true, inside: { punctuation: /\\/ } }], constant, function: { pattern: /(^|[^\\\w])\\?[a-z_](?:[\w\\]*\w)?(?=\s*\()/i, lookbehind: true, inside: { punctuation: /\\/ } }, property: { pattern: /(->\s*)\w+/, lookbehind: true }, number, operator, punctuation };
      var string_interpolation = { pattern: /\{\$(?:\{(?:\{[^{}]+\}|[^{}]+)\}|[^{}])+\}|(^|[^\\{])\$+(?:\w+(?:\[[^\r\n\[\]]+\]|->\w+)?)/, lookbehind: true, inside: Prism22.languages.php }, string = [{ pattern: /<<<'([^']+)'[\r\n](?:.*[\r\n])*?\1;/, alias: "nowdoc-string", greedy: true, inside: { delimiter: { pattern: /^<<<'[^']+'|[a-z_]\w*;$/i, alias: "symbol", inside: { punctuation: /^<<<'?|[';]$/ } } } }, { pattern: /<<<(?:"([^"]+)"[\r\n](?:.*[\r\n])*?\1;|([a-z_]\w*)[\r\n](?:.*[\r\n])*?\2;)/i, alias: "heredoc-string", greedy: true, inside: { delimiter: { pattern: /^<<<(?:"[^"]+"|[a-z_]\w*)|[a-z_]\w*;$/i, alias: "symbol", inside: { punctuation: /^<<<"?|[";]$/ } }, interpolation: string_interpolation } }, { pattern: /`(?:\\[\s\S]|[^\\`])*`/, alias: "backtick-quoted-string", greedy: true }, { pattern: /'(?:\\[\s\S]|[^\\'])*'/, alias: "single-quoted-string", greedy: true }, { pattern: /"(?:\\[\s\S]|[^\\"])*"/, alias: "double-quoted-string", greedy: true, inside: { interpolation: string_interpolation } }];
      Prism22.languages.insertBefore("php", "variable", { string, attribute: { pattern: /#\[(?:[^"'\/#]|\/(?![*/])|\/\/.*$|#(?!\[).*$|\/\*(?:[^*]|\*(?!\/))*\*\/|"(?:\\[\s\S]|[^\\"])*"|'(?:\\[\s\S]|[^\\'])*')+\](?=\s*[a-z$#])/im, greedy: true, inside: { "attribute-content": { pattern: /^(#\[)[\s\S]+(?=\]$)/, lookbehind: true, inside: { comment, string, "attribute-class-name": [{ pattern: /([^:]|^)\b[a-z_]\w*(?!\\)\b/i, alias: "class-name", greedy: true, lookbehind: true }, { pattern: /([^:]|^)(?:\\?\b[a-z_]\w*)+/i, alias: ["class-name", "class-name-fully-qualified"], greedy: true, lookbehind: true, inside: { punctuation: /\\/ } }], constant, number, operator, punctuation } }, delimiter: { pattern: /^#\[|\]$/, alias: "punctuation" } } } }), Prism22.hooks.add("before-tokenize", function(env) {
        if (/<\?/.test(env.code)) {
          var phpPattern = /<\?(?:[^"'/#]|\/(?![*/])|("|')(?:\\[\s\S]|(?!\1)[^\\])*\1|(?:\/\/|#(?!\[))(?:[^?\n\r]|\?(?!>))*(?=$|\?>|[\r\n])|#\[|\/\*(?:[^*]|\*(?!\/))*(?:\*\/|$))*?(?:\?>|$)/g;
          Prism22.languages["markup-templating"].buildPlaceholders(env, "php", phpPattern);
        }
      }), Prism22.hooks.add("after-tokenize", function(env) {
        Prism22.languages["markup-templating"].tokenizePlaceholders(env, "php");
      });
    })(Prism);
  }
});
var require_prism_css = __commonJS({
  "node_modules/prismjs/components/prism-css.js"() {
    (function(Prism22) {
      var string = /(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;
      Prism22.languages.css = { comment: /\/\*[\s\S]*?\*\//, atrule: { pattern: RegExp("@[\\w-](?:" + /[^;{\s"']|\s+(?!\s)/.source + "|" + string.source + ")*?" + /(?:;|(?=\s*\{))/.source), inside: { rule: /^@[\w-]+/, "selector-function-argument": { pattern: /(\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/, lookbehind: true, alias: "selector" }, keyword: { pattern: /(^|[^\w-])(?:and|not|only|or)(?![\w-])/, lookbehind: true } } }, url: { pattern: RegExp("\\burl\\((?:" + string.source + "|" + /(?:[^\\\r\n()"']|\\[\s\S])*/.source + ")\\)", "i"), greedy: true, inside: { function: /^url/i, punctuation: /^\(|\)$/, string: { pattern: RegExp("^" + string.source + "$"), alias: "url" } } }, selector: { pattern: RegExp(`(^|[{}\\s])[^{}\\s](?:[^{};"'\\s]|\\s+(?![\\s{])|` + string.source + ")*(?=\\s*\\{)"), lookbehind: true }, string: { pattern: string, greedy: true }, property: { pattern: /(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i, lookbehind: true }, important: /!important\b/i, function: { pattern: /(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i, lookbehind: true }, punctuation: /[(){};:,]/ }, Prism22.languages.css.atrule.inside.rest = Prism22.languages.css;
      var markup = Prism22.languages.markup;
      markup && (markup.tag.addInlined("style", "css"), markup.tag.addAttribute("style", "css"));
    })(Prism);
  }
});
var require_prism_javascript = __commonJS({
  "node_modules/prismjs/components/prism-javascript.js"() {
    Prism.languages.javascript = Prism.languages.extend("clike", { "class-name": [Prism.languages.clike["class-name"], { pattern: /(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/, lookbehind: true }], keyword: [{ pattern: /((?:^|\})\s*)catch\b/, lookbehind: true }, { pattern: /(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/, lookbehind: true }], function: /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/, number: { pattern: RegExp(/(^|[^\w$])/.source + "(?:" + (/NaN|Infinity/.source + "|" + /0[bB][01]+(?:_[01]+)*n?/.source + "|" + /0[oO][0-7]+(?:_[0-7]+)*n?/.source + "|" + /0[xX][\dA-Fa-f]+(?:_[\dA-Fa-f]+)*n?/.source + "|" + /\d+(?:_\d+)*n/.source + "|" + /(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[Ee][+-]?\d+(?:_\d+)*)?/.source) + ")" + /(?![\w$])/.source), lookbehind: true }, operator: /--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/ });
    Prism.languages.javascript["class-name"][0].pattern = /(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/;
    Prism.languages.insertBefore("javascript", "keyword", { regex: { pattern: RegExp(/((?:^|[^$\w\xA0-\uFFFF."'\])\s]|\b(?:return|yield))\s*)/.source + /\//.source + "(?:" + /(?:\[(?:[^\]\\\r\n]|\\.)*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}/.source + "|" + /(?:\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.)*\])*\])*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}v[dgimyus]{0,7}/.source + ")" + /(?=(?:\s|\/\*(?:[^*]|\*(?!\/))*\*\/)*(?:$|[\r\n,.;:})\]]|\/\/))/.source), lookbehind: true, greedy: true, inside: { "regex-source": { pattern: /^(\/)[\s\S]+(?=\/[a-z]*$)/, lookbehind: true, alias: "language-regex", inside: Prism.languages.regex }, "regex-delimiter": /^\/|\/$/, "regex-flags": /^[a-z]+$/ } }, "function-variable": { pattern: /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/, alias: "function" }, parameter: [{ pattern: /(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/, lookbehind: true, inside: Prism.languages.javascript }, { pattern: /(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i, lookbehind: true, inside: Prism.languages.javascript }, { pattern: /(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/, lookbehind: true, inside: Prism.languages.javascript }, { pattern: /((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/, lookbehind: true, inside: Prism.languages.javascript }], constant: /\b[A-Z](?:[A-Z_]|\dx?)*\b/ });
    Prism.languages.insertBefore("javascript", "string", { hashbang: { pattern: /^#!.*/, greedy: true, alias: "comment" }, "template-string": { pattern: /`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/, greedy: true, inside: { "template-punctuation": { pattern: /^`|`$/, alias: "string" }, interpolation: { pattern: /((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/, lookbehind: true, inside: { "interpolation-punctuation": { pattern: /^\$\{|\}$/, alias: "punctuation" }, rest: Prism.languages.javascript } }, string: /[\s\S]+/ } }, "string-property": { pattern: /((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m, lookbehind: true, greedy: true, alias: "property" } });
    Prism.languages.insertBefore("javascript", "operator", { "literal-property": { pattern: /((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m, lookbehind: true, alias: "property" } });
    Prism.languages.markup && (Prism.languages.markup.tag.addInlined("script", "javascript"), Prism.languages.markup.tag.addAttribute(/on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)/.source, "javascript"));
    Prism.languages.js = Prism.languages.javascript;
  }
});
var require_prism_typescript = __commonJS({
  "node_modules/prismjs/components/prism-typescript.js"() {
    (function(Prism22) {
      Prism22.languages.typescript = Prism22.languages.extend("javascript", { "class-name": { pattern: /(\b(?:class|extends|implements|instanceof|interface|new|type)\s+)(?!keyof\b)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?:\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>)?/, lookbehind: true, greedy: true, inside: null }, builtin: /\b(?:Array|Function|Promise|any|boolean|console|never|number|string|symbol|unknown)\b/ }), Prism22.languages.typescript.keyword.push(/\b(?:abstract|declare|is|keyof|readonly|require)\b/, /\b(?:asserts|infer|interface|module|namespace|type)\b(?=\s*(?:[{_$a-zA-Z\xA0-\uFFFF]|$))/, /\btype\b(?=\s*(?:[\{*]|$))/), delete Prism22.languages.typescript.parameter, delete Prism22.languages.typescript["literal-property"];
      var typeInside = Prism22.languages.extend("typescript", {});
      delete typeInside["class-name"], Prism22.languages.typescript["class-name"].inside = typeInside, Prism22.languages.insertBefore("typescript", "function", { decorator: { pattern: /@[$\w\xA0-\uFFFF]+/, inside: { at: { pattern: /^@/, alias: "operator" }, function: /^[\s\S]+/ } }, "generic-function": { pattern: /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>(?=\s*\()/, greedy: true, inside: { function: /^#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*/, generic: { pattern: /<[\s\S]+/, alias: "class-name", inside: typeInside } } } }), Prism22.languages.ts = Prism22.languages.typescript;
    })(Prism);
  }
});
var require_prism_jsx = __commonJS({
  "node_modules/prismjs/components/prism-jsx.js"() {
    (function(Prism22) {
      var javascript = Prism22.util.clone(Prism22.languages.javascript), space = /(?:\s|\/\/.*(?!.)|\/\*(?:[^*]|\*(?!\/))\*\/)/.source, braces = /(?:\{(?:\{(?:\{[^{}]*\}|[^{}])*\}|[^{}])*\})/.source, spread = /(?:\{<S>*\.{3}(?:[^{}]|<BRACES>)*\})/.source;
      function re(source, flags) {
        return source = source.replace(/<S>/g, function() {
          return space;
        }).replace(/<BRACES>/g, function() {
          return braces;
        }).replace(/<SPREAD>/g, function() {
          return spread;
        }), RegExp(source, flags);
      }
      spread = re(spread).source, Prism22.languages.jsx = Prism22.languages.extend("markup", javascript), Prism22.languages.jsx.tag.pattern = re(/<\/?(?:[\w.:-]+(?:<S>+(?:[\w.:$-]+(?:=(?:"(?:\\[\s\S]|[^\\"])*"|'(?:\\[\s\S]|[^\\'])*'|[^\s{'"/>=]+|<BRACES>))?|<SPREAD>))*<S>*\/?)?>/.source), Prism22.languages.jsx.tag.inside.tag.pattern = /^<\/?[^\s>\/]*/, Prism22.languages.jsx.tag.inside["attr-value"].pattern = /=(?!\{)(?:"(?:\\[\s\S]|[^\\"])*"|'(?:\\[\s\S]|[^\\'])*'|[^\s'">]+)/, Prism22.languages.jsx.tag.inside.tag.inside["class-name"] = /^[A-Z]\w*(?:\.[A-Z]\w*)*$/, Prism22.languages.jsx.tag.inside.comment = javascript.comment, Prism22.languages.insertBefore("inside", "attr-name", { spread: { pattern: re(/<SPREAD>/.source), inside: Prism22.languages.jsx } }, Prism22.languages.jsx.tag), Prism22.languages.insertBefore("inside", "special-attr", { script: { pattern: re(/=<BRACES>/.source), alias: "language-javascript", inside: { "script-punctuation": { pattern: /^=(?=\{)/, alias: "punctuation" }, rest: Prism22.languages.jsx } } }, Prism22.languages.jsx.tag);
      var stringifyToken = function(token) {
        return token ? typeof token == "string" ? token : typeof token.content == "string" ? token.content : token.content.map(stringifyToken).join("") : "";
      }, walkTokens = function(tokens) {
        for (var openedTags = [], i = 0;i < tokens.length; i++) {
          var token = tokens[i], notTagNorBrace = false;
          if (typeof token != "string" && (token.type === "tag" && token.content[0] && token.content[0].type === "tag" ? token.content[0].content[0].content === "</" ? openedTags.length > 0 && openedTags[openedTags.length - 1].tagName === stringifyToken(token.content[0].content[1]) && openedTags.pop() : token.content[token.content.length - 1].content === "/>" || openedTags.push({ tagName: stringifyToken(token.content[0].content[1]), openedBraces: 0 }) : openedTags.length > 0 && token.type === "punctuation" && token.content === "{" ? openedTags[openedTags.length - 1].openedBraces++ : openedTags.length > 0 && openedTags[openedTags.length - 1].openedBraces > 0 && token.type === "punctuation" && token.content === "}" ? openedTags[openedTags.length - 1].openedBraces-- : notTagNorBrace = true), (notTagNorBrace || typeof token == "string") && openedTags.length > 0 && openedTags[openedTags.length - 1].openedBraces === 0) {
            var plainText = stringifyToken(token);
            i < tokens.length - 1 && (typeof tokens[i + 1] == "string" || tokens[i + 1].type === "plain-text") && (plainText += stringifyToken(tokens[i + 1]), tokens.splice(i + 1, 1)), i > 0 && (typeof tokens[i - 1] == "string" || tokens[i - 1].type === "plain-text") && (plainText = stringifyToken(tokens[i - 1]) + plainText, tokens.splice(i - 1, 1), i--), tokens[i] = new Prism22.Token("plain-text", plainText, null, plainText);
          }
          token.content && typeof token.content != "string" && walkTokens(token.content);
        }
      };
      Prism22.hooks.add("after-tokenize", function(env) {
        env.language !== "jsx" && env.language !== "tsx" || walkTokens(env.tokens);
      });
    })(Prism);
  }
});
var require_prism_tsx = __commonJS({
  "node_modules/prismjs/components/prism-tsx.js"() {
    (function(Prism22) {
      var typescript = Prism22.util.clone(Prism22.languages.typescript);
      Prism22.languages.tsx = Prism22.languages.extend("jsx", typescript), delete Prism22.languages.tsx.parameter, delete Prism22.languages.tsx["literal-property"];
      var tag = Prism22.languages.tsx.tag;
      tag.pattern = RegExp(/(^|[^\w$]|(?=<\/))/.source + "(?:" + tag.pattern.source + ")", tag.pattern.flags), tag.lookbehind = true;
    })(Prism);
  }
});
var require_prism_python = __commonJS({
  "node_modules/prismjs/components/prism-python.js"() {
    Prism.languages.python = { comment: { pattern: /(^|[^\\])#.*/, lookbehind: true, greedy: true }, "string-interpolation": { pattern: /(?:f|fr|rf)(?:("""|''')[\s\S]*?\1|("|')(?:\\.|(?!\2)[^\\\r\n])*\2)/i, greedy: true, inside: { interpolation: { pattern: /((?:^|[^{])(?:\{\{)*)\{(?!\{)(?:[^{}]|\{(?!\{)(?:[^{}]|\{(?!\{)(?:[^{}])+\})+\})+\}/, lookbehind: true, inside: { "format-spec": { pattern: /(:)[^:(){}]+(?=\}$)/, lookbehind: true }, "conversion-option": { pattern: /![sra](?=[:}]$)/, alias: "punctuation" }, rest: null } }, string: /[\s\S]+/ } }, "triple-quoted-string": { pattern: /(?:[rub]|br|rb)?("""|''')[\s\S]*?\1/i, greedy: true, alias: "string" }, string: { pattern: /(?:[rub]|br|rb)?("|')(?:\\.|(?!\1)[^\\\r\n])*\1/i, greedy: true }, function: { pattern: /((?:^|\s)def[ \t]+)[a-zA-Z_]\w*(?=\s*\()/g, lookbehind: true }, "class-name": { pattern: /(\bclass\s+)\w+/i, lookbehind: true }, decorator: { pattern: /(^[\t ]*)@\w+(?:\.\w+)*/m, lookbehind: true, alias: ["annotation", "punctuation"], inside: { punctuation: /\./ } }, keyword: /\b(?:_(?=\s*:)|and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|exec|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|print|raise|return|try|while|with|yield)\b/, builtin: /\b(?:__import__|abs|all|any|apply|ascii|basestring|bin|bool|buffer|bytearray|bytes|callable|chr|classmethod|cmp|coerce|compile|complex|delattr|dict|dir|divmod|enumerate|eval|execfile|file|filter|float|format|frozenset|getattr|globals|hasattr|hash|help|hex|id|input|int|intern|isinstance|issubclass|iter|len|list|locals|long|map|max|memoryview|min|next|object|oct|open|ord|pow|property|range|raw_input|reduce|reload|repr|reversed|round|set|setattr|slice|sorted|staticmethod|str|sum|super|tuple|type|unichr|unicode|vars|xrange|zip)\b/, boolean: /\b(?:False|None|True)\b/, number: /\b0(?:b(?:_?[01])+|o(?:_?[0-7])+|x(?:_?[a-f0-9])+)\b|(?:\b\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\B\.\d+(?:_\d+)*)(?:e[+-]?\d+(?:_\d+)*)?j?(?!\w)/i, operator: /[-+%=]=?|!=|:=|\*\*?=?|\/\/?=?|<[<=>]?|>[=>]?|[&|^~]/, punctuation: /[{}[\];(),.:]/ };
    Prism.languages.python["string-interpolation"].inside.interpolation.inside.rest = Prism.languages.python;
    Prism.languages.py = Prism.languages.python;
  }
});
var require_prism_go = __commonJS({
  "node_modules/prismjs/components/prism-go.js"() {
    Prism.languages.go = Prism.languages.extend("clike", { string: { pattern: /(^|[^\\])"(?:\\.|[^"\\\r\n])*"|`[^`]*`/, lookbehind: true, greedy: true }, keyword: /\b(?:break|case|chan|const|continue|default|defer|else|fallthrough|for|func|go(?:to)?|if|import|interface|map|package|range|return|select|struct|switch|type|var)\b/, boolean: /\b(?:_|false|iota|nil|true)\b/, number: [/\b0(?:b[01_]+|o[0-7_]+)i?\b/i, /\b0x(?:[a-f\d_]+(?:\.[a-f\d_]*)?|\.[a-f\d_]+)(?:p[+-]?\d+(?:_\d+)*)?i?(?!\w)/i, /(?:\b\d[\d_]*(?:\.[\d_]*)?|\B\.\d[\d_]*)(?:e[+-]?[\d_]+)?i?(?!\w)/i], operator: /[*\/%^!=]=?|\+[=+]?|-[=-]?|\|[=|]?|&(?:=|&|\^=?)?|>(?:>=?|=)?|<(?:<=?|=|-)?|:=|\.\.\./, builtin: /\b(?:append|bool|byte|cap|close|complex|complex(?:64|128)|copy|delete|error|float(?:32|64)|u?int(?:8|16|32|64)?|imag|len|make|new|panic|print(?:ln)?|real|recover|rune|string|uintptr)\b/ });
    Prism.languages.insertBefore("go", "string", { char: { pattern: /'(?:\\.|[^'\\\r\n]){0,10}'/, greedy: true } });
    delete Prism.languages.go["class-name"];
  }
});
var require_prism_rust = __commonJS({
  "node_modules/prismjs/components/prism-rust.js"() {
    (function(Prism22) {
      for (var multilineComment = /\/\*(?:[^*/]|\*(?!\/)|\/(?!\*)|<self>)*\*\//.source, i = 0;i < 2; i++)
        multilineComment = multilineComment.replace(/<self>/g, function() {
          return multilineComment;
        });
      multilineComment = multilineComment.replace(/<self>/g, function() {
        return /[^\s\S]/.source;
      }), Prism22.languages.rust = { comment: [{ pattern: RegExp(/(^|[^\\])/.source + multilineComment), lookbehind: true, greedy: true }, { pattern: /(^|[^\\:])\/\/.*/, lookbehind: true, greedy: true }], string: { pattern: /b?"(?:\\[\s\S]|[^\\"])*"|b?r(#*)"(?:[^"]|"(?!\1))*"\1/, greedy: true }, char: { pattern: /b?'(?:\\(?:x[0-7][\da-fA-F]|u\{(?:[\da-fA-F]_*){1,6}\}|.)|[^\\\r\n\t'])'/, greedy: true }, attribute: { pattern: /#!?\[(?:[^\[\]"]|"(?:\\[\s\S]|[^\\"])*")*\]/, greedy: true, alias: "attr-name", inside: { string: null } }, "closure-params": { pattern: /([=(,:]\s*|\bmove\s*)\|[^|]*\||\|[^|]*\|(?=\s*(?:\{|->))/, lookbehind: true, greedy: true, inside: { "closure-punctuation": { pattern: /^\||\|$/, alias: "punctuation" }, rest: null } }, "lifetime-annotation": { pattern: /'\w+/, alias: "symbol" }, "fragment-specifier": { pattern: /(\$\w+:)[a-z]+/, lookbehind: true, alias: "punctuation" }, variable: /\$\w+/, "function-definition": { pattern: /(\bfn\s+)\w+/, lookbehind: true, alias: "function" }, "type-definition": { pattern: /(\b(?:enum|struct|trait|type|union)\s+)\w+/, lookbehind: true, alias: "class-name" }, "module-declaration": [{ pattern: /(\b(?:crate|mod)\s+)[a-z][a-z_\d]*/, lookbehind: true, alias: "namespace" }, { pattern: /(\b(?:crate|self|super)\s*)::\s*[a-z][a-z_\d]*\b(?:\s*::(?:\s*[a-z][a-z_\d]*\s*::)*)?/, lookbehind: true, alias: "namespace", inside: { punctuation: /::/ } }], keyword: [/\b(?:Self|abstract|as|async|await|become|box|break|const|continue|crate|do|dyn|else|enum|extern|final|fn|for|if|impl|in|let|loop|macro|match|mod|move|mut|override|priv|pub|ref|return|self|static|struct|super|trait|try|type|typeof|union|unsafe|unsized|use|virtual|where|while|yield)\b/, /\b(?:bool|char|f(?:32|64)|[ui](?:8|16|32|64|128|size)|str)\b/], function: /\b[a-z_]\w*(?=\s*(?:::\s*<|\())/, macro: { pattern: /\b\w+!/, alias: "property" }, constant: /\b[A-Z_][A-Z_\d]+\b/, "class-name": /\b[A-Z]\w*\b/, namespace: { pattern: /(?:\b[a-z][a-z_\d]*\s*::\s*)*\b[a-z][a-z_\d]*\s*::(?!\s*<)/, inside: { punctuation: /::/ } }, number: /\b(?:0x[\dA-Fa-f](?:_?[\dA-Fa-f])*|0o[0-7](?:_?[0-7])*|0b[01](?:_?[01])*|(?:(?:\d(?:_?\d)*)?\.)?\d(?:_?\d)*(?:[Ee][+-]?\d+)?)(?:_?(?:f32|f64|[iu](?:8|16|32|64|size)?))?\b/, boolean: /\b(?:false|true)\b/, punctuation: /->|\.\.=|\.{1,3}|::|[{}[\];(),:]/, operator: /[-+*\/%!^]=?|=[=>]?|&[&=]?|\|[|=]?|<<?=?|>>?=?|[@?]/ }, Prism22.languages.rust["closure-params"].inside.rest = Prism22.languages.rust, Prism22.languages.rust.attribute.inside.string = Prism22.languages.rust.string;
    })(Prism);
  }
});
var require_prism_java = __commonJS({
  "node_modules/prismjs/components/prism-java.js"() {
    (function(Prism22) {
      var keywords = /\b(?:abstract|assert|boolean|break|byte|case|catch|char|class|const|continue|default|do|double|else|enum|exports|extends|final|finally|float|for|goto|if|implements|import|instanceof|int|interface|long|module|native|new|non-sealed|null|open|opens|package|permits|private|protected|provides|public|record(?!\s*[(){}[\]<>=%~.:,;?+\-*/&|^])|requires|return|sealed|short|static|strictfp|super|switch|synchronized|this|throw|throws|to|transient|transitive|try|uses|var|void|volatile|while|with|yield)\b/, classNamePrefix = /(?:[a-z]\w*\s*\.\s*)*(?:[A-Z]\w*\s*\.\s*)*/.source, className = { pattern: RegExp(/(^|[^\w.])/.source + classNamePrefix + /[A-Z](?:[\d_A-Z]*[a-z]\w*)?\b/.source), lookbehind: true, inside: { namespace: { pattern: /^[a-z]\w*(?:\s*\.\s*[a-z]\w*)*(?:\s*\.)?/, inside: { punctuation: /\./ } }, punctuation: /\./ } };
      Prism22.languages.java = Prism22.languages.extend("clike", { string: { pattern: /(^|[^\\])"(?:\\.|[^"\\\r\n])*"/, lookbehind: true, greedy: true }, "class-name": [className, { pattern: RegExp(/(^|[^\w.])/.source + classNamePrefix + /[A-Z]\w*(?=\s+\w+\s*[;,=()]|\s*(?:\[[\s,]*\]\s*)?::\s*new\b)/.source), lookbehind: true, inside: className.inside }, { pattern: RegExp(/(\b(?:class|enum|extends|implements|instanceof|interface|new|record|throws)\s+)/.source + classNamePrefix + /[A-Z]\w*\b/.source), lookbehind: true, inside: className.inside }], keyword: keywords, function: [Prism22.languages.clike.function, { pattern: /(::\s*)[a-z_]\w*/, lookbehind: true }], number: /\b0b[01][01_]*L?\b|\b0x(?:\.[\da-f_p+-]+|[\da-f_]+(?:\.[\da-f_p+-]+)?)\b|(?:\b\d[\d_]*(?:\.[\d_]*)?|\B\.\d[\d_]*)(?:e[+-]?\d[\d_]*)?[dfl]?/i, operator: { pattern: /(^|[^.])(?:<<=?|>>>?=?|->|--|\+\+|&&|\|\||::|[?:~]|[-+*/%&|^!=<>]=?)/m, lookbehind: true }, constant: /\b[A-Z][A-Z_\d]+\b/ }), Prism22.languages.insertBefore("java", "string", { "triple-quoted-string": { pattern: /"""[ \t]*[\r\n](?:(?:"|"")?(?:\\.|[^"\\]))*"""/, greedy: true, alias: "string" }, char: { pattern: /'(?:\\.|[^'\\\r\n]){1,6}'/, greedy: true } }), Prism22.languages.insertBefore("java", "class-name", { annotation: { pattern: /(^|[^.])@\w+(?:\s*\.\s*\w+)*/, lookbehind: true, alias: "punctuation" }, generics: { pattern: /<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&))*>)*>)*>)*>/, inside: { "class-name": className, keyword: keywords, punctuation: /[<>(),.:]/, operator: /[?&|]/ } }, import: [{ pattern: RegExp(/(\bimport\s+)/.source + classNamePrefix + /(?:[A-Z]\w*|\*)(?=\s*;)/.source), lookbehind: true, inside: { namespace: className.inside.namespace, punctuation: /\./, operator: /\*/, "class-name": /\w+/ } }, { pattern: RegExp(/(\bimport\s+static\s+)/.source + classNamePrefix + /(?:\w+|\*)(?=\s*;)/.source), lookbehind: true, alias: "static", inside: { namespace: className.inside.namespace, static: /\b\w+$/, punctuation: /\./, operator: /\*/, "class-name": /\w+/ } }], namespace: { pattern: RegExp(/(\b(?:exports|import(?:\s+static)?|module|open|opens|package|provides|requires|to|transitive|uses|with)\s+)(?!<keyword>)[a-z]\w*(?:\.[a-z]\w*)*\.?/.source.replace(/<keyword>/g, function() {
        return keywords.source;
      })), lookbehind: true, inside: { punctuation: /\./ } } });
    })(Prism);
  }
});
var require_prism_kotlin = __commonJS({
  "node_modules/prismjs/components/prism-kotlin.js"() {
    (function(Prism22) {
      Prism22.languages.kotlin = Prism22.languages.extend("clike", { keyword: { pattern: /(^|[^.])\b(?:abstract|actual|annotation|as|break|by|catch|class|companion|const|constructor|continue|crossinline|data|do|dynamic|else|enum|expect|external|final|finally|for|fun|get|if|import|in|infix|init|inline|inner|interface|internal|is|lateinit|noinline|null|object|open|operator|out|override|package|private|protected|public|reified|return|sealed|set|super|suspend|tailrec|this|throw|to|try|typealias|val|var|vararg|when|where|while)\b/, lookbehind: true }, function: [{ pattern: /(?:`[^\r\n`]+`|\b\w+)(?=\s*\()/, greedy: true }, { pattern: /(\.)(?:`[^\r\n`]+`|\w+)(?=\s*\{)/, lookbehind: true, greedy: true }], number: /\b(?:0[xX][\da-fA-F]+(?:_[\da-fA-F]+)*|0[bB][01]+(?:_[01]+)*|\d+(?:_\d+)*(?:\.\d+(?:_\d+)*)?(?:[eE][+-]?\d+(?:_\d+)*)?[fFL]?)\b/, operator: /\+[+=]?|-[-=>]?|==?=?|!(?:!|==?)?|[\/*%<>]=?|[?:]:?|\.\.|&&|\|\||\b(?:and|inv|or|shl|shr|ushr|xor)\b/ }), delete Prism22.languages.kotlin["class-name"];
      var interpolationInside = { "interpolation-punctuation": { pattern: /^\$\{?|\}$/, alias: "punctuation" }, expression: { pattern: /[\s\S]+/, inside: Prism22.languages.kotlin } };
      Prism22.languages.insertBefore("kotlin", "string", { "string-literal": [{ pattern: /"""(?:[^$]|\$(?:(?!\{)|\{[^{}]*\}))*?"""/, alias: "multiline", inside: { interpolation: { pattern: /\$(?:[a-z_]\w*|\{[^{}]*\})/i, inside: interpolationInside }, string: /[\s\S]+/ } }, { pattern: /"(?:[^"\\\r\n$]|\\.|\$(?:(?!\{)|\{[^{}]*\}))*"/, alias: "singleline", inside: { interpolation: { pattern: /((?:^|[^\\])(?:\\{2})*)\$(?:[a-z_]\w*|\{[^{}]*\})/i, lookbehind: true, inside: interpolationInside }, string: /[\s\S]+/ } }], char: { pattern: /'(?:[^'\\\r\n]|\\(?:.|u[a-fA-F0-9]{0,4}))'/, greedy: true } }), delete Prism22.languages.kotlin.string, Prism22.languages.insertBefore("kotlin", "keyword", { annotation: { pattern: /\B@(?:\w+:)?(?:[A-Z]\w*|\[[^\]]+\])/, alias: "builtin" } }), Prism22.languages.insertBefore("kotlin", "function", { label: { pattern: /\b\w+@|@\w+\b/, alias: "symbol" } }), Prism22.languages.kt = Prism22.languages.kotlin, Prism22.languages.kts = Prism22.languages.kotlin;
    })(Prism);
  }
});
var require_prism_swift = __commonJS({
  "node_modules/prismjs/components/prism-swift.js"() {
    Prism.languages.swift = { comment: { pattern: /(^|[^\\:])(?:\/\/.*|\/\*(?:[^/*]|\/(?!\*)|\*(?!\/)|\/\*(?:[^*]|\*(?!\/))*\*\/)*\*\/)/, lookbehind: true, greedy: true }, "string-literal": [{ pattern: RegExp(/(^|[^"#])/.source + "(?:" + /"(?:\\(?:\((?:[^()]|\([^()]*\))*\)|\r\n|[^(])|[^\\\r\n"])*"/.source + "|" + /"""(?:\\(?:\((?:[^()]|\([^()]*\))*\)|[^(])|[^\\"]|"(?!""))*"""/.source + ")" + /(?!["#])/.source), lookbehind: true, greedy: true, inside: { interpolation: { pattern: /(\\\()(?:[^()]|\([^()]*\))*(?=\))/, lookbehind: true, inside: null }, "interpolation-punctuation": { pattern: /^\)|\\\($/, alias: "punctuation" }, punctuation: /\\(?=[\r\n])/, string: /[\s\S]+/ } }, { pattern: RegExp(/(^|[^"#])(#+)/.source + "(?:" + /"(?:\\(?:#+\((?:[^()]|\([^()]*\))*\)|\r\n|[^#])|[^\\\r\n])*?"/.source + "|" + /"""(?:\\(?:#+\((?:[^()]|\([^()]*\))*\)|[^#])|[^\\])*?"""/.source + ")\\2"), lookbehind: true, greedy: true, inside: { interpolation: { pattern: /(\\#+\()(?:[^()]|\([^()]*\))*(?=\))/, lookbehind: true, inside: null }, "interpolation-punctuation": { pattern: /^\)|\\#+\($/, alias: "punctuation" }, string: /[\s\S]+/ } }], directive: { pattern: RegExp(/#/.source + "(?:" + (/(?:elseif|if)\b/.source + "(?:[ \t]*" + /(?:![ \t]*)?(?:\b\w+\b(?:[ \t]*\((?:[^()]|\([^()]*\))*\))?|\((?:[^()]|\([^()]*\))*\))(?:[ \t]*(?:&&|\|\|))?/.source + ")+") + "|" + /(?:else|endif)\b/.source + ")"), alias: "property", inside: { "directive-name": /^#\w+/, boolean: /\b(?:false|true)\b/, number: /\b\d+(?:\.\d+)*\b/, operator: /!|&&|\|\||[<>]=?/, punctuation: /[(),]/ } }, literal: { pattern: /#(?:colorLiteral|column|dsohandle|file(?:ID|Literal|Path)?|function|imageLiteral|line)\b/, alias: "constant" }, "other-directive": { pattern: /#\w+\b/, alias: "property" }, attribute: { pattern: /@\w+/, alias: "atrule" }, "function-definition": { pattern: /(\bfunc\s+)\w+/, lookbehind: true, alias: "function" }, label: { pattern: /\b(break|continue)\s+\w+|\b[a-zA-Z_]\w*(?=\s*:\s*(?:for|repeat|while)\b)/, lookbehind: true, alias: "important" }, keyword: /\b(?:Any|Protocol|Self|Type|actor|as|assignment|associatedtype|associativity|async|await|break|case|catch|class|continue|convenience|default|defer|deinit|didSet|do|dynamic|else|enum|extension|fallthrough|fileprivate|final|for|func|get|guard|higherThan|if|import|in|indirect|infix|init|inout|internal|is|isolated|lazy|left|let|lowerThan|mutating|none|nonisolated|nonmutating|open|operator|optional|override|postfix|precedencegroup|prefix|private|protocol|public|repeat|required|rethrows|return|right|safe|self|set|some|static|struct|subscript|super|switch|throw|throws|try|typealias|unowned|unsafe|var|weak|where|while|willSet)\b/, boolean: /\b(?:false|true)\b/, nil: { pattern: /\bnil\b/, alias: "constant" }, "short-argument": /\$\d+\b/, omit: { pattern: /\b_\b/, alias: "keyword" }, number: /\b(?:[\d_]+(?:\.[\de_]+)?|0x[a-f0-9_]+(?:\.[a-f0-9p_]+)?|0b[01_]+|0o[0-7_]+)\b/i, "class-name": /\b[A-Z](?:[A-Z_\d]*[a-z]\w*)?\b/, function: /\b[a-z_]\w*(?=\s*\()/i, constant: /\b(?:[A-Z_]{2,}|k[A-Z][A-Za-z_]+)\b/, operator: /[-+*/%=!<>&|^~?]+|\.[.\-+*/%=!<>&|^~?]+/, punctuation: /[{}[\]();,.:\\]/ };
    Prism.languages.swift["string-literal"].forEach(function(rule) {
      rule.inside.interpolation.inside = Prism.languages.swift;
    });
  }
});
var require_prism_c = __commonJS({
  "node_modules/prismjs/components/prism-c.js"() {
    Prism.languages.c = Prism.languages.extend("clike", { comment: { pattern: /\/\/(?:[^\r\n\\]|\\(?:\r\n?|\n|(?![\r\n])))*|\/\*[\s\S]*?(?:\*\/|$)/, greedy: true }, string: { pattern: /"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"/, greedy: true }, "class-name": { pattern: /(\b(?:enum|struct)\s+(?:__attribute__\s*\(\([\s\S]*?\)\)\s*)?)\w+|\b[a-z]\w*_t\b/, lookbehind: true }, keyword: /\b(?:_Alignas|_Alignof|_Atomic|_Bool|_Complex|_Generic|_Imaginary|_Noreturn|_Static_assert|_Thread_local|__attribute__|asm|auto|break|case|char|const|continue|default|do|double|else|enum|extern|float|for|goto|if|inline|int|long|register|return|short|signed|sizeof|static|struct|switch|typedef|typeof|union|unsigned|void|volatile|while)\b/, function: /\b[a-z_]\w*(?=\s*\()/i, number: /(?:\b0x(?:[\da-f]+(?:\.[\da-f]*)?|\.[\da-f]+)(?:p[+-]?\d+)?|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?)[ful]{0,4}/i, operator: />>=?|<<=?|->|([-+&|:])\1|[?:~]|[-+*/%&|^!=<>]=?/ });
    Prism.languages.insertBefore("c", "string", { char: { pattern: /'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n]){0,32}'/, greedy: true } });
    Prism.languages.insertBefore("c", "string", { macro: { pattern: /(^[\t ]*)#\s*[a-z](?:[^\r\n\\/]|\/(?!\*)|\/\*(?:[^*]|\*(?!\/))*\*\/|\\(?:\r\n|[\s\S]))*/im, lookbehind: true, greedy: true, alias: "property", inside: { string: [{ pattern: /^(#\s*include\s*)<[^>]+>/, lookbehind: true }, Prism.languages.c.string], char: Prism.languages.c.char, comment: Prism.languages.c.comment, "macro-name": [{ pattern: /(^#\s*define\s+)\w+\b(?!\()/i, lookbehind: true }, { pattern: /(^#\s*define\s+)\w+\b(?=\()/i, lookbehind: true, alias: "function" }], directive: { pattern: /^(#\s*)[a-z]+/, lookbehind: true, alias: "keyword" }, "directive-hash": /^#/, punctuation: /##|\\(?=[\r\n])/, expression: { pattern: /\S[\s\S]*/, inside: Prism.languages.c } } } });
    Prism.languages.insertBefore("c", "function", { constant: /\b(?:EOF|NULL|SEEK_CUR|SEEK_END|SEEK_SET|__DATE__|__FILE__|__LINE__|__TIMESTAMP__|__TIME__|__func__|stderr|stdin|stdout)\b/ });
    delete Prism.languages.c.boolean;
  }
});
var require_prism_cpp = __commonJS({
  "node_modules/prismjs/components/prism-cpp.js"() {
    (function(Prism22) {
      var keyword = /\b(?:alignas|alignof|asm|auto|bool|break|case|catch|char|char16_t|char32_t|char8_t|class|co_await|co_return|co_yield|compl|concept|const|const_cast|consteval|constexpr|constinit|continue|decltype|default|delete|do|double|dynamic_cast|else|enum|explicit|export|extern|final|float|for|friend|goto|if|import|inline|int|int16_t|int32_t|int64_t|int8_t|long|module|mutable|namespace|new|noexcept|nullptr|operator|override|private|protected|public|register|reinterpret_cast|requires|return|short|signed|sizeof|static|static_assert|static_cast|struct|switch|template|this|thread_local|throw|try|typedef|typeid|typename|uint16_t|uint32_t|uint64_t|uint8_t|union|unsigned|using|virtual|void|volatile|wchar_t|while)\b/, modName = /\b(?!<keyword>)\w+(?:\s*\.\s*\w+)*\b/.source.replace(/<keyword>/g, function() {
        return keyword.source;
      });
      Prism22.languages.cpp = Prism22.languages.extend("c", { "class-name": [{ pattern: RegExp(/(\b(?:class|concept|enum|struct|typename)\s+)(?!<keyword>)\w+/.source.replace(/<keyword>/g, function() {
        return keyword.source;
      })), lookbehind: true }, /\b[A-Z]\w*(?=\s*::\s*\w+\s*\()/, /\b[A-Z_]\w*(?=\s*::\s*~\w+\s*\()/i, /\b\w+(?=\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>\s*::\s*\w+\s*\()/], keyword, number: { pattern: /(?:\b0b[01']+|\b0x(?:[\da-f']+(?:\.[\da-f']*)?|\.[\da-f']+)(?:p[+-]?[\d']+)?|(?:\b[\d']+(?:\.[\d']*)?|\B\.[\d']+)(?:e[+-]?[\d']+)?)[ful]{0,4}/i, greedy: true }, operator: />>=?|<<=?|->|--|\+\+|&&|\|\||[?:~]|<=>|[-+*/%&|^!=<>]=?|\b(?:and|and_eq|bitand|bitor|not|not_eq|or|or_eq|xor|xor_eq)\b/, boolean: /\b(?:false|true)\b/ }), Prism22.languages.insertBefore("cpp", "string", { module: { pattern: RegExp(/(\b(?:import|module)\s+)/.source + "(?:" + /"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|<[^<>\r\n]*>/.source + "|" + /<mod-name>(?:\s*:\s*<mod-name>)?|:\s*<mod-name>/.source.replace(/<mod-name>/g, function() {
        return modName;
      }) + ")"), lookbehind: true, greedy: true, inside: { string: /^[<"][\s\S]+/, operator: /:/, punctuation: /\./ } }, "raw-string": { pattern: /R"([^()\\ ]{0,16})\([\s\S]*?\)\1"/, alias: "string", greedy: true } }), Prism22.languages.insertBefore("cpp", "keyword", { "generic-function": { pattern: /\b(?!operator\b)[a-z_]\w*\s*<(?:[^<>]|<[^<>]*>)*>(?=\s*\()/i, inside: { function: /^\w+/, generic: { pattern: /<[\s\S]+/, alias: "class-name", inside: Prism22.languages.cpp } } } }), Prism22.languages.insertBefore("cpp", "operator", { "double-colon": { pattern: /::/, alias: "punctuation" } }), Prism22.languages.insertBefore("cpp", "class-name", { "base-clause": { pattern: /(\b(?:class|struct)\s+\w+\s*:\s*)[^;{}"'\s]+(?:\s+[^;{}"'\s]+)*(?=\s*[;{])/, lookbehind: true, greedy: true, inside: Prism22.languages.extend("cpp", {}) } }), Prism22.languages.insertBefore("inside", "double-colon", { "class-name": /\b[a-z_]\w*\b(?!\s*::)/i }, Prism22.languages.cpp["base-clause"]);
    })(Prism);
  }
});
var require_prism_csharp = __commonJS({
  "node_modules/prismjs/components/prism-csharp.js"() {
    (function(Prism22) {
      function replace(pattern, replacements) {
        return pattern.replace(/<<(\d+)>>/g, function(m, index) {
          return "(?:" + replacements[+index] + ")";
        });
      }
      function re(pattern, replacements, flags) {
        return RegExp(replace(pattern, replacements), flags || "");
      }
      function nested(pattern, depthLog2) {
        for (var i = 0;i < depthLog2; i++)
          pattern = pattern.replace(/<<self>>/g, function() {
            return "(?:" + pattern + ")";
          });
        return pattern.replace(/<<self>>/g, "[^\\s\\S]");
      }
      var keywordKinds = { type: "bool byte char decimal double dynamic float int long object sbyte short string uint ulong ushort var void", typeDeclaration: "class enum interface record struct", contextual: "add alias and ascending async await by descending from(?=\\s*(?:\\w|$)) get global group into init(?=\\s*;) join let nameof not notnull on or orderby partial remove select set unmanaged value when where with(?=\\s*{)", other: "abstract as base break case catch checked const continue default delegate do else event explicit extern finally fixed for foreach goto if implicit in internal is lock namespace new null operator out override params private protected public readonly ref return sealed sizeof stackalloc static switch this throw try typeof unchecked unsafe using virtual volatile while yield" };
      function keywordsToPattern(words) {
        return "\\b(?:" + words.trim().replace(/ /g, "|") + ")\\b";
      }
      var typeDeclarationKeywords = keywordsToPattern(keywordKinds.typeDeclaration), keywords = RegExp(keywordsToPattern(keywordKinds.type + " " + keywordKinds.typeDeclaration + " " + keywordKinds.contextual + " " + keywordKinds.other)), nonTypeKeywords = keywordsToPattern(keywordKinds.typeDeclaration + " " + keywordKinds.contextual + " " + keywordKinds.other), nonContextualKeywords = keywordsToPattern(keywordKinds.type + " " + keywordKinds.typeDeclaration + " " + keywordKinds.other), generic = nested(/<(?:[^<>;=+\-*/%&|^]|<<self>>)*>/.source, 2), nestedRound = nested(/\((?:[^()]|<<self>>)*\)/.source, 2), name = /@?\b[A-Za-z_]\w*\b/.source, genericName = replace(/<<0>>(?:\s*<<1>>)?/.source, [name, generic]), identifier = replace(/(?!<<0>>)<<1>>(?:\s*\.\s*<<1>>)*/.source, [nonTypeKeywords, genericName]), array = /\[\s*(?:,\s*)*\]/.source, typeExpressionWithoutTuple = replace(/<<0>>(?:\s*(?:\?\s*)?<<1>>)*(?:\s*\?)?/.source, [identifier, array]), tupleElement = replace(/[^,()<>[\];=+\-*/%&|^]|<<0>>|<<1>>|<<2>>/.source, [generic, nestedRound, array]), tuple = replace(/\(<<0>>+(?:,<<0>>+)+\)/.source, [tupleElement]), typeExpression = replace(/(?:<<0>>|<<1>>)(?:\s*(?:\?\s*)?<<2>>)*(?:\s*\?)?/.source, [tuple, identifier, array]), typeInside = { keyword: keywords, punctuation: /[<>()?,.:[\]]/ }, character = /'(?:[^\r\n'\\]|\\.|\\[Uux][\da-fA-F]{1,8})'/.source, regularString = /"(?:\\.|[^\\"\r\n])*"/.source, verbatimString = /@"(?:""|\\[\s\S]|[^\\"])*"(?!")/.source;
      Prism22.languages.csharp = Prism22.languages.extend("clike", { string: [{ pattern: re(/(^|[^$\\])<<0>>/.source, [verbatimString]), lookbehind: true, greedy: true }, { pattern: re(/(^|[^@$\\])<<0>>/.source, [regularString]), lookbehind: true, greedy: true }], "class-name": [{ pattern: re(/(\busing\s+static\s+)<<0>>(?=\s*;)/.source, [identifier]), lookbehind: true, inside: typeInside }, { pattern: re(/(\busing\s+<<0>>\s*=\s*)<<1>>(?=\s*;)/.source, [name, typeExpression]), lookbehind: true, inside: typeInside }, { pattern: re(/(\busing\s+)<<0>>(?=\s*=)/.source, [name]), lookbehind: true }, { pattern: re(/(\b<<0>>\s+)<<1>>/.source, [typeDeclarationKeywords, genericName]), lookbehind: true, inside: typeInside }, { pattern: re(/(\bcatch\s*\(\s*)<<0>>/.source, [identifier]), lookbehind: true, inside: typeInside }, { pattern: re(/(\bwhere\s+)<<0>>/.source, [name]), lookbehind: true }, { pattern: re(/(\b(?:is(?:\s+not)?|as)\s+)<<0>>/.source, [typeExpressionWithoutTuple]), lookbehind: true, inside: typeInside }, { pattern: re(/\b<<0>>(?=\s+(?!<<1>>|with\s*\{)<<2>>(?:\s*[=,;:{)\]]|\s+(?:in|when)\b))/.source, [typeExpression, nonContextualKeywords, name]), inside: typeInside }], keyword: keywords, number: /(?:\b0(?:x[\da-f_]*[\da-f]|b[01_]*[01])|(?:\B\.\d+(?:_+\d+)*|\b\d+(?:_+\d+)*(?:\.\d+(?:_+\d+)*)?)(?:e[-+]?\d+(?:_+\d+)*)?)(?:[dflmu]|lu|ul)?\b/i, operator: />>=?|<<=?|[-=]>|([-+&|])\1|~|\?\?=?|[-+*/%&|^!=<>]=?/, punctuation: /\?\.?|::|[{}[\];(),.:]/ }), Prism22.languages.insertBefore("csharp", "number", { range: { pattern: /\.\./, alias: "operator" } }), Prism22.languages.insertBefore("csharp", "punctuation", { "named-parameter": { pattern: re(/([(,]\s*)<<0>>(?=\s*:)/.source, [name]), lookbehind: true, alias: "punctuation" } }), Prism22.languages.insertBefore("csharp", "class-name", { namespace: { pattern: re(/(\b(?:namespace|using)\s+)<<0>>(?:\s*\.\s*<<0>>)*(?=\s*[;{])/.source, [name]), lookbehind: true, inside: { punctuation: /\./ } }, "type-expression": { pattern: re(/(\b(?:default|sizeof|typeof)\s*\(\s*(?!\s))(?:[^()\s]|\s(?!\s)|<<0>>)*(?=\s*\))/.source, [nestedRound]), lookbehind: true, alias: "class-name", inside: typeInside }, "return-type": { pattern: re(/<<0>>(?=\s+(?:<<1>>\s*(?:=>|[({]|\.\s*this\s*\[)|this\s*\[))/.source, [typeExpression, identifier]), inside: typeInside, alias: "class-name" }, "constructor-invocation": { pattern: re(/(\bnew\s+)<<0>>(?=\s*[[({])/.source, [typeExpression]), lookbehind: true, inside: typeInside, alias: "class-name" }, "generic-method": { pattern: re(/<<0>>\s*<<1>>(?=\s*\()/.source, [name, generic]), inside: { function: re(/^<<0>>/.source, [name]), generic: { pattern: RegExp(generic), alias: "class-name", inside: typeInside } } }, "type-list": { pattern: re(/\b((?:<<0>>\s+<<1>>|record\s+<<1>>\s*<<5>>|where\s+<<2>>)\s*:\s*)(?:<<3>>|<<4>>|<<1>>\s*<<5>>|<<6>>)(?:\s*,\s*(?:<<3>>|<<4>>|<<6>>))*(?=\s*(?:where|[{;]|=>|$))/.source, [typeDeclarationKeywords, genericName, name, typeExpression, keywords.source, nestedRound, /\bnew\s*\(\s*\)/.source]), lookbehind: true, inside: { "record-arguments": { pattern: re(/(^(?!new\s*\()<<0>>\s*)<<1>>/.source, [genericName, nestedRound]), lookbehind: true, greedy: true, inside: Prism22.languages.csharp }, keyword: keywords, "class-name": { pattern: RegExp(typeExpression), greedy: true, inside: typeInside }, punctuation: /[,()]/ } }, preprocessor: { pattern: /(^[\t ]*)#.*/m, lookbehind: true, alias: "property", inside: { directive: { pattern: /(#)\b(?:define|elif|else|endif|endregion|error|if|line|nullable|pragma|region|undef|warning)\b/, lookbehind: true, alias: "keyword" } } } });
      var regularStringOrCharacter = regularString + "|" + character, regularStringCharacterOrComment = replace(/\/(?![*/])|\/\/[^\r\n]*[\r\n]|\/\*(?:[^*]|\*(?!\/))*\*\/|<<0>>/.source, [regularStringOrCharacter]), roundExpression = nested(replace(/[^"'/()]|<<0>>|\(<<self>>*\)/.source, [regularStringCharacterOrComment]), 2), attrTarget = /\b(?:assembly|event|field|method|module|param|property|return|type)\b/.source, attr = replace(/<<0>>(?:\s*\(<<1>>*\))?/.source, [identifier, roundExpression]);
      Prism22.languages.insertBefore("csharp", "class-name", { attribute: { pattern: re(/((?:^|[^\s\w>)?])\s*\[\s*)(?:<<0>>\s*:\s*)?<<1>>(?:\s*,\s*<<1>>)*(?=\s*\])/.source, [attrTarget, attr]), lookbehind: true, greedy: true, inside: { target: { pattern: re(/^<<0>>(?=\s*:)/.source, [attrTarget]), alias: "keyword" }, "attribute-arguments": { pattern: re(/\(<<0>>*\)/.source, [roundExpression]), inside: Prism22.languages.csharp }, "class-name": { pattern: RegExp(identifier), inside: { punctuation: /\./ } }, punctuation: /[:,]/ } } });
      var formatString = /:[^}\r\n]+/.source, mInterpolationRound = nested(replace(/[^"'/()]|<<0>>|\(<<self>>*\)/.source, [regularStringCharacterOrComment]), 2), mInterpolation = replace(/\{(?!\{)(?:(?![}:])<<0>>)*<<1>>?\}/.source, [mInterpolationRound, formatString]), sInterpolationRound = nested(replace(/[^"'/()]|\/(?!\*)|\/\*(?:[^*]|\*(?!\/))*\*\/|<<0>>|\(<<self>>*\)/.source, [regularStringOrCharacter]), 2), sInterpolation = replace(/\{(?!\{)(?:(?![}:])<<0>>)*<<1>>?\}/.source, [sInterpolationRound, formatString]);
      function createInterpolationInside(interpolation, interpolationRound) {
        return { interpolation: { pattern: re(/((?:^|[^{])(?:\{\{)*)<<0>>/.source, [interpolation]), lookbehind: true, inside: { "format-string": { pattern: re(/(^\{(?:(?![}:])<<0>>)*)<<1>>(?=\}$)/.source, [interpolationRound, formatString]), lookbehind: true, inside: { punctuation: /^:/ } }, punctuation: /^\{|\}$/, expression: { pattern: /[\s\S]+/, alias: "language-csharp", inside: Prism22.languages.csharp } } }, string: /[\s\S]+/ };
      }
      Prism22.languages.insertBefore("csharp", "string", { "interpolation-string": [{ pattern: re(/(^|[^\\])(?:\$@|@\$)"(?:""|\\[\s\S]|\{\{|<<0>>|[^\\{"])*"/.source, [mInterpolation]), lookbehind: true, greedy: true, inside: createInterpolationInside(mInterpolation, mInterpolationRound) }, { pattern: re(/(^|[^@\\])\$"(?:\\.|\{\{|<<0>>|[^\\"{])*"/.source, [sInterpolation]), lookbehind: true, greedy: true, inside: createInterpolationInside(sInterpolation, sInterpolationRound) }], char: { pattern: RegExp(character), greedy: true } }), Prism22.languages.dotnet = Prism22.languages.cs = Prism22.languages.csharp;
    })(Prism);
  }
});
var require_prism_ruby = __commonJS({
  "node_modules/prismjs/components/prism-ruby.js"() {
    (function(Prism22) {
      Prism22.languages.ruby = Prism22.languages.extend("clike", { comment: { pattern: /#.*|^=begin\s[\s\S]*?^=end/m, greedy: true }, "class-name": { pattern: /(\b(?:class|module)\s+|\bcatch\s+\()[\w.\\]+|\b[A-Z_]\w*(?=\s*\.\s*new\b)/, lookbehind: true, inside: { punctuation: /[.\\]/ } }, keyword: /\b(?:BEGIN|END|alias|and|begin|break|case|class|def|define_method|defined|do|each|else|elsif|end|ensure|extend|for|if|in|include|module|new|next|nil|not|or|prepend|private|protected|public|raise|redo|require|rescue|retry|return|self|super|then|throw|undef|unless|until|when|while|yield)\b/, operator: /\.{2,3}|&\.|===|<?=>|[!=]?~|(?:&&|\|\||<<|>>|\*\*|[+\-*/%<>!^&|=])=?|[?:]/, punctuation: /[(){}[\].,;]/ }), Prism22.languages.insertBefore("ruby", "operator", { "double-colon": { pattern: /::/, alias: "punctuation" } });
      var interpolation = { pattern: /((?:^|[^\\])(?:\\{2})*)#\{(?:[^{}]|\{[^{}]*\})*\}/, lookbehind: true, inside: { content: { pattern: /^(#\{)[\s\S]+(?=\}$)/, lookbehind: true, inside: Prism22.languages.ruby }, delimiter: { pattern: /^#\{|\}$/, alias: "punctuation" } } };
      delete Prism22.languages.ruby.function;
      var percentExpression = "(?:" + [/([^a-zA-Z0-9\s{(\[<=])(?:(?!\1)[^\\]|\\[\s\S])*\1/.source, /\((?:[^()\\]|\\[\s\S]|\((?:[^()\\]|\\[\s\S])*\))*\)/.source, /\{(?:[^{}\\]|\\[\s\S]|\{(?:[^{}\\]|\\[\s\S])*\})*\}/.source, /\[(?:[^\[\]\\]|\\[\s\S]|\[(?:[^\[\]\\]|\\[\s\S])*\])*\]/.source, /<(?:[^<>\\]|\\[\s\S]|<(?:[^<>\\]|\\[\s\S])*>)*>/.source].join("|") + ")", symbolName = /(?:"(?:\\.|[^"\\\r\n])*"|(?:\b[a-zA-Z_]\w*|[^\s\0-\x7F]+)[?!]?|\$.)/.source;
      Prism22.languages.insertBefore("ruby", "keyword", { "regex-literal": [{ pattern: RegExp(/%r/.source + percentExpression + /[egimnosux]{0,6}/.source), greedy: true, inside: { interpolation, regex: /[\s\S]+/ } }, { pattern: /(^|[^/])\/(?!\/)(?:\[[^\r\n\]]+\]|\\.|[^[/\\\r\n])+\/[egimnosux]{0,6}(?=\s*(?:$|[\r\n,.;})#]))/, lookbehind: true, greedy: true, inside: { interpolation, regex: /[\s\S]+/ } }], variable: /[@$]+[a-zA-Z_]\w*(?:[?!]|\b)/, symbol: [{ pattern: RegExp(/(^|[^:]):/.source + symbolName), lookbehind: true, greedy: true }, { pattern: RegExp(/([\r\n{(,][ \t]*)/.source + symbolName + /(?=:(?!:))/.source), lookbehind: true, greedy: true }], "method-definition": { pattern: /(\bdef\s+)\w+(?:\s*\.\s*\w+)?/, lookbehind: true, inside: { function: /\b\w+$/, keyword: /^self\b/, "class-name": /^\w+/, punctuation: /\./ } } }), Prism22.languages.insertBefore("ruby", "string", { "string-literal": [{ pattern: RegExp(/%[qQiIwWs]?/.source + percentExpression), greedy: true, inside: { interpolation, string: /[\s\S]+/ } }, { pattern: /("|')(?:#\{[^}]+\}|#(?!\{)|\\(?:\r\n|[\s\S])|(?!\1)[^\\#\r\n])*\1/, greedy: true, inside: { interpolation, string: /[\s\S]+/ } }, { pattern: /<<[-~]?([a-z_]\w*)[\r\n](?:.*[\r\n])*?[\t ]*\1/i, alias: "heredoc-string", greedy: true, inside: { delimiter: { pattern: /^<<[-~]?[a-z_]\w*|\b[a-z_]\w*$/i, inside: { symbol: /\b\w+/, punctuation: /^<<[-~]?/ } }, interpolation, string: /[\s\S]+/ } }, { pattern: /<<[-~]?'([a-z_]\w*)'[\r\n](?:.*[\r\n])*?[\t ]*\1/i, alias: "heredoc-string", greedy: true, inside: { delimiter: { pattern: /^<<[-~]?'[a-z_]\w*'|\b[a-z_]\w*$/i, inside: { symbol: /\b\w+/, punctuation: /^<<[-~]?'|'$/ } }, string: /[\s\S]+/ } }], "command-literal": [{ pattern: RegExp(/%x/.source + percentExpression), greedy: true, inside: { interpolation, command: { pattern: /[\s\S]+/, alias: "string" } } }, { pattern: /`(?:#\{[^}]+\}|#(?!\{)|\\(?:\r\n|[\s\S])|[^\\`#\r\n])*`/, greedy: true, inside: { interpolation, command: { pattern: /[\s\S]+/, alias: "string" } } }] }), delete Prism22.languages.ruby.string, Prism22.languages.insertBefore("ruby", "number", { builtin: /\b(?:Array|Bignum|Binding|Class|Continuation|Dir|Exception|FalseClass|File|Fixnum|Float|Hash|IO|Integer|MatchData|Method|Module|NilClass|Numeric|Object|Proc|Range|Regexp|Stat|String|Struct|Symbol|TMS|Thread|ThreadGroup|Time|TrueClass)\b/, constant: /\b[A-Z][A-Z0-9_]*(?:[?!]|\b)/ }), Prism22.languages.rb = Prism22.languages.ruby;
    })(Prism);
  }
});
var require_prism_json = __commonJS({
  "node_modules/prismjs/components/prism-json.js"() {
    Prism.languages.json = { property: { pattern: /(^|[^\\])"(?:\\.|[^\\"\r\n])*"(?=\s*:)/, lookbehind: true, greedy: true }, string: { pattern: /(^|[^\\])"(?:\\.|[^\\"\r\n])*"(?!\s*:)/, lookbehind: true, greedy: true }, comment: { pattern: /\/\/.*|\/\*[\s\S]*?(?:\*\/|$)/, greedy: true }, number: /-?\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b/i, punctuation: /[{}[\],]/, operator: /:/, boolean: /\b(?:false|true)\b/, null: { pattern: /\bnull\b/, alias: "keyword" } };
    Prism.languages.webmanifest = Prism.languages.json;
  }
});
var require_prism_yaml = __commonJS({
  "node_modules/prismjs/components/prism-yaml.js"() {
    (function(Prism22) {
      var anchorOrAlias = /[*&][^\s[\]{},]+/, tag = /!(?:<[\w\-%#;/?:@&=+$,.!~*'()[\]]+>|(?:[a-zA-Z\d-]*!)?[\w\-%#;/?:@&=+$.~*'()]+)?/, properties = "(?:" + tag.source + "(?:[ \t]+" + anchorOrAlias.source + ")?|" + anchorOrAlias.source + "(?:[ \t]+" + tag.source + ")?)", plainKey = /(?:[^\s\x00-\x08\x0e-\x1f!"#%&'*,\-:>?@[\]`{|}\x7f-\x84\x86-\x9f\ud800-\udfff\ufffe\uffff]|[?:-]<PLAIN>)(?:[ \t]*(?:(?![#:])<PLAIN>|:<PLAIN>))*/.source.replace(/<PLAIN>/g, function() {
        return /[^\s\x00-\x08\x0e-\x1f,[\]{}\x7f-\x84\x86-\x9f\ud800-\udfff\ufffe\uffff]/.source;
      }), string = /"(?:[^"\\\r\n]|\\.)*"|'(?:[^'\\\r\n]|\\.)*'/.source;
      function createValuePattern(value, flags) {
        flags = (flags || "").replace(/m/g, "") + "m";
        var pattern = /([:\-,[{]\s*(?:\s<<prop>>[ \t]+)?)(?:<<value>>)(?=[ \t]*(?:$|,|\]|\}|(?:[\r\n]\s*)?#))/.source.replace(/<<prop>>/g, function() {
          return properties;
        }).replace(/<<value>>/g, function() {
          return value;
        });
        return RegExp(pattern, flags);
      }
      Prism22.languages.yaml = { scalar: { pattern: RegExp(/([\-:]\s*(?:\s<<prop>>[ \t]+)?[|>])[ \t]*(?:((?:\r?\n|\r)[ \t]+)\S[^\r\n]*(?:\2[^\r\n]+)*)/.source.replace(/<<prop>>/g, function() {
        return properties;
      })), lookbehind: true, alias: "string" }, comment: /#.*/, key: { pattern: RegExp(/((?:^|[:\-,[{\r\n?])[ \t]*(?:<<prop>>[ \t]+)?)<<key>>(?=\s*:\s)/.source.replace(/<<prop>>/g, function() {
        return properties;
      }).replace(/<<key>>/g, function() {
        return "(?:" + plainKey + "|" + string + ")";
      })), lookbehind: true, greedy: true, alias: "atrule" }, directive: { pattern: /(^[ \t]*)%.+/m, lookbehind: true, alias: "important" }, datetime: { pattern: createValuePattern(/\d{4}-\d\d?-\d\d?(?:[tT]|[ \t]+)\d\d?:\d{2}:\d{2}(?:\.\d*)?(?:[ \t]*(?:Z|[-+]\d\d?(?::\d{2})?))?|\d{4}-\d{2}-\d{2}|\d\d?:\d{2}(?::\d{2}(?:\.\d*)?)?/.source), lookbehind: true, alias: "number" }, boolean: { pattern: createValuePattern(/false|true/.source, "i"), lookbehind: true, alias: "important" }, null: { pattern: createValuePattern(/null|~/.source, "i"), lookbehind: true, alias: "important" }, string: { pattern: createValuePattern(string), lookbehind: true, greedy: true }, number: { pattern: createValuePattern(/[+-]?(?:0x[\da-f]+|0o[0-7]+|(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|\.inf|\.nan)/.source, "i"), lookbehind: true }, tag, important: anchorOrAlias, punctuation: /---|[:[\]{}\-,|>?]|\.\.\./ }, Prism22.languages.yml = Prism22.languages.yaml;
    })(Prism);
  }
});
var require_prism_toml = __commonJS({
  "node_modules/prismjs/components/prism-toml.js"() {
    (function(Prism22) {
      var key = /(?:[\w-]+|'[^'\n\r]*'|"(?:\\.|[^\\"\r\n])*")/.source;
      function insertKey(pattern) {
        return pattern.replace(/__/g, function() {
          return key;
        });
      }
      Prism22.languages.toml = { comment: { pattern: /#.*/, greedy: true }, table: { pattern: RegExp(insertKey(/(^[\t ]*\[\s*(?:\[\s*)?)__(?:\s*\.\s*__)*(?=\s*\])/.source), "m"), lookbehind: true, greedy: true, alias: "class-name" }, key: { pattern: RegExp(insertKey(/(^[\t ]*|[{,]\s*)__(?:\s*\.\s*__)*(?=\s*=)/.source), "m"), lookbehind: true, greedy: true, alias: "property" }, string: { pattern: /"""(?:\\[\s\S]|[^\\])*?"""|'''[\s\S]*?'''|'[^'\n\r]*'|"(?:\\.|[^\\"\r\n])*"/, greedy: true }, date: [{ pattern: /\b\d{4}-\d{2}-\d{2}(?:[T\s]\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})?)?\b/i, alias: "number" }, { pattern: /\b\d{2}:\d{2}:\d{2}(?:\.\d+)?\b/, alias: "number" }], number: /(?:\b0(?:x[\da-zA-Z]+(?:_[\da-zA-Z]+)*|o[0-7]+(?:_[0-7]+)*|b[10]+(?:_[10]+)*))\b|[-+]?\b\d+(?:_\d+)*(?:\.\d+(?:_\d+)*)?(?:[eE][+-]?\d+(?:_\d+)*)?\b|[-+]?\b(?:inf|nan)\b/, boolean: /\b(?:false|true)\b/, punctuation: /[.,=[\]{}]/ };
    })(Prism);
  }
});
var require_prism_sql = __commonJS({
  "node_modules/prismjs/components/prism-sql.js"() {
    Prism.languages.sql = { comment: { pattern: /(^|[^\\])(?:\/\*[\s\S]*?\*\/|(?:--|\/\/|#).*)/, lookbehind: true }, variable: [{ pattern: /@(["'`])(?:\\[\s\S]|(?!\1)[^\\])+\1/, greedy: true }, /@[\w.$]+/], string: { pattern: /(^|[^@\\])("|')(?:\\[\s\S]|(?!\2)[^\\]|\2\2)*\2/, greedy: true, lookbehind: true }, identifier: { pattern: /(^|[^@\\])`(?:\\[\s\S]|[^`\\]|``)*`/, greedy: true, lookbehind: true, inside: { punctuation: /^`|`$/ } }, function: /\b(?:AVG|COUNT|FIRST|FORMAT|LAST|LCASE|LEN|MAX|MID|MIN|MOD|NOW|ROUND|SUM|UCASE)(?=\s*\()/i, keyword: /\b(?:ACTION|ADD|AFTER|ALGORITHM|ALL|ALTER|ANALYZE|ANY|APPLY|AS|ASC|AUTHORIZATION|AUTO_INCREMENT|BACKUP|BDB|BEGIN|BERKELEYDB|BIGINT|BINARY|BIT|BLOB|BOOL|BOOLEAN|BREAK|BROWSE|BTREE|BULK|BY|CALL|CASCADED?|CASE|CHAIN|CHAR(?:ACTER|SET)?|CHECK(?:POINT)?|CLOSE|CLUSTERED|COALESCE|COLLATE|COLUMNS?|COMMENT|COMMIT(?:TED)?|COMPUTE|CONNECT|CONSISTENT|CONSTRAINT|CONTAINS(?:TABLE)?|CONTINUE|CONVERT|CREATE|CROSS|CURRENT(?:_DATE|_TIME|_TIMESTAMP|_USER)?|CURSOR|CYCLE|DATA(?:BASES?)?|DATE(?:TIME)?|DAY|DBCC|DEALLOCATE|DEC|DECIMAL|DECLARE|DEFAULT|DEFINER|DELAYED|DELETE|DELIMITERS?|DENY|DESC|DESCRIBE|DETERMINISTIC|DISABLE|DISCARD|DISK|DISTINCT|DISTINCTROW|DISTRIBUTED|DO|DOUBLE|DROP|DUMMY|DUMP(?:FILE)?|DUPLICATE|ELSE(?:IF)?|ENABLE|ENCLOSED|END|ENGINE|ENUM|ERRLVL|ERRORS|ESCAPED?|EXCEPT|EXEC(?:UTE)?|EXISTS|EXIT|EXPLAIN|EXTENDED|FETCH|FIELDS|FILE|FILLFACTOR|FIRST|FIXED|FLOAT|FOLLOWING|FOR(?: EACH ROW)?|FORCE|FOREIGN|FREETEXT(?:TABLE)?|FROM|FULL|FUNCTION|GEOMETRY(?:COLLECTION)?|GLOBAL|GOTO|GRANT|GROUP|HANDLER|HASH|HAVING|HOLDLOCK|HOUR|IDENTITY(?:COL|_INSERT)?|IF|IGNORE|IMPORT|INDEX|INFILE|INNER|INNODB|INOUT|INSERT|INT|INTEGER|INTERSECT|INTERVAL|INTO|INVOKER|ISOLATION|ITERATE|JOIN|KEYS?|KILL|LANGUAGE|LAST|LEAVE|LEFT|LEVEL|LIMIT|LINENO|LINES|LINESTRING|LOAD|LOCAL|LOCK|LONG(?:BLOB|TEXT)|LOOP|MATCH(?:ED)?|MEDIUM(?:BLOB|INT|TEXT)|MERGE|MIDDLEINT|MINUTE|MODE|MODIFIES|MODIFY|MONTH|MULTI(?:LINESTRING|POINT|POLYGON)|NATIONAL|NATURAL|NCHAR|NEXT|NO|NONCLUSTERED|NULLIF|NUMERIC|OFF?|OFFSETS?|ON|OPEN(?:DATASOURCE|QUERY|ROWSET)?|OPTIMIZE|OPTION(?:ALLY)?|ORDER|OUT(?:ER|FILE)?|OVER|PARTIAL|PARTITION|PERCENT|PIVOT|PLAN|POINT|POLYGON|PRECEDING|PRECISION|PREPARE|PREV|PRIMARY|PRINT|PRIVILEGES|PROC(?:EDURE)?|PUBLIC|PURGE|QUICK|RAISERROR|READS?|REAL|RECONFIGURE|REFERENCES|RELEASE|RENAME|REPEAT(?:ABLE)?|REPLACE|REPLICATION|REQUIRE|RESIGNAL|RESTORE|RESTRICT|RETURN(?:ING|S)?|REVOKE|RIGHT|ROLLBACK|ROUTINE|ROW(?:COUNT|GUIDCOL|S)?|RTREE|RULE|SAVE(?:POINT)?|SCHEMA|SECOND|SELECT|SERIAL(?:IZABLE)?|SESSION(?:_USER)?|SET(?:USER)?|SHARE|SHOW|SHUTDOWN|SIMPLE|SMALLINT|SNAPSHOT|SOME|SONAME|SQL|START(?:ING)?|STATISTICS|STATUS|STRIPED|SYSTEM_USER|TABLES?|TABLESPACE|TEMP(?:ORARY|TABLE)?|TERMINATED|TEXT(?:SIZE)?|THEN|TIME(?:STAMP)?|TINY(?:BLOB|INT|TEXT)|TOP?|TRAN(?:SACTIONS?)?|TRIGGER|TRUNCATE|TSEQUAL|TYPES?|UNBOUNDED|UNCOMMITTED|UNDEFINED|UNION|UNIQUE|UNLOCK|UNPIVOT|UNSIGNED|UPDATE(?:TEXT)?|USAGE|USE|USER|USING|VALUES?|VAR(?:BINARY|CHAR|CHARACTER|YING)|VIEW|WAITFOR|WARNINGS|WHEN|WHERE|WHILE|WITH(?: ROLLUP|IN)?|WORK|WRITE(?:TEXT)?|YEAR)\b/i, boolean: /\b(?:FALSE|NULL|TRUE)\b/i, number: /\b0x[\da-f]+\b|\b\d+(?:\.\d*)?|\B\.\d+\b/i, operator: /[-+*\/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?|\b(?:AND|BETWEEN|DIV|ILIKE|IN|IS|LIKE|NOT|OR|REGEXP|RLIKE|SOUNDS LIKE|XOR)\b/i, punctuation: /[;[\]()`,.]/ };
  }
});
var require_prism_diff = __commonJS({
  "node_modules/prismjs/components/prism-diff.js"() {
    (function(Prism22) {
      Prism22.languages.diff = { coord: [/^(?:\*{3}|-{3}|\+{3}).*$/m, /^@@.*@@$/m, /^\d.*$/m] };
      var PREFIXES = { "deleted-sign": "-", "deleted-arrow": "<", "inserted-sign": "+", "inserted-arrow": ">", unchanged: " ", diff: "!" };
      Object.keys(PREFIXES).forEach(function(name) {
        var prefix = PREFIXES[name], alias = [];
        /^\w+$/.test(name) || alias.push(/\w+/.exec(name)[0]), name === "diff" && alias.push("bold"), Prism22.languages.diff[name] = { pattern: RegExp("^(?:[" + prefix + `].*(?:\r
?|
|(?![\\s\\S])))+`, "m"), alias, inside: { line: { pattern: /(.)(?=[\s\S]).*(?:\r\n?|\n)?/, lookbehind: true }, prefix: { pattern: /[\s\S]/, alias: /\w+/.exec(name)[0] } } };
      });
    })(Prism);
  }
});
var require_prism_docker = __commonJS({
  "node_modules/prismjs/components/prism-docker.js"() {
    (function(Prism22) {
      var spaceAfterBackSlash = /\\[\r\n](?:\s|\\[\r\n]|#.*(?!.))*(?![\s#]|\\[\r\n])/.source, space = /(?:[ \t]+(?![ \t])(?:<SP_BS>)?|<SP_BS>)/.source.replace(/<SP_BS>/g, function() {
        return spaceAfterBackSlash;
      }), string = /"(?:[^"\\\r\n]|\\(?:\r\n|[\s\S]))*"|'(?:[^'\\\r\n]|\\(?:\r\n|[\s\S]))*'/.source, option = /--[\w-]+=(?:<STR>|(?!["'])(?:[^\s\\]|\\.)+)/.source.replace(/<STR>/g, function() {
        return string;
      }), stringRule = { pattern: RegExp(string), greedy: true }, commentRule = { pattern: /(^[ \t]*)#.*/m, lookbehind: true, greedy: true };
      function re(source, flags) {
        return source = source.replace(/<OPT>/g, function() {
          return option;
        }).replace(/<SP>/g, function() {
          return space;
        }), RegExp(source, flags);
      }
      Prism22.languages.docker = { instruction: { pattern: /(^[ \t]*)(?:ADD|ARG|CMD|COPY|ENTRYPOINT|ENV|EXPOSE|FROM|HEALTHCHECK|LABEL|MAINTAINER|ONBUILD|RUN|SHELL|STOPSIGNAL|USER|VOLUME|WORKDIR)(?=\s)(?:\\.|[^\r\n\\])*(?:\\$(?:\s|#.*$)*(?![\s#])(?:\\.|[^\r\n\\])*)*/im, lookbehind: true, greedy: true, inside: { options: { pattern: re(/(^(?:ONBUILD<SP>)?\w+<SP>)<OPT>(?:<SP><OPT>)*/.source, "i"), lookbehind: true, greedy: true, inside: { property: { pattern: /(^|\s)--[\w-]+/, lookbehind: true }, string: [stringRule, { pattern: /(=)(?!["'])(?:[^\s\\]|\\.)+/, lookbehind: true }], operator: /\\$/m, punctuation: /=/ } }, keyword: [{ pattern: re(/(^(?:ONBUILD<SP>)?HEALTHCHECK<SP>(?:<OPT><SP>)*)(?:CMD|NONE)\b/.source, "i"), lookbehind: true, greedy: true }, { pattern: re(/(^(?:ONBUILD<SP>)?FROM<SP>(?:<OPT><SP>)*(?!--)[^ \t\\]+<SP>)AS/.source, "i"), lookbehind: true, greedy: true }, { pattern: re(/(^ONBUILD<SP>)\w+/.source, "i"), lookbehind: true, greedy: true }, { pattern: /^\w+/, greedy: true }], comment: commentRule, string: stringRule, variable: /\$(?:\w+|\{[^{}"'\\]*\})/, operator: /\\$/m } }, comment: commentRule }, Prism22.languages.dockerfile = Prism22.languages.docker;
    })(Prism);
  }
});
var require_prism_hcl = __commonJS({
  "node_modules/prismjs/components/prism-hcl.js"() {
    Prism.languages.hcl = { comment: /(?:\/\/|#).*|\/\*[\s\S]*?(?:\*\/|$)/, heredoc: { pattern: /<<-?(\w+\b)[\s\S]*?^[ \t]*\1/m, greedy: true, alias: "string" }, keyword: [{ pattern: /(?:data|resource)\s+(?:"(?:\\[\s\S]|[^\\"])*")(?=\s+"[\w-]+"\s+\{)/i, inside: { type: { pattern: /(resource|data|\s+)(?:"(?:\\[\s\S]|[^\\"])*")/i, lookbehind: true, alias: "variable" } } }, { pattern: /(?:backend|module|output|provider|provisioner|variable)\s+(?:[\w-]+|"(?:\\[\s\S]|[^\\"])*")\s+(?=\{)/i, inside: { type: { pattern: /(backend|module|output|provider|provisioner|variable)\s+(?:[\w-]+|"(?:\\[\s\S]|[^\\"])*")\s+/i, lookbehind: true, alias: "variable" } } }, /[\w-]+(?=\s+\{)/], property: [/[-\w\.]+(?=\s*=(?!=))/, /"(?:\\[\s\S]|[^\\"])+"(?=\s*[:=])/], string: { pattern: /"(?:[^\\$"]|\\[\s\S]|\$(?:(?=")|\$+(?!\$)|[^"${])|\$\{(?:[^{}"]|"(?:[^\\"]|\\[\s\S])*")*\})*"/, greedy: true, inside: { interpolation: { pattern: /(^|[^$])\$\{(?:[^{}"]|"(?:[^\\"]|\\[\s\S])*")*\}/, lookbehind: true, inside: { type: { pattern: /(\b(?:count|data|local|module|path|self|terraform|var)\b\.)[\w\*]+/i, lookbehind: true, alias: "variable" }, keyword: /\b(?:count|data|local|module|path|self|terraform|var)\b/i, function: /\w+(?=\()/, string: { pattern: /"(?:\\[\s\S]|[^\\"])*"/, greedy: true }, number: /\b0x[\da-f]+\b|\b\d+(?:\.\d*)?(?:e[+-]?\d+)?/i, punctuation: /[!\$#%&'()*+,.\/;<=>@\[\\\]^`{|}~?:]/ } } } }, number: /\b0x[\da-f]+\b|\b\d+(?:\.\d*)?(?:e[+-]?\d+)?/i, boolean: /\b(?:false|true)\b/i, punctuation: /[=\[\]{}]/ };
  }
});
var require_prism_lua = __commonJS({
  "node_modules/prismjs/components/prism-lua.js"() {
    Prism.languages.lua = { comment: /^#!.+|--(?:\[(=*)\[[\s\S]*?\]\1\]|.*)/m, string: { pattern: /(["'])(?:(?!\1)[^\\\r\n]|\\z(?:\r\n|\s)|\\(?:\r\n|[^z]))*\1|\[(=*)\[[\s\S]*?\]\2\]/, greedy: true }, number: /\b0x[a-f\d]+(?:\.[a-f\d]*)?(?:p[+-]?\d+)?\b|\b\d+(?:\.\B|(?:\.\d*)?(?:e[+-]?\d+)?\b)|\B\.\d+(?:e[+-]?\d+)?\b/i, keyword: /\b(?:and|break|do|else|elseif|end|false|for|function|goto|if|in|local|nil|not|or|repeat|return|then|true|until|while)\b/, function: /(?!\d)\w+(?=\s*(?:[({]))/, operator: [/[-+*%^&|#]|\/\/?|<[<=]?|>[>=]?|[=~]=?/, { pattern: /(^|[^.])\.\.(?!\.)/, lookbehind: true }], punctuation: /[\[\](){},;]|\.+|:+/ };
  }
});
var Prism2 = require_prism_core();
globalThis.Prism = Prism2;
require_prism_clike();
require_prism_markup();
require_prism_markup_templating();
require_prism_php();
require_prism_css();
require_prism_javascript();
require_prism_typescript();
require_prism_jsx();
require_prism_tsx();
require_prism_python();
require_prism_go();
require_prism_rust();
require_prism_java();
require_prism_kotlin();
require_prism_swift();
require_prism_c();
require_prism_cpp();
require_prism_csharp();
require_prism_ruby();
require_prism_json();
require_prism_yaml();
require_prism_toml();
require_prism_sql();
require_prism_diff();
require_prism_docker();
require_prism_hcl();
require_prism_lua();
var languages = Prism2.languages;
var tokenize = (code, grammar) => Prism2.tokenize(code, grammar);

// src/core/render.tsx
var sliceInline = (nodes, from, to) => {
  const out = [];
  let at = 0;
  for (const n of nodes) {
    const length = inlineText([n]).length;
    const a = Math.max(from - at, 0);
    const b = Math.min(to - at, length);
    at += length;
    if (a >= b)
      continue;
    if ("children" in n)
      out.push({ ...n, children: sliceInline(n.children, a, b) });
    else
      out.push({ ...n, text: n.text.slice(a, b) });
  }
  return out;
};
var hasLink = (nodes) => nodes.some((n) => n.kind === "link" || ("children" in n) && hasLink(n.children));
var headerRuns = (nodes) => nodes.flatMap((n) => n.kind === "footnote" ? [n] : ("children" in n) ? headerRuns(n.children) : [{ kind: "text", text: n.text }]).reduce((out, n) => {
  const last = out[out.length - 1];
  return n.kind === "text" && last?.kind === "text" ? [...out.slice(0, -1), { kind: "text", text: last.text + n.text }] : [...out, n];
}, []);
var HTTP_LINKS_FROM = [2, 1, 289];
var EDITOR_LINKS_FROM = [2, 1, 294];
var CLICKABLE_MARKS_FROM = [2, 1, 295];
var MONO_TEXT_FROM = [2, 1, 299];
var releaseFrom = (from) => (base) => {
  const m = /^(\d+)\.(\d+)\.(\d+)/.exec(base ?? "");
  if (!m)
    return false;
  const version = [Number(m[1]), Number(m[2]), Number(m[3])];
  const at = version.findIndex((n, i) => n !== from[i]);
  return at === -1 || version[at] > from[at];
};
var takesHttpLinks = releaseFrom(HTTP_LINKS_FROM);
var takesEditorLinks = releaseFrom(EDITOR_LINKS_FROM);
var takesClickableMarks = releaseFrom(CLICKABLE_MARKS_FROM);
var takesMonoText = releaseFrom(MONO_TEXT_FROM);
var LAUNCHERS = new Set([
  "app",
  "command",
  "tool",
  "terminal",
  "pkg",
  "mpkg",
  "mobileconfig",
  "prefpane",
  "workflow",
  "action",
  "fileloc",
  "inetloc",
  "webloc",
  "exe",
  "com",
  "scr",
  "pif",
  "cpl",
  "msi",
  "msp",
  "msu",
  "msix",
  "msixbundle",
  "appx",
  "appxbundle",
  "appinstaller",
  "application",
  "appref-ms",
  "vsix",
  "bat",
  "cmd",
  "ps1",
  "psc1",
  "vbs",
  "vbe",
  "js",
  "jse",
  "wsf",
  "wsh",
  "wsc",
  "hta",
  "chm",
  "msc",
  "reg",
  "xll",
  "wsb",
  "diagcab",
  "ahk",
  "au3",
  "lnk",
  "url",
  "scf",
  "settingcontent-ms",
  "desktop",
  "sh",
  "bash",
  "zsh",
  "csh",
  "ksh",
  "run",
  "appimage",
  "deb",
  "rpm",
  "snap",
  "flatpak",
  "flatpakref",
  "jar",
  "jnlp",
  "py",
  "pyw",
  "pyz",
  "pyzw",
  "pyc",
  "pl",
  "rb",
  "rbw"
]);
var unescaped = (text) => text.replace(/%([0-9a-f]{2})/gi, (_, hex) => String.fromCharCode(Number.parseInt(hex, 16)));
var extensionOf = (name) => /\.([^.]*)$/.exec(name.replace(/[. ]+$/, ""))?.[1] ?? "";
var launches = (href) => {
  const path = unescaped(href.replace(/[?#].*$/, "")).toLowerCase().replace(/[/\\]+$/, "");
  const name = path.slice(Math.max(path.lastIndexOf("/"), path.lastIndexOf("\\")) + 1);
  return /\.app[/\\]/.test(path) || name.split(/[:\u0000-\u001f]/).some((part) => LAUNCHERS.has(extensionOf(part)));
};
var obsidianTargets = (href) => [
  href,
  ...(/\?([^#]*)/.exec(href)?.[1] ?? "").split("&").filter((pair) => /^(file|path)=/i.test(unescaped(pair))).map((pair) => pair.slice(pair.indexOf("=") + 1).replaceAll("?", "%3F"))
];
var opensObsidianNote = (href) => /^obsidian:\/\/(open([?#]|$)|\/)/i.test(href) && !/[?&](append|prepend)([=&]|$)/i.test(unescaped(href)) && !obsidianTargets(href).some(launches);
var isHyperlink = (href, reach) => (reach.httpLinks ? /^https?:/i : /^(https:|http:\/\/localhost(:\d+)?([/?#]|$))/i).test(href) || reach.editorLinks && /^(vscode(-insiders)?|cursor|windsurf|zed):\/\/file\//i.test(href) || reach.obsidianLinks && opensObsidianNote(href) || reach.fileLinks !== null && /^file:/i.test(href) && !launches(href) && opens(reach, href);
var bare = (path) => /^\d*$/.test(extensionOf(path.replace(/[/\\]+$/, "").replace(/^.*[/\\]/, "")));
var hrefPath = (reach, href) => (linkPath(reach.fileLinks ?? "file://", href) ?? href).replace(/^\/(?=[a-z]:)/i, "").replace(/(?<=.)\/+$/, "");
var opens = (reach, href) => {
  const path = hrefPath(reach, href);
  return !bare(path) || reach.found?.has(`${path}/`) === true;
};
var plainLink = (text, href) => {
  const target = href.replace(/^mailto:/i, "");
  return text === target || `http://${text}` === target ? target : `${text} (${target})`;
};
var LINK_MAX = 2048;
var utf8Bytes = (cp) => cp < 128 ? 1 : cp < 2048 ? 2 : cp < 65536 ? 3 : 4;
var encodedLength = (href) => [...href].reduce((length, ch) => {
  const cp = ch.codePointAt(0);
  return length + (cp > 32 && cp < 127 ? 1 : 3 * utf8Bytes(cp));
}, 0);
var fileHref = (root, href) => {
  const local = /^file:(?:\/\/(?:localhost)?)?(\/(?![a-z]:|\/)[^?#]*)(.*)$/i.exec(href);
  return local && root !== "file://" ? `${root}${local[1]}${local[2]}` : href;
};
var absolutePath = (reach, path) => {
  const base = path.startsWith("~") ? reach.home : path.startsWith(".") ? reach.cwd : "/";
  if (!base)
    return;
  const parts = [];
  for (const part of `${slashes(base)}/${path.replace(/^~/, "").replace(/(?<=[^/.])\.+$/, "")}`.split("/")) {
    if (part === "..")
      parts.pop();
    else if (part !== "." && part !== "")
      parts.push(part);
  }
  return `/${parts.join("/")}${path.endsWith("/") ? "/" : ""}`;
};
var pathHref = (reach, path) => {
  const target = absolutePath(reach, path);
  if (target === undefined || reach.fileLinks === null)
    return;
  const href = `${reach.fileLinks}${encodeURI(target).replace(/[?#]/g, encodeURIComponent)}`;
  return href.length <= LINK_MAX && !launches(href) ? href : undefined;
};
var toolHref = (reach, path) => {
  if (!reach.pathLinks || reach.fileLinks === null)
    return;
  const forward = path.replace(/\\/g, "/");
  if (/^[a-z]:\//i.test(forward))
    return pathHref({ ...reach, fileLinks: "file://" }, forward);
  if (!forward.startsWith("//"))
    return pathHref(reach, /^[/~.]/.test(forward) ? forward : `./${forward}`);
  const href = `file:${encodeURI(forward).replace(/[?#]/g, encodeURIComponent)}`;
  return href.length <= LINK_MAX && !launches(href) ? href : undefined;
};
var pieceText = (pieces) => pieces.map((p) => p.text).join("");
var drawPieces = (el, style, pieces) => {
  const hrefs = pieces.map((p) => p.path === undefined ? undefined : toolHref(style, p.path)).map((href) => href && opens(style, href) ? href : undefined);
  return hrefs.some(Boolean) ? pieces.map((p, i) => {
    const href = hrefs[i];
    return href ? /* @__PURE__ */ h(el.Link, {
      key: `p${i}`,
      href,
      label: p.text
    }) : p.text;
  }) : pieceText(pieces);
};
var decoded = (text) => {
  try {
    return decodeURIComponent(text);
  } catch {
    return;
  }
};
var linkPath = (root, href) => {
  const local = root !== "file://" && href.startsWith(`${root}/`) ? href.slice(root.length) : href.replace(/^file:(\/\/(localhost)?(?=\/))?/i, "");
  return decoded(local.replace(/[?#].*$/, ""));
};
var labelPath = (reach, root, label) => {
  if (/^file:/i.test(label))
    return linkPath(root, fileHref(root, label));
  if (/^([a-z]:[\\/]|\\\\)/i.test(label))
    return label.replace(/\\/g, "/").replace(/^(?=[a-z]:)/i, "/");
  if (label.startsWith("/"))
    return label;
  return /^(~|\.{1,2})\//.test(label) ? absolutePath(reach, label) : undefined;
};
var withoutSlash = (path) => path?.replace(/(?<=.)\/+$/, "");
var hidesFile = (reach, n, href) => {
  const label = n.text.trim().replace(/[.,;:!?]+$/, "");
  if (!/^file:/i.test(n.href) || label === n.href)
    return false;
  const root = reach.fileLinks ?? "file://";
  const shown = withoutSlash(labelPath(reach, root, label));
  return shown === undefined || shown !== withoutSlash(linkPath(root, href));
};
var ZERO_WIDTH = /[\p{Cf}\u034f\u180e]/gu;
var WEB_TLDS = new Set(["com", "org", "net", "io", "dev", "app", "ai", "co", "gov", "edu", "info", "biz", "me", "xyz", "example", "test", "uk", "de", "fr", "eu", "ie", "il", "ca", "au", "jp", "cn", "ru", "br", "in"]);
var hostOf = (href) => /^[a-z][\w+.-]*:\/\/(?:[^@/?#]*@)?([^/?#:]+)/i.exec(href)?.[1]?.toLowerCase().replace(/^www\./, "");
var shownHost = (label) => label.replace(/[*_~`]/g, "").replace(/[\u3002\uff0e\uff61]/gu, ".").trim().replace(/\.$/, "").replace(/^\/\//, "").replace(/^([a-z][\w+.-]*:\/\/)?[^@/?#\s]*@/i, "$1");
var labelHost = (label) => {
  const m = /^([a-z][\w+.-]*:\/\/)?((?:www\.)?[\p{L}\p{N}-]+(?:\.[\p{L}\p{N}-]+)+)(?::\d+)?(?:[/?#]\S*)?$/iu.exec(shownHost(label));
  const host = m?.[2]?.toLowerCase().replace(/^www\./, "");
  return host && (m[1] || host !== m[2].toLowerCase() || WEB_TLDS.has(host.slice(host.lastIndexOf(".") + 1))) ? host : undefined;
};
var labelHosts = (label) => [label, ...label.split(/\s+/).map((word) => word.replace(/^[(\[<"']+|[)\]>"'.,;:!?]+$/g, ""))].flatMap((part) => labelHost(part) ?? []);
var spoofs = (label, href) => {
  const clean = label.replace(ZERO_WIDTH, "");
  const shown = labelHosts(clean);
  if (shown.length === 0)
    return false;
  const real = hostOf(href) ?? "";
  return clean !== label || shown.some((host) => real !== host && !real.endsWith(`.${host}`));
};
var drawnLink = (n, reach) => {
  const href = reach.fileLinks !== null && /^file:/i.test(n.href) ? fileHref(reach.fileLinks, n.href) : n.href;
  if (!isHyperlink(n.href, reach) || encodedLength(href) > LINK_MAX || hidesFile(reach, n, href) || spoofs(n.text, n.href))
    return { kind: "text", text: plainLink(n.text.replace(ZERO_WIDTH, ""), n.href) };
  if (!reach.hyperlinks && /^file:/i.test(n.href))
    return { kind: "path", text: n.text };
  return href === n.href ? n : { ...n, href };
};
var linksAsPath = (path) => !path.startsWith("/") || /^\/[^/]+\/+[^/]/.test(path.replace(/\.+$/, ""));
var shownPath = (reach, written, href) => {
  if (!reach.fullPaths || /^([a-z]:)?[\\/]/i.test(written))
    return written;
  const tail = /[\\/]$/.test(written) ? "/" : /(?<=[^/.])\.+$/.exec(written)?.[0] ?? "";
  const full = `${hrefPath(reach, href)}${tail}`;
  return /^[a-z]:/i.test(reach.cwd) ? full.replace(/\//g, "\\") : full;
};
var drawnPath = (n, reach) => {
  const href = reach.pathLinks && linksAsPath(n.text) ? pathHref(reach, n.text) : undefined;
  return href === undefined || !opens(reach, href) ? n : { ...n, text: shownPath(reach, n.text, href), href };
};
var drawnCode = (n, reach) => {
  const drawn = isPathSpelling(n.text) ? drawnPath({ kind: "path", text: n.text }, reach) : undefined;
  return drawn?.kind === "path" && drawn.href !== undefined ? { ...n, text: drawn.text, href: drawn.href } : n;
};
var PART = String.raw`[\p{L}\p{N}_@+-]+`;
var NAME = String.raw`\.?${PART}(?:\.${PART})*`;
var LOOSE_PATH = new RegExp(String.raw`(?<![\p{L}\p{N}_/\\.:~@+-])(?:[A-Za-z]:[\\/](?:${NAME}[\\/])*(?:${NAME})?|${NAME}(?:\/${NAME})*\/(?:${NAME})?|${PART}(?:\.${PART})+)(?![\p{L}\p{N}_/\\@+-]|\.[\p{L}\p{N}])`, "gu");
var looseProbe = (reach, spelling) => {
  const drive = /^[a-z]:[\\/]/i.test(spelling);
  if (!drive && !reach.cwd)
    return;
  const href = toolHref(reach, spelling);
  const key = drive ? spelling.replace(/\\/g, "/") : `${slashes(reach.cwd)}/${spelling}`;
  return href === undefined ? undefined : { key: key.replace(/(?<=[^/:])\/+$/, ""), href };
};
var looseSpellings = (text) => [...text.matchAll(LOOSE_PATH)];
var foundProbe = (reach, spelling) => {
  const probe = looseProbe(reach, spelling);
  return probe && reach.found?.has(probe.key) && opens(reach, probe.href) ? probe : undefined;
};
var loosePaths = (n, reach) => {
  const out = [];
  let at = 0;
  for (const m of looseSpellings(n.text)) {
    const probe = foundProbe(reach, m[0]);
    if (!probe)
      continue;
    if (m.index > at)
      out.push({ kind: "text", text: n.text.slice(at, m.index) });
    out.push({ kind: "path", text: shownPath(reach, m[0], probe.href), href: probe.href });
    at = m.index + m[0].length;
  }
  if (at === 0)
    return [n];
  if (at < n.text.length)
    out.push({ kind: "text", text: n.text.slice(at) });
  return out;
};
var looseCode = (n, reach) => {
  const probe = isWholePath(n.text) ? foundProbe(reach, n.text) : undefined;
  return probe ? { ...n, text: shownPath(reach, n.text, probe.href), href: probe.href } : n;
};
var isWholePath = (text) => looseSpellings(text).some((m) => m[0] === text);
var looseNode = (n, reach) => {
  if (n.kind === "text")
    return loosePaths(n, reach);
  return n.kind === "code" ? looseCode(n, reach) : n;
};
var linked = (node, reach) => {
  const n = node.kind === "image" && isWebLink(node.src) ? { kind: "link", text: node.text, href: node.src } : node;
  if (n.kind === "link")
    return drawnLink(n, reach);
  if (n.kind === "path")
    return drawnPath(n, reach);
  if (n.kind === "code")
    return drawnCode(n, reach);
  return "children" in n ? { ...n, children: hyperlinks(n.children, reach) } : n;
};
var hyperlinks = (nodes, reach) => reach.found?.size ? nodes.flatMap((node) => looseNode(linked(node, reach), reach)) : nodes.map((node) => linked(node, reach));
var spelled = new WeakMap;
var hyperlinkBlock = (block, reach) => {
  const drawn = (nodes) => hyperlinks(nodes, reach);
  switch (block.kind) {
    case "heading":
    case "paragraph":
      return { ...block, inline: drawn(block.inline) };
    case "list":
      return { ...block, items: block.items.map((item) => ({ ...item, inline: drawn(item.inline) })) };
    case "table":
      return { ...block, header: block.header.map(drawn), rows: block.rows.map((r) => r.map(drawn)) };
    case "notes":
      return { ...block, notes: block.notes.map((note) => ({ ...note, inline: drawn(note.inline) })) };
    default:
      return block;
  }
};
var hyperlinked = new WeakMap;
var drawable = (block, reach) => {
  const cached = hyperlinked.get(block) ?? {};
  hyperlinked.set(block, cached);
  const key = `${+reach.httpLinks}${+reach.editorLinks}${+reach.obsidianLinks}${+reach.hyperlinks}${+reach.fullPaths}${reach.fileLinks ?? ""}\x00${reach.found?.size ?? 0}${reach.pathLinks ? `\x00${reach.home}\x00${reach.cwd}` : ""}`;
  return cached[key] ??= hyperlinkBlock(block, reach);
};
var heightOf = (blocks, w, style) => blocks.reduce((sum, block, b) => sum + (b ? 1 : 0) + blockHeight(block, w, style), 0);
var blockHeight = (block, w, style) => {
  switch (block.kind) {
    case "heading":
      return 2 * textRows(displayText(block.inline), w - 4) + 2;
    case "paragraph":
      return textRows(displayText(block.inline), w);
    case "list":
      return block.items.reduce((sum, item) => {
        const pad = item.depth * 2 + item.marker.length + 4;
        return sum + textRows(displayText(item.inline), w - pad) + (item.blocks ? heightOf(item.blocks, w - pad, style) + 1 : 0);
      }, textRows(`${"━".repeat(20)} ${block.items.length}/${block.items.length} done`, w));
    case "code":
      return block.lines.reduce((sum, line) => sum + textRows(line, w - 8), 3);
    case "table": {
      const plan = tablePlan(block, style, w, textsOf(style, block));
      if (plan.stack)
        return stackedHeight(block, w);
      const classic = style.tableLayout === "classic" && tableSize(block);
      const widths = classic ? columnWidths(classic.natural, w - 4, 3, classic.words) : plan.widths;
      const tallest = (cells) => Math.max(1, ...widths.map((cw, c) => textRows(displayText(cells[c]), cw)));
      return block.rows.reduce((sum, row) => sum + 1 + tallest(row), 4 + tallest(block.header));
    }
    case "quote":
      return Math.max(1, heightOf(block.blocks, w - 2, style));
    case "alert":
      return 3 + heightOf(block.blocks, w - 4, style);
    case "rule":
      return 1;
    case "notes":
      return block.notes.reduce((sum, note) => sum + textRows(`${note.mark} ${displayText(note.inline)}`, w), 1);
  }
};
var tintLook = (tint) => tint === "italic" ? { italic: true } : tint && tint !== "dim" ? { color: tint } : { dimColor: true };
var wrapInline = (nodes, w) => {
  const text = inlineText(nodes);
  return width(text) <= w && !text.includes(`
`) ? [nodes] : wrapRanges(text, w).map(([a, b]) => sliceInline(nodes, a, b));
};
var mirrored = (style) => style.shape === "mirror";
var heldLtr = (style) => style.shape === "engine" ? { dir: "ltr" } : {};
var artFace = (style) => style.monoFace ? { mono: true } : {};
var heldLabel = (style, label, text) => mirrored(style) && hasRtl(text) ? label.replace(/ $/, LTR_BLANK) : label;
var flows = new Map;
var flowOf = (style, nodes, columns, mark = !(style.inside && mirrored(style))) => style.reorder && containsRtl(nodes) ? remember(flows, `${style.shape}\x00${mark}\x00${columns}\x00${JSON.stringify(nodes)}`, () => flow(nodes, columns, width, style.shape, mark), 2000) : null;
var cellFlow = (style, nodes, held, mark) => held && style.reorder && containsRtl(nodes) ? remember(flows, `held\x00${JSON.stringify(nodes)}`, () => heldCell(nodes), 2000) : flowOf(style, nodes, Infinity, mark);
var noteHover = (style, note) => note === undefined || style.noteKey === undefined ? {} : { hover: { scope: `fn:${style.noteKey}:${note}`, inverse: true } };
var renderInline = (el, style, nodes, keyBase, numberFace = { color: style.theme.number }) => {
  const { Text } = el;
  const t = style.theme;
  return nodes.map((n, i) => {
    const key = `${keyBase}.${i}`;
    switch (n.kind) {
      case "text":
        return /* @__PURE__ */ h(Text, {
          key
        }, n.text);
      case "strong":
        return /* @__PURE__ */ h(Text, {
          key,
          bold: true,
          color: t.strong
        }, renderInline(el, style, n.children, key));
      case "emphasis":
        return /* @__PURE__ */ h(Text, {
          key,
          italic: true,
          color: t.emphasis
        }, renderInline(el, style, n.children, key));
      case "strike":
        return /* @__PURE__ */ h(Text, {
          key,
          strikethrough: true,
          dimColor: true
        }, renderInline(el, style, n.children, key));
      case "code":
        return /* @__PURE__ */ h(Text, {
          key,
          color: t.inlineCode
        }, n.href === undefined ? n.text : /* @__PURE__ */ h(el.Link, {
          href: n.href,
          label: n.text
        }));
      case "math":
        return /* @__PURE__ */ h(Text, {
          key,
          italic: true,
          color: t.emphasis
        }, n.text);
      case "link":
        return n.text === n.href ? /* @__PURE__ */ h(Text, {
          key,
          color: t.link
        }, /* @__PURE__ */ h(el.Link, {
          href: n.href
        })) : /* @__PURE__ */ h(el.Link, {
          key,
          href: n.href
        }, /* @__PURE__ */ h(Text, {
          color: t.link
        }, n.text));
      case "image":
        return /* @__PURE__ */ h(Text, {
          key,
          color: t.link
        }, n.text);
      case "number":
        return /* @__PURE__ */ h(Text, {
          key,
          ...numberFace
        }, n.text);
      case "path":
        return /* @__PURE__ */ h(Text, {
          key,
          color: t.path
        }, n.href === undefined ? n.text : /* @__PURE__ */ h(el.Link, {
          href: n.href,
          label: n.text
        }));
      case "dim":
        return n === ROW_MARK ? /* @__PURE__ */ h(Text, {
          key,
          color: t.rule
        }, n.text) : /* @__PURE__ */ h(Text, {
          key,
          ...tintLook(n.tint)
        }, n.text);
      case "footnote":
        return /* @__PURE__ */ h(Text, {
          key,
          color: t.accent,
          ...noteHover(style, n.note)
        }, n.text);
    }
  });
};
var renderFlow = (el, style, lines, key, props = {}) => {
  const { Text } = el;
  return lines.map((line, i) => /* @__PURE__ */ h(Text, {
    key: `${key}.${i}`,
    ...props
  }, renderInline(el, style, line, `${key}.${i}`)));
};
var marksIn = (nodes, at = 0) => {
  const out = [];
  for (const n of nodes) {
    const length = inlineText([n]).length;
    if (n.kind === "footnote" && n.note !== undefined)
      out.push({ start: at, end: at + length, text: n.text, note: n.note });
    else if ("children" in n)
      out.push(...marksIn(n.children, at));
    at += length;
  }
  return out;
};
var piecesOf = (text, a, b, columns, marks) => {
  if (width(text.slice(a, b)) <= columns)
    return [[a, b]];
  const out = [];
  let start = a;
  let at = a;
  let taken = 0;
  for (const g of graphemes(text.slice(a, b))) {
    const step = width(g);
    if (at > start && taken + step > columns) {
      const cut = marks.find((m) => m.start < at && at < m.end)?.start ?? at;
      if (cut > start) {
        out.push([start, cut]);
        taken = width(text.slice(cut, at));
        start = cut;
      }
    }
    at += g.length;
    taken += step;
  }
  out.push([start, b]);
  return out;
};
var pressInline = (el, style, nodes, columns, key, tip, look = {}, box = {}) => {
  const marks = tip ? marksIn(nodes).flatMap((m) => {
    const press = tip(m.note);
    return press ? [{ ...m, press }] : [];
  }) : [];
  if (!marks.length)
    return null;
  const { Box, Text, Button } = el;
  const run = (a, b) => /* @__PURE__ */ h(Text, {
    key: `${key}.t${a}`,
    ...look
  }, renderInline(el, style, sliceInline(nodes, a, b), `${key}.t${a}`));
  const text = inlineText(nodes);
  const words = [...text.matchAll(/\s*\S+\s*/g)].flatMap((m) => piecesOf(text, m.index, m.index + m[0].length, Math.max(1, columns), marks));
  return /* @__PURE__ */ h(Box, {
    key,
    flexDirection: "row",
    flexWrap: "wrap",
    ...box
  }, words.map(([a, b]) => {
    const inside = marks.filter((m) => m.start >= a && m.end <= b);
    if (!inside.length)
      return run(a, b);
    const parts = [];
    let at = a;
    for (const m of inside) {
      if (m.start > at)
        parts.push(run(at, m.start));
      parts.push(/* @__PURE__ */ h(Button, {
        key: `${key}.n${m.start}`,
        plain: true,
        ...noteHover(style, m.note),
        onPress: m.press
      }, /* @__PURE__ */ h(Text, {
        color: style.theme.accent,
        bold: look.bold
      }, m.text)));
      at = m.end;
    }
    if (at < b)
      parts.push(run(at, b));
    return /* @__PURE__ */ h(Box, {
      key: `${key}.w${a}`,
      flexDirection: "row",
      flexShrink: 0
    }, parts);
  }));
};
var PRISM_COLORS = {
  comment: "codeComment",
  prolog: "codeComment",
  doctype: "codeComment",
  cdata: "codeComment",
  string: "codeString",
  char: "codeString",
  "template-string": "codeString",
  "attr-value": "codeString",
  url: "codeString",
  number: "number",
  boolean: "number",
  constant: "number",
  symbol: "number",
  inserted: "number",
  keyword: "codeFlag",
  important: "codeFlag",
  atrule: "codeFlag",
  rule: "codeFlag",
  deleted: "codeFlag",
  function: "codeCommand",
  "class-name": "codeCommand",
  builtin: "codeCommand",
  key: "codeCommand",
  selector: "codeCommand",
  property: "link",
  tag: "link",
  "attr-name": "emphasis",
  variable: "emphasis",
  regex: "path"
};
var shownCode = (text, style, room, command = false) => style.reorder ? codeVisual(text, style.shape, room, width, command) : text;
var flatten3 = (tokens, style, color, italic = false) => tokens.flatMap((token) => {
  if (typeof token === "string")
    return [{ text: token, color, italic }];
  const names = [token.type, ...Array.isArray(token.alias) ? token.alias : token.alias ? [token.alias] : []];
  const slot = names.map((n) => PRISM_COLORS[n]).find(Boolean);
  const inner = Array.isArray(token.content) ? token.content : [token.type === "comment" && typeof token.content === "string" && style.reorder ? commentVisual(token.content, style.shape) : token.content];
  return flatten3(inner, style, slot ? style.theme[slot] : color, italic || token.type === "comment");
});
var KEPT_CHARS = 1e6;
var keptTotals = new WeakMap;
var keptChars = (cache) => {
  const known = keptTotals.get(cache);
  if (known?.size === cache.size)
    return known.chars;
  let chars = 0;
  for (const key of cache.keys())
    chars += key.length;
  return chars;
};
var remember = (cache, key, make, limit = 200) => {
  const hit = cache.get(key);
  if (hit !== undefined) {
    cache.delete(key);
    cache.set(key, hit);
    return hit;
  }
  const value = make();
  let chars = keptChars(cache) + (cache.has(key) ? 0 : key.length);
  cache.set(key, value);
  for (const old of cache.keys()) {
    if (cache.size <= limit && (chars <= KEPT_CHARS || old === key))
      break;
    chars -= old.length;
    cache.delete(old);
  }
  keptTotals.set(cache, { size: cache.size, chars });
  return value;
};
var highlighted = new WeakMap;
var grammarFor = (lang) => {
  const name = lang.toLowerCase();
  const grammar = Object.hasOwn(languages, name) ? languages[name] : undefined;
  return grammar !== null && typeof grammar === "object" ? grammar : undefined;
};
var shownSegment = (seg, piece, style, room) => ({ ...seg, text: seg.italic ? piece : shownCode(piece, style, room) });
var LONG_WORD = 1000;
var hasLongWord = (code) => code.split(/[^$\w\xA0-\uFFFF]/).some((word) => word.length > LONG_WORD);
var segmentRows = (style, lines, lang, room, shown = lines.length, isOpen = false) => {
  const grammar = grammarFor(lang);
  if (!grammar)
    return null;
  const code = (isOpen ? lines.slice(0, shown) : lines).join(`
`);
  const cache = highlighted.get(style.theme) ?? new Map;
  highlighted.set(style.theme, cache);
  return remember(cache, `${style.reorder ? style.shape : ""}\x00${room ?? ""}\x00${lang}\x00${shown}\x00${code}`, () => hasLongWord(code) ? null : tokenRows(style, code, grammar, shown, room));
};
var tokenRows = (style, code, grammar, shown, room) => {
  const out = [[]];
  for (const seg of flatten3(tokenize(code, grammar), style)) {
    for (const [i, piece] of seg.text.split(`
`).entries()) {
      if (i > 0 && out.push([]) > shown)
        return keptRows(style, out.slice(0, shown));
      if (piece)
        out[out.length - 1].push(shownSegment(seg, piece, style, room));
    }
  }
  return keptRows(style, out);
};
var keptRows = (style, rows) => style.reorder ? rows : rows.map(mergeRuns);
var mergeRuns = (row) => row.reduce((runs, seg) => {
  const last = runs[runs.length - 1];
  if (last && last.color === seg.color && last.italic === seg.italic)
    runs[runs.length - 1] = { ...last, text: last.text + seg.text };
  else
    runs.push(seg);
  return runs;
}, []);
var highlightBlock = ({ Text }, style, lines, lang, key, room, shown, isOpen) => {
  const rows = segmentRows(style, lines, lang, room, shown, isOpen);
  if (!rows)
    return null;
  return rows.map((row, r) => /* @__PURE__ */ h(Text, {
    key: `${key}.${r}`,
    color: style.theme.codeText
  }, row.length ? row.map((s, i) => /* @__PURE__ */ h(Text, {
    key: `${key}.${r}.${i}`,
    color: s.color,
    italic: s.italic
  }, s.text)) : " "));
};
var gutterOf = (lines, numbered) => numbered ? String(lines.length).length + 2 : 0;
var heldSegments = (style, lines, lang, shown, isOpen) => {
  const plain = plainBlock(lang, lines);
  return (isShellLang(lang) ? lines.slice(0, shown).map((line) => shellLine(style, line, plain)) : segmentRows(style, lines, lang, undefined, shown, isOpen)) ?? lines.slice(0, shown).map((text) => text ? [{ text, italic: false }] : []);
};
var heldCode = (el, style, lines, shown, lang, gutter, room, key, isOpen) => heldSegments(style, lines, lang, shown, isOpen).flatMap((segs, i) => visualRows(tabbed(wordPieces(segs, null)), room).map((part, k) => /* @__PURE__ */ h(el.Box, {
  key: `${key}.h${i}.${k}`,
  flexDirection: "row"
}, numberedLine(el, style, `  ${gutter ? k ? " ".repeat(gutter + 2) : `${String(i + 1).padStart(gutter)}  ` : ""}`, part, `${key}.h${i}.${k}`))));
var figureFallbackLines = (block) => isFigureLang(block.lang) ? block.lines.map(figureText) : block.lines;
var codeRows = (el, style, lines, shown, lang, numbered, room, key, isOpen) => {
  if (style.nativeCode)
    return [/* @__PURE__ */ h(el.Code, {
      key: "code",
      source: lines.slice(0, shown).join(`
`) || " ",
      ...lang ? { language: lang } : {},
      ...numbered ? { startLine: 1 } : {}
    })];
  const plain = plainBlock(lang, lines);
  if (style.shape === "engine" && !plain && !isShellLang(lang) && Object.keys(grammarFor(lang) ?? {}).length === 0) {
    return lines.slice(0, shown).map((line, i) => {
      const text = BOX_DRAWING.test(line) ? null : engineProse(line);
      return text === null ? /* @__PURE__ */ h(el.Text, {
        key: `${key}.ltr${i}`,
        ...heldLtr(style)
      }, codeLine(el, style, line, lang, `${key}.${i}`, room)) : /* @__PURE__ */ h(el.Text, {
        key: `${key}.${i}`,
        color: style.theme.codeText
      }, text);
    });
  }
  const rows = (isShellLang(lang) ? null : highlightBlock(el, style, lines, lang, key, room, shown, isOpen)) ?? lines.slice(0, shown).map((line, i) => codeLine(el, style, line, lang, `${key}.${i}`, room, plain));
  return style.shape === "engine" ? rows.map((row, i) => /* @__PURE__ */ h(el.Text, {
    key: `${key}.ltr${i}`,
    ...heldLtr(style)
  }, row)) : rows;
};
var codeBody = (el, style, rows, gutter, held, more) => {
  const { Box, Text } = el;
  return /* @__PURE__ */ h(Box, {
    flexDirection: "column",
    paddingLeft: held ? 0 : 2
  }, held || !gutter || style.nativeCode ? rows : rows.map((row, i) => row.type === "Text" ? /* @__PURE__ */ h(Box, {
    key: `n${i}`,
    flexDirection: "row"
  }, /* @__PURE__ */ h(Text, {
    color: style.theme.codeComment,
    dimColor: true
  }, `${String(i + 1).padStart(gutter)}  `), row) : row), held && more ? /* @__PURE__ */ h(Box, {
    paddingLeft: 2
  }, more) : more);
};
var codeShell = (style) => {
  if (style.nativeCode || style.codeStyle === "plain")
    return { props: {}, width: 0 };
  const fill = style.codeStyle === "framed" ? undefined : style.theme.codeFill ?? previewBand(style.theme, style.background);
  const framed = style.codeStyle !== "filled" || !fill;
  return {
    props: { paddingX: 1, ...framed ? { borderStyle: "round", borderColor: style.theme.codeBorder ?? style.theme.rule } : {}, ...fill ? { backgroundColor: fill } : {} },
    width: framed ? 4 : 2
  };
};
var isShellLang = (lang) => lang === "" || /^(sh|bash|zsh|shell|console|fish|powershell|ps1)$/i.test(lang);
var BOX_DRAWING = /[\u2500-\u257F]/;
var plainBlock = (lang, lines) => lang === "" && lines.some((line) => BOX_DRAWING.test(line));
var SHELL_COMMENT = /^\s*#/;
var codeLine = (el, style, line, lang, key, room, plain = false) => {
  const { Text } = el;
  const t = style.theme;
  const isShell = isShellLang(lang);
  if (plain || BOX_DRAWING.test(line))
    return /* @__PURE__ */ h(Text, {
      key,
      color: t.codeText
    }, line || " ");
  const comment = style.reorder ? commentTail(line, style.shape) : null;
  if (comment) {
    return /* @__PURE__ */ h(Text, {
      key,
      color: t.codeText
    }, comment.head ? codeLine(el, style, comment.head, lang, `${key}.h`) : null, /* @__PURE__ */ h(Text, {
      color: t.codeComment
    }, comment.marker + comment.tail));
  }
  if (!isShell)
    return /* @__PURE__ */ h(Text, {
      key,
      color: t.codeText
    }, shownCode(line, style, room) || " ");
  if (SHELL_COMMENT.test(line))
    return /* @__PURE__ */ h(Text, {
      key,
      color: t.codeComment
    }, line);
  return /* @__PURE__ */ h(Text, {
    key,
    color: t.codeText
  }, shellSegments(style, line, room).map((s, i) => /* @__PURE__ */ h(Text, {
    key: `${key}.${i}`,
    color: s.color
  }, s.text)));
};
var shellLine = (style, line, plain = false) => {
  if (!line)
    return [];
  if (plain || BOX_DRAWING.test(line))
    return [{ text: line, color: style.theme.codeText, italic: false }];
  if (SHELL_COMMENT.test(line))
    return [{ text: line, color: style.theme.codeComment, italic: false }];
  return shellSegments(style, line);
};
var shellSegments = (style, line, room) => {
  const t = style.theme;
  let seenCommand = false;
  const colorOf = (p) => {
    if (/^\s+$/.test(p))
      return;
    if (/^["']/.test(p))
      return t.codeString;
    if (/^--?[\w-]/.test(p))
      return t.codeFlag;
    if (!seenCommand && !/^[$>|&;]+$/.test(p)) {
      seenCommand = true;
      return t.codeCommand;
    }
    if (/^(\||&&|;|\|\|)$/.test(p))
      seenCommand = false;
    return;
  };
  return shownCode(line, style, room, true).split(/("[^"]*"|'[^']*'|\s+)/).filter((p) => p !== "").map((text) => ({ text, color: colorOf(text), italic: false }));
};
var tableCells = (block) => [...block.header, ...block.rows.flat()];
var mostlyRtl = (style, lines) => lines.filter((line) => flowOf(style, line, Infinity)?.base === "R").length * 2 > lines.length;
var isRtlTable = (style, block) => mostlyRtl(style, tableCells(block).filter((cell) => displayText(cell).trim() !== ""));
var ART_WIDTH = 100;
var cellText = (style) => style.hyperlinks ? inlineText : displayText;
var tableSize = (block, shown = displayText) => {
  const cells = [block.header, ...block.rows].map((r) => block.header.map((_, c) => shown(r[c])));
  const column = (measure) => block.header.map((_, c) => Math.max(...cells.map((r) => measure(r[c]))));
  return { natural: column(widestLine), words: column(longestWord) };
};
var own = (face) => Object.fromEntries(Object.entries(face).filter(([, v]) => v !== undefined));
var numberPaint = (face, header, t) => header || face.color === undefined || face.color === t.tableText ? { color: t.number } : {};
var INLINE_FACE = {
  strong: (t) => ({ color: t.strong, bold: true }),
  emphasis: (t) => ({ color: t.emphasis, italic: true }),
  math: (t) => ({ color: t.emphasis, italic: true }),
  code: (t) => ({ color: t.inlineCode }),
  link: (t) => ({ color: t.link }),
  image: (t) => ({ color: t.link }),
  number: (t) => ({ color: t.number }),
  path: (t) => ({ color: t.path }),
  footnote: (t) => ({ color: t.accent })
};
var cellInks = (t, nodes, face) => nodes.flatMap((n) => {
  const inner = { ...face, ...own(INLINE_FACE[n.kind]?.(t) ?? {}) };
  return "children" in n ? cellInks(t, n.children, inner) : Array(displayText([n]).length).fill(inner);
});
var blank = (n) => Array(n).fill(undefined);
var glyphInks = (piece, from, paint) => {
  let at = from;
  return graphemes(piece).flatMap((g) => {
    const ink = paint[at];
    at += g.length;
    return cells(g).map(() => ink);
  });
};
var placed = (piece, w, align) => {
  const room = Math.max(0, w - width(piece));
  const left = align === "right" ? room : align === "center" ? Math.floor(room / 2) : 0;
  return { left, right: room - left };
};
var tablePicture = (block, screen, t = {}) => {
  const rows = [block.header, ...block.rows].map((r) => block.header.map((_, c) => r[c]));
  const texts = rows.map((r) => r.map(displayText));
  const { natural, words } = tableSize(block);
  const widths = columnWidths(natural, ART_WIDTH - 4, 3, words);
  const rule = own({ color: t.tableRule, dim: !t.tableRule || undefined });
  const header = own({ color: t.tableHeader, bold: screen || undefined });
  const lines = [];
  const inks = [];
  const line = (l, m, r, fill = "─") => {
    const text = l + widths.map((w) => fill.repeat(w + 2)).join(m) + r;
    lines.push(text);
    inks.push(cells(text).map(() => rule));
  };
  const alignOf = (i, c) => i === 0 && !screen ? "center" : block.align[c];
  const paintOf = (i, c) => i === 0 ? Array(texts[i][c].length).fill(header) : cellInks(t, rows[i][c], own({ color: t.tableText }));
  const row = (i) => {
    const paints = texts[i].map((_, c) => paintOf(i, c));
    const pieces = texts[i].map((text, c) => wrapRanges(text, widths[c]));
    for (let k = 0;k < Math.max(...pieces.map((p) => p.length)); k++) {
      const parts = pieces.map((p, c) => {
        const [a, b] = p[k] ?? [0, 0];
        const piece = texts[i][c].slice(a, b);
        const { left, right } = placed(piece, widths[c], alignOf(i, c));
        return { text: ` ${" ".repeat(left)}${piece}${" ".repeat(right)} │`, ink: [...blank(left + 1), ...glyphInks(piece, a, paints[c]), ...blank(right + 1), rule] };
      });
      lines.push(`│${parts.map((part) => part.text).join("")}`);
      inks.push([rule, ...parts.flatMap((part) => part.ink)]);
    }
  };
  line("┌", "┬", "┐");
  row(0);
  for (let i = 1;i < rows.length; i++) {
    if (i === 1 && screen)
      line("╞", "╪", "╡", "═");
    else
      line("├", "┼", "┤");
    row(i);
  }
  line("└", "┴", "┘");
  return { text: lines.join(`
`), inks };
};
var tableGrid = (block) => tablePicture(block, false).text;
var tableArt = (block) => ["```", tableGrid(block), "```"].join(`
`);
var rightToLeft2 = (block) => {
  const flip = (row, blank) => block.header.map((_, c) => row[c] ?? blank).reverse();
  return { ...block, header: flip(block.header, []), rows: block.rows.map((row) => flip(row, [])), align: flip(block.align, "left") };
};
var tableArts = (block, t, rtl) => {
  let picture;
  const drawn = () => picture ??= tablePicture(rtl ? rightToLeft2(block) : block, true, t);
  return { art: () => tableArt(rtl ? rightToLeft2(block) : block), grid: () => drawn().text, hues: () => drawn().inks };
};
var artsOf = (drawn, block, t, rtl) => drawn?.art !== undefined ? { art: drawn.art, grid: drawn.art, hues: drawn.hues } : block.kind === "table" ? tableArts(block, t, rtl) : {};
var columnRoom = (box, columns) => box ? columns - 4 : columns;
var tableMinimums = (natural, words) => natural.map((w, c) => Math.min(w, Math.max(1, words[c] ?? 1)));
var textsOf = (style, block) => style.reorder && style.shape === "inverse" && !style.gridFace && isRtlTable(style, block);
var tablePlan = (block, style, columns, texts) => {
  const box = style.tableStyle === "box";
  const gap = box ? 0 : style.tableStyle === "grid" ? 3 : 2;
  const sizingGap = box || style.tableStyle === "grid" ? 3 : 2;
  const { natural, words } = tableSize(block, cellText(style));
  const room = columnRoom(box, columns);
  const minimum = tableMinimums(natural, words);
  const spread = minimum.reduce((a, b) => a + b, sizingGap * Math.max(0, minimum.length - 1));
  if (natural.length > 0 && !texts && !style.gridFace && (style.tableLayout === "stacked" || style.tableLayout === "auto" && spread > room)) {
    return { stack: true, box, gap, natural, words, widths: [] };
  }
  const widths = style.tableLayout === "compact" && !style.gridFace ? columnWidths(natural, Math.min(room, spread), sizingGap, words) : columnWidths(natural, room, sizingGap, words);
  return { stack: false, box, gap, natural, words, widths };
};
var stackedPlan = (header, columns) => {
  const widest = header.reduce((a, cell) => Math.max(a, width(displayText(cell))), 0);
  const labelW = Math.min(Math.max(widest, 1), Math.max(1, Math.floor(columns / 3)));
  return { labelW, room: Math.max(1, columns - labelW - 1) };
};
var stackedHeight = (block, columns) => {
  const { labelW, room } = stackedPlan(block.header, columns);
  const pair = (cells) => Math.max(1, ...block.header.map((h2, c) => Math.max(textRows(displayText(h2), labelW), textRows(displayText(cells[c]), room))));
  return Math.max(1, block.rows.reduce((sum, r) => sum + pair(r), Math.max(0, block.rows.length - 1)));
};
var padTo = (runs, w) => [...runs, { kind: "text", text: " ".repeat(Math.max(0, w - width(inlineText(runs)))) }];
var stackedTable = (el, style, block, columns, key, tip) => {
  const { Box, Text } = el;
  const t = style.theme;
  const { labelW, room } = stackedPlan(block.header, columns);
  const separators = style.tableStyle !== "minimal" && block.rows.length > 0;
  const pairLine = (labels, values, c, i, k) => /* @__PURE__ */ h(Box, {
    key: `${k}.${c}.${i}`,
    flexDirection: "row"
  }, /* @__PURE__ */ h(Text, {
    bold: true,
    color: t.tableHeader
  }, labels[i] ? inlineText(padTo(labels[i], labelW)) : " ".repeat(labelW)), /* @__PURE__ */ h(Text, null, " ", values[i] ? pressInline(el, style, values[i], room, `${k}.${c}.v${i}`, tip) ?? renderInline(el, style, values[i], `${k}.${c}.v${i}`) : ""));
  const record = (cells, i) => {
    const k = `${key}.r${i}`;
    return block.header.flatMap((h2, c) => {
      const labels = wrapInline(headerRuns(h2), labelW);
      const values = wrapInline(cells[c], room);
      return Array.from({ length: Math.max(1, Math.max(labels.length, values.length)) }, (_, l) => pairLine(labels, values, c, l, k));
    });
  };
  const lines = block.rows.flatMap((r, i) => [
    ...record(r, i),
    ...separators && i < block.rows.length - 1 ? [/* @__PURE__ */ h(Text, {
      key: `${key}.s${i}`,
      color: t.tableRule,
      dimColor: !t.tableRule
    }, "─".repeat(columns))] : []
  ]);
  return /* @__PURE__ */ h(Box, {
    key,
    flexDirection: "column"
  }, lines);
};
var clip = ({ Box }, w, drawn, key) => /* @__PURE__ */ h(Box, {
  key,
  flexDirection: "column",
  minWidth: w
}, /* @__PURE__ */ h(Box, {
  height: 0,
  flexGrow: 1,
  overflow: "hidden"
}, drawn));
var HAIRLINE = 0.06;
var WALL_WIDTH = 0.12;
var ruleInk = (style) => style.theme.tableRule ?? "gray";
var thematicBreak = ({ Box, Text }, style, columns, key) => {
  const length = Math.max(8, Math.min(columns, 80));
  if (!style.gridFace)
    return /* @__PURE__ */ h(Text, {
      key,
      color: style.theme.rule,
      dimColor: !style.theme.rule
    }, "─".repeat(length));
  return /* @__PURE__ */ h(Box, {
    key,
    flexDirection: "row",
    height: 1,
    alignItems: "center"
  }, /* @__PURE__ */ h(Box, {
    width: length,
    flexShrink: 1,
    minWidth: 0,
    height: HAIRLINE,
    backgroundColor: style.theme.rule ?? "gray"
  }));
};
var percentShares = (widths) => {
  const total = widths.reduce((sum, w) => sum + w, 0) || 1;
  const exact = widths.map((w) => 100 * w / total);
  const shares = exact.map(Math.floor);
  const left = 100 - shares.reduce((sum, n) => sum + n, 0);
  exact.map((x, i) => ({ i, rest: x - shares[i] })).sort((a, b) => b.rest - a.rest).slice(0, left).forEach(({ i }) => shares[i]++);
  return shares;
};
var tableColumn = (style, w, share, word) => style.gridFace ? { width: `${share}%`, flexShrink: 1, minWidth: Math.min(word, w) } : { width: w, flexShrink: 0 };
var tableRuleRun = ({ Box, Text }, style, w, share, word, char, heavy, key) => {
  if (!style.gridFace)
    return /* @__PURE__ */ h(Text, {
      key,
      color: style.theme.tableRule,
      dimColor: !heavy && !style.theme.tableRule
    }, char.repeat(w));
  return /* @__PURE__ */ h(Box, {
    key,
    ...tableColumn(style, w, share, word),
    height: char === "━" ? 2 * HAIRLINE : HAIRLINE,
    backgroundColor: ruleInk(style)
  });
};
var tableRoot = (style, flip) => flip ? { alignSelf: "flex-end" } : style.gridFace ? { alignSelf: "flex-start" } : {};
var laidLine = (style) => style.gridFace ? { flexWrap: "nowrap" } : {};
var laidRuleSpace = (style) => style.gridFace ? { marginY: 1, ...laidLine(style) } : {};
var laidCell = (style, box) => style.gridFace ? { alignItems: "flex-start", ...box ? { paddingY: 1 } : {} } : {};
var laidEdge = ({ Box }, style, key, double) => {
  const line = (k) => /* @__PURE__ */ h(Box, {
    key: k,
    height: HAIRLINE,
    flexShrink: 0,
    backgroundColor: ruleInk(style)
  });
  if (!double)
    return line(key);
  return /* @__PURE__ */ h(Box, {
    key,
    flexDirection: "column",
    justifyContent: "space-between",
    height: 0.3,
    flexShrink: 0
  }, line(`${key}.a`), line(`${key}.b`));
};
var isBlank = (ch) => ch === " " || ch === LTR_BLANK;
var laidWall = ({ Box }, style) => (key, text) => /* @__PURE__ */ h(Box, {
  key,
  width: WALL_WIDTH,
  flexShrink: 0,
  backgroundColor: ruleInk(style),
  ...isBlank(text[0]) ? { marginLeft: 1 } : {},
  ...isBlank(text[text.length - 1]) ? { marginRight: 1 } : {}
});
var drawsTextRows = (style, rtl) => rtl && style.shape === "inverse" && !style.gridFace;
var tableEdges = (style, block, rtl, mirror) => {
  const held = !rtl && mirrored(style) && tableCells(block).some(containsRtl);
  return {
    opening: mirror ? ROW_MARK_TEXT : held ? LTR_BLANK : "",
    wall: (text) => mirror ? text.replace("│", WALL) : held ? text.replace(/ $/, LTR_BLANK) : text,
    held,
    marked: !mirror && !held
  };
};
var heavyBetween = (style, buckets, group, i) => statusHeavy(style.statusMatrix, buckets, i) || groupHeavy(style.groupTable, group, i);
var renderTable = (el, style, block, columns, key, rtl, tip) => {
  const { Box, Text } = el;
  const t = style.theme;
  const group = groupOf(block, style.groupTable, style.statusMatrix === "group");
  const drawn = { ...block, rows: groupRows(block, group, style.groupTable) };
  const texts = textsOf(style, drawn);
  const plan = tablePlan(drawn, style, columns, texts);
  const shown = cellText(style);
  const status = statusOf(block, style.statusMatrix, plan.stack && !texts);
  const layout = statusRows(drawn, status, style.statusMatrix);
  const { natural, words, widths, box, gap } = plan;
  if (plan.stack)
    return stackedTable(el, style, block, columns, key, tip);
  const test = testReport(el, t, block, style.testMatrix, `${key}.t`);
  const foot = test ? undefined : statusFooter(el, t, status, style.statusMatrix, `${key}.f`);
  const bench = benchOf(block, style.benchTable);
  const spark = benchSpark(el, t, block, bench, style.benchTable, `${key}.s`);
  const schema = schemaOf(block, style.schemaTable);
  const api = apiOf(block, style.apiTable);
  const compare = compareOf(block, style.compareTable);
  const kv = kvOf(block, style.kvTable);
  const rowAt = compare || kv || group ? new Map(drawn.rows.map((cells, r) => [cells, r])) : undefined;
  const look = (at) => (c, cell, plain = {}) => groupLook(t, group, at, c, statusLook(t, status, c, cell, benchLook(t, bench, c, cell, schemaLook(t, schema, c, cell, compareLook(t, compare, at, c, cell, apiLook(t, api, c, cell, kvLook(t, kv, at, c, cell, plain)))))));
  const shares = percentShares(widths);
  const order = natural.map((_, c) => c);
  const mirror = rtl && mirrored(style);
  const flip = rtl && !mirror;
  const { opening, wall, held, marked } = tableEdges(style, block, rtl, mirror);
  if (flip)
    order.reverse();
  const lead = (k) => opening ? /* @__PURE__ */ h(Text, {
    key: `${k}.m`,
    color: t.rule
  }, opening) : null;
  const columnGap = held ? 0 : gap;
  const spacer = (k) => held ? /* @__PURE__ */ h(Text, {
    key: k
  }, LTR_BLANK + " ".repeat(gap - 1)) : null;
  const ruleChar = style.tableStyle === "grid" ? "━" : "─";
  const justify = (c) => block.align[c] === "right" ? "flex-end" : block.align[c] === "center" ? "center" : "flex-start";
  const rule = (k, heavy) => /* @__PURE__ */ h(Box, {
    key: k,
    flexDirection: "row",
    columnGap,
    ...laidRuleSpace(style)
  }, lead(k), order.map((c, i) => [
    i > 0 && spacer(`${k}.${c}g`),
    tableRuleRun(el, style, widths[c], shares[c], words[c], heavy ? ruleChar : "─", heavy, `${k}.${c}`)
  ]));
  const bar = (k, text, lines = 1) => /* @__PURE__ */ h(Text, {
    key: k,
    color: t.tableRule,
    dimColor: !t.tableRule
  }, Array.from({ length: lines }, () => text).join(`
`));
  const clipped = (lines) => (k, text) => clip(el, width(text), bar(`${k}.b`, text, lines), k);
  const edge = (k, [left, fill, mid, right]) => style.gridFace ? laidEdge(el, style, k, fill === "═") : bar(k, (mirror ? WALL : left) + order.map((c) => fill.repeat(widths[c] + 2)).join(mid) + (mirror ? WALL : right));
  const terminalRow = (cells, k, isHeader) => {
    const parts = box ? [{ kind: "dim", text: "│ " }] : [];
    order.forEach((c, i) => {
      if (i > 0)
        parts.push(box ? { kind: "dim", text: " │ " } : { kind: "text", text: " ".repeat(gap) });
      const cell = flowOf({ ...style, shape: "visual" }, cells[c], Infinity);
      const content = cell ? cell.lines[0] : cells[c];
      const pad = Math.max(0, widths[c] - width(inlineText(content)));
      const side = cell?.base === "R" && block.align[c] !== "center" ? "flex-end" : justify(c);
      const before = side === "flex-end" ? pad : side === "center" ? Math.floor(pad / 2) : 0;
      parts.push({ kind: "text", text: " ".repeat(before) }, ...isHeader ? [{ kind: "strong", children: content }] : content, { kind: "text", text: " ".repeat(pad - before) });
    });
    if (box)
      parts.push({ kind: "dim", text: " │" });
    return /* @__PURE__ */ h(Text, {
      key: k
    }, renderInline(el, style, terminalLine(parts), k));
  };
  const row = (cells, k, isHeader, border = bar, at) => drawsTextRows(style, rtl) ? terminalRow(cells, k, isHeader) : /* @__PURE__ */ h(Box, {
    key: k,
    flexDirection: "row",
    columnGap,
    alignItems: "stretch",
    ...laidLine(style)
  }, !box && lead(k), box && border(`${k}.l`, wall("│ ")), order.map((c, i) => {
    const w = widths[c];
    const cell = cellFlow(style, cells[c], held, marked);
    const content = cell ? cell.lines[0] : cells[c];
    const side = mirror ? block.align[c] === "center" ? "center" : "flex-start" : cell?.base === "R" && block.align[c] !== "center" ? "flex-end" : justify(c);
    const runs = isHeader ? headerRuns(content) : content;
    const face = isHeader ? { bold: true, color: t.tableHeader } : look(at)(c, cells[c], own({ color: t.tableText }));
    const numberFace = numberPaint(face, isHeader, t);
    const cellBox = /* @__PURE__ */ h(Box, {
      key: `${k}.${c}`,
      ...tableColumn(style, w, shares[c], words[c]),
      ...laidCell(style, box),
      justifyContent: side
    }, pressInline(el, style, runs, w, `${k}.${c}.p`, tip, face, { justifyContent: side }) ?? (isHeader ? /* @__PURE__ */ h(Text, {
      bold: true,
      color: t.tableHeader
    }, runs.some((n) => n.kind === "footnote") ? renderInline(el, style, runs, `${k}.${c}`) : inlineText(runs)) : mirror && inlineText(content).trim() === "" ? /* @__PURE__ */ h(Text, null, " ".repeat(w)) : /* @__PURE__ */ h(Text, {
      ...face
    }, renderInline(el, style, content, `${k}.${c}`, numberFace))));
    return [i > 0 && (box ? border(`${k}.${c}s`, wall(" │ ")) : spacer(`${k}.${c}g`)), cellBox];
  }), box && border(`${k}.r`, wall(" │")));
  const wrappedRow = (cells, k, isHeader, at) => {
    if (style.gridFace)
      return [row(cells, k, isHeader, laidWall(el, style), at)];
    if (!isHeader && cells.some(hasLink))
      return [row(cells, k, isHeader, clipped(Math.max(1, ...widths.map((w, c) => mostLines(shown(cells[c]), w)))), at)];
    const wrapped = widths.map((w, c) => {
      const content = cells[c];
      if (natural[c] <= w && !inlineText(content).includes(`
`))
        return [content];
      return wrapInline(isHeader ? headerRuns(content) : content, w);
    });
    return Array.from({ length: Math.max(...wrapped.map((l) => l.length)) }, (_, i) => row(wrapped.map((l) => l[i] ?? []), `${k}.${i}`, isHeader, undefined, at));
  };
  if (box) {
    const lines = [edge(`${key}.t`, "┌─┬┐"), ...wrappedRow(drawn.header, `${key}.h`, true), edge(`${key}.hr`, "╞═╪╡")];
    layout.rows.forEach((r, i) => {
      if (i > 0)
        lines.push(edge(`${key}.r${i}r`, groupEdge(style.groupTable, group, i, statusEdge(style.statusMatrix, layout.buckets, i - 1, "├─┼┤", "╞═╪╡"), "╞═╪╡")));
      lines.push(...wrappedRow(r, `${key}.r${i}`, false, rowAt?.get(r)));
    });
    lines.push(edge(`${key}.b`, "└─┴┘"));
    return /* @__PURE__ */ h(Box, {
      key,
      flexDirection: "column",
      ...tableRoot(style, flip)
    }, lines, foot, test, spark);
  }
  const body = [row(drawn.header, `${key}.h`, true), rule(`${key}.hr`, true)];
  layout.rows.forEach((r, i) => {
    body.push(row(r, `${key}.r${i}`, false, undefined, rowAt?.get(r)));
    if (style.tableStyle !== "minimal" && i < layout.rows.length - 1)
      body.push(rule(`${key}.r${i}r`, heavyBetween(style, layout.buckets, group, i)));
  });
  return /* @__PURE__ */ h(Box, {
    key,
    flexDirection: "column",
    ...tableRoot(style, flip)
  }, body, foot, test, spark);
};
var renderHeading = (el, style, block, key) => {
  const rtl = flowOf(style, block.inline, Infinity);
  if (!rtl)
    return drawHeading(el, style, block, block.inline, key);
  if (rtl.base === "R" && mirrored(style) && style.headingStyle === "banner" && block.level <= 2)
    return mirroredBanner(el, style, block.level, rtl.lines[0], key);
  const heading = drawHeading(el, style, block, rtl.lines[0], key);
  return rtl.base === "R" && !mirrored(style) ? /* @__PURE__ */ h(el.Box, {
    key,
    alignSelf: "flex-end"
  }, heading) : heading;
};
var mirroredBanner = (el, style, level, inline, key) => {
  const { Box, Text } = el;
  const color = style.theme.heading;
  const text = /* @__PURE__ */ h(Text, {
    key: `${key}.h`,
    bold: true,
    underline: level === 2,
    color
  }, level === 1 ? `${WALL} ` : "", renderInline(el, style, inline, key), level === 1 ? ` ${WALL}` : "");
  if (level === 2)
    return text;
  const edge = (k) => /* @__PURE__ */ h(Text, {
    key: k,
    color
  }, WALL + "━".repeat(width(inlineText(inline)) + 2) + WALL);
  return /* @__PURE__ */ h(Box, {
    key,
    flexDirection: "column"
  }, edge(`${key}.t`), text, edge(`${key}.b`));
};
var bannerRule = ({ Box, Text }, style, color, label) => style.gridFace ? /* @__PURE__ */ h(Box, {
  flexDirection: "row",
  height: 0.5,
  alignItems: "center"
}, /* @__PURE__ */ h(Box, {
  width: 0,
  flexGrow: 1,
  height: 2 * HAIRLINE,
  backgroundColor: color ?? "gray"
})) : /* @__PURE__ */ h(Text, {
  color
}, "━".repeat(width(label)));
var drawHeading = (el, style, block, inline, key) => {
  const { Box, Text } = el;
  const t = style.theme;
  const color = block.level <= 2 ? t.heading : t.accent ?? t.heading;
  const label = inlineText(inline);
  switch (style.headingStyle) {
    case "uppercase":
      return /* @__PURE__ */ h(Text, {
        key,
        bold: true,
        color
      }, block.level === 1 ? label.toUpperCase() : label);
    case "underline":
      return /* @__PURE__ */ h(Text, {
        key,
        bold: true,
        underline: block.level <= 2,
        color
      }, label);
    case "banner":
      if (block.level === 1)
        return /* @__PURE__ */ h(Box, {
          key,
          alignSelf: "flex-start",
          borderStyle: "bold",
          borderColor: color,
          paddingX: 1
        }, /* @__PURE__ */ h(Text, {
          bold: true,
          color
        }, renderInline(el, style, inline, key)));
      return block.level === 2 ? /* @__PURE__ */ h(Box, {
        key,
        flexDirection: "column",
        alignSelf: "flex-start"
      }, /* @__PURE__ */ h(Text, {
        bold: true,
        color
      }, renderInline(el, style, inline, key)), bannerRule(el, style, color, label)) : /* @__PURE__ */ h(Text, {
        key,
        bold: true,
        color: block.level === 3 ? color : t.strong
      }, renderInline(el, style, inline, key));
    default:
      return /* @__PURE__ */ h(Text, {
        key,
        bold: true,
        color
      }, renderInline(el, style, inline, key));
  }
};
var ALERT_COLOR = { note: "blue", tip: "green", important: "magenta", warning: "yellow", caution: "red" };
var ALERT_TOKEN = { note: "alertNote", tip: "alertTip", important: "alertImportant", warning: "alertWarning", caution: "alertCaution" };
var prose = (style) => style.inside === "quote" ? { italic: true, color: style.theme.quote } : style.ink ? { color: style.ink } : {};
var bulletOf = (style, item) => {
  if (/\d/.test(item.marker))
    return item.marker;
  if (style.listMarker === "dash")
    return "-";
  return item.depth ? "◦" : "•";
};
var renderParagraph = (el, style, block, columns, key, tip) => {
  const { Box, Text } = el;
  const rtl = flowOf(style, block.inline, columns);
  if (rtl?.base === "R")
    return /* @__PURE__ */ h(Box, {
      key,
      flexDirection: "column",
      ...mirrored(style) ? {} : { alignItems: "flex-end" }
    }, renderFlow(el, style, rtl.lines, key, prose(style)));
  const inline = rtl ? rtl.lines[0] : block.inline;
  return pressInline(el, style, inline, columns, key, tip, { ...style.narration ? { bold: true } : {}, ...prose(style) }) ?? /* @__PURE__ */ h(Text, {
    key,
    bold: style.narration,
    ...prose(style)
  }, renderInline(el, style, inline, key));
};
var leadInline = (blocks) => {
  const first = blocks[0];
  if (first?.kind === "paragraph" || first?.kind === "heading")
    return first.inline;
  if (first?.kind === "list")
    return first.items[0]?.inline ?? [];
  return first?.kind === "quote" || first?.kind === "alert" ? leadInline(first.blocks) : [];
};
var renderNested = (el, style, blocks, columns, key, copy, fold, tip) => renderBlocks(el, style, blocks, columns, drawMath(el, style, blocks), copy && ((text, id, label, html) => copy(text, `${key}.${id}`, label, html)), fold && ((id, hidden, k) => fold(id, hidden, `${key}.${k}`)), tip);
var quoteBar = (el, text, color, lines) => lines <= 1 ? /* @__PURE__ */ h(el.Text, {
  color
}, text) : clip(el, width(text), /* @__PURE__ */ h(el.Text, {
  color
}, Array.from({ length: lines }, () => text).join(`
`)));
var renderQuote = (el, style, block, columns, key, copy, fold, tip) => {
  const { Box } = el;
  const t = style.theme;
  const inner = columns - 2;
  const lines = heightOf(block.blocks, inner, style);
  const body = /* @__PURE__ */ h(Box, {
    flexDirection: "column",
    rowGap: 1
  }, renderNested(el, { ...style, inside: "quote" }, block.blocks, inner, key, copy, fold, tip));
  if (!mirrored(style) && flowOf(style, leadInline(block.blocks), inner)?.base === "R") {
    return /* @__PURE__ */ h(Box, {
      key,
      flexDirection: "row",
      justifyContent: "flex-end",
      alignItems: "stretch"
    }, body, quoteBar(el, " │", t.accent, lines));
  }
  return /* @__PURE__ */ h(Box, {
    key,
    flexDirection: "row",
    alignItems: "stretch"
  }, quoteBar(el, mirrored(style) ? ROW_MARK_TEXT : "│ ", t.accent, lines), body);
};
var renderAlert = (el, style, block, columns, key, copy, fold, tip) => {
  const { Box, Text } = el;
  const color = style.theme[ALERT_TOKEN[block.level]] ?? (style.background ? ALERT_COLOR[block.level] : undefined);
  const inner = columns - 4;
  const hebrew = flowOf(style, leadInline(block.blocks), inner)?.base === "R";
  const label = block.level[0].toUpperCase() + block.level.slice(1);
  const body = block.blocks.length ? /* @__PURE__ */ h(Box, {
    flexDirection: "column",
    rowGap: 1
  }, renderNested(el, { ...style, inside: "alert" }, block.blocks, inner, key, copy, fold, tip)) : null;
  if (hebrew && mirrored(style)) {
    const lines = 1 + (block.blocks.length ? 1 + heightOf(block.blocks, inner, style) : 0);
    const edge = (k) => /* @__PURE__ */ h(Text, {
      key: k,
      color
    }, WALL + "─".repeat(inner + 2) + WALL);
    return /* @__PURE__ */ h(Box, {
      key,
      flexDirection: "column",
      alignSelf: "flex-start"
    }, edge(`${key}.t`), /* @__PURE__ */ h(Box, {
      flexDirection: "row",
      alignItems: "stretch"
    }, quoteBar(el, ROW_MARK_TEXT, color, lines), /* @__PURE__ */ h(Box, {
      flexDirection: "column",
      width: inner
    }, /* @__PURE__ */ h(Text, {
      bold: true,
      color
    }, label), body), quoteBar(el, ` ${WALL}`, color, lines)), edge(`${key}.b`));
  }
  return /* @__PURE__ */ h(Box, {
    key,
    flexDirection: "column",
    alignSelf: hebrew ? "flex-end" : "flex-start",
    ...hebrew ? { alignItems: "flex-end" } : {},
    borderStyle: "round",
    borderColor: color,
    paddingX: 1
  }, /* @__PURE__ */ h(Text, {
    bold: true,
    color
  }, label), body);
};
var listSide = (style, block) => {
  if (!style.reorder || !block.items.some((item) => containsRtl(item.inline)))
    return;
  return mostlyRtl(style, block.items.map((item) => item.inline)) ? "R" : "L";
};
var laidRow = (style) => style.gridFace ? { alignItems: "flex-start", ...laidLine(style) } : {};
var laidMarker = ({ Box }, style, marker) => style.gridFace ? /* @__PURE__ */ h(Box, {
  flexShrink: 0
}, marker) : marker;
var leftItem = (el, style, depth, lead, color, inline, room, k, look, tip) => {
  const { Box, Text } = el;
  return /* @__PURE__ */ h(Box, {
    key: k,
    flexDirection: "row",
    paddingLeft: depth * 2,
    ...laidRow(style)
  }, laidMarker(el, style, /* @__PURE__ */ h(Text, {
    color
  }, lead)), pressInline(el, style, inline, room, `${k}.i`, tip, look) ?? /* @__PURE__ */ h(Text, {
    ...look
  }, renderInline(el, style, inline, k)));
};
var leadSide = (style, block, room) => block.kind === "list" ? listSide(style, block) : flowOf(style, leadInline([block]), room)?.base;
var heldItem = (el, style, item, glyph, color, room, k, look) => {
  const { Box, Text } = el;
  const lines = mirrored(style) ? flowOf(style, item.inline, room - 1, false).lines.map((line) => [{ kind: "text", text: LTR_BLANK }, ...line]) : flowOf(style, item.inline, room).lines;
  return /* @__PURE__ */ h(Box, {
    key: k,
    flexDirection: "row",
    paddingLeft: item.depth * 2,
    ...laidRow(style)
  }, laidMarker(el, style, /* @__PURE__ */ h(Text, {
    color
  }, mirrored(style) ? glyph : `${glyph} `)), /* @__PURE__ */ h(Box, {
    flexDirection: "column"
  }, renderFlow(el, style, lines, k, look)));
};
var listRow = (el, style, item, glyph, glyphColor, side, room, k, look, tip) => {
  const { Box, Text } = el;
  const rtl = flowOf(style, item.inline, room);
  const right = side ? side === "R" : rtl?.base === "R";
  const lines = rtl?.lines ?? [mirrored(style) ? [ROW_MARK, ...item.inline] : item.inline];
  const drawn = () => (rtl ? null : pressInline(el, style, lines[0], room, `${k}.i`, tip, look, mirrored(style) ? {} : { justifyContent: "flex-end" })) ?? renderFlow(el, style, lines, k, look);
  return right && mirrored(style) ? /* @__PURE__ */ h(Box, {
    key: k,
    flexDirection: "row",
    ...laidRow(style)
  }, laidMarker(el, style, /* @__PURE__ */ h(Text, {
    color: glyphColor
  }, `${" ".repeat(item.depth * 2)}${glyph} `)), /* @__PURE__ */ h(Box, {
    flexDirection: "column"
  }, drawn())) : right ? /* @__PURE__ */ h(Box, {
    key: k,
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingRight: item.depth * 2,
    ...laidRow(style)
  }, /* @__PURE__ */ h(Box, {
    flexDirection: "column",
    alignItems: "flex-end"
  }, drawn()), laidMarker(el, style, /* @__PURE__ */ h(Text, {
    color: glyphColor
  }, ` ${listMarker(glyph, style.shape)}`))) : rtl?.base === "R" ? heldItem(el, style, item, glyph, glyphColor, room, k, look) : leftItem(el, style, item.depth, `${glyph} `, glyphColor, rtl ? rtl.lines[0] : item.inline, room, k, look, tip);
};
var TASK_GLYPHS = { checks: ["[ ]", "[✓]"], ticks: ["○", "✓"], box: ["□", "✓"], progress: ["○", "✓"] };
var renderList = (el, style, block, columns, key, copy, fold, tip) => {
  const { Box, Text } = el;
  const t = style.theme;
  const tasks = block.items.filter((item) => item.task !== undefined);
  const done = tasks.filter((item) => item.task).length;
  const filled = tasks.length ? Math.round(done / tasks.length * 20) : 0;
  const strike = style.taskStyle === "checks" || style.taskStyle === "box";
  const tick = style.taskStyle === "ticks" || style.taskStyle === "progress";
  const side = listSide(style, block);
  return /* @__PURE__ */ h(Box, {
    key,
    flexDirection: "column"
  }, style.taskStyle === "progress" && tasks.length > 0 && /* @__PURE__ */ h(Text, null, /* @__PURE__ */ h(Text, {
    color: t.accent
  }, "━".repeat(filled)), /* @__PURE__ */ h(Text, {
    color: t.bullet,
    dimColor: true
  }, "─".repeat(20 - filled)), /* @__PURE__ */ h(Text, {
    color: t.bullet
  }, ` ${done}/${tasks.length} done`)), block.items.map((full, i) => {
    const item = { ...full, depth: Math.min(full.depth, Math.floor(columns / 4)) };
    const k = `${key}.${i}`;
    const glyph = item.task !== undefined ? TASK_GLYPHS[style.taskStyle][item.task ? 1 : 0] : bulletOf(style, item);
    const glyphColor = item.task && tick ? t.accent : t.bullet;
    const pad = item.depth * 2 + glyph.length + 1;
    const look = { ...item.task === true ? { dimColor: true, strikethrough: strike } : {}, ...prose(style) };
    const row = listRow(el, style, item, glyph, glyphColor, side, columns - pad, k, look, tip);
    if (!item.blocks)
      return row;
    return /* @__PURE__ */ h(Box, {
      key: k,
      flexDirection: "column"
    }, row, /* @__PURE__ */ h(Box, {
      flexDirection: "column",
      paddingLeft: pad
    }, renderNested(el, style, item.blocks, columns - pad, k, copy, fold, tip)));
  }));
};
var NUMBER_AT = 10;
var NUMBER_MAX = 400;
var FOLD_AT = 30;
var FOLD_SHOW = 20;
var codeRest = ({ Text }, total, shown, key) => shown === DIFF_MAX && total > shown ? [/* @__PURE__ */ h(Text, {
  key: `${key}.rest`,
  dimColor: true
}, `… +${total - shown} lines`)] : [];
var codeId = (lines) => {
  let hash = 5381;
  for (const line of lines) {
    for (let i = 0;i < line.length; i++)
      hash = hash * 33 + line.charCodeAt(i) | 0;
    hash = hash * 33 + 10 | 0;
  }
  return `${lines.length}:${(hash >>> 0).toString(36)}`;
};
var unquoted = (block) => {
  const lines = block.raw.split(`
`).map((line) => line.replace(/^\s*>\s?/, ""));
  return block.kind === "alert" ? lines.filter((line, i) => i > 0 || !/^\s*\[![A-Za-z]+\]\s*$/.test(line)) : lines;
};
var copySource = (style, block) => block.kind === "code" ? block.lines.join(`
`) : block.kind === "table" ? block.raw : style.inside || !style.textCopyButtons ? undefined : block.kind === "list" ? block.raw : block.kind === "quote" || block.kind === "alert" ? unquoted(block).join(`
`) : undefined;
var sectionOf = (blocks, b) => {
  const head = blocks[b];
  if (head?.kind !== "heading")
    return [];
  const end = blocks.findIndex((block, i) => i > b && block.kind === "heading" && block.level <= head.level);
  return blocks.slice(b + 1, end < 0 ? undefined : end).filter((block) => block.kind !== "notes");
};
var sectionSource = (style, blocks, b) => {
  if (!style.sectionCopyButtons || style.inside)
    return;
  const section = sectionOf(blocks, b);
  if (!section.length || section.length === 1 && copySource(style, section[0]) !== undefined)
    return;
  return section.map((block) => block.raw).join(`

`);
};
var blockSource = (style, blocks, b) => copySource(style, blocks[b]) ?? sectionSource(style, blocks, b);
var drawMath = (el, style, blocks, drawn = new Map) => {
  for (const [i, block] of blocks.entries()) {
    const tex = drawn.has(i) ? null : mathOf(block);
    const text = tex === null || !texParses(tex) ? null : texText(tex);
    if (!text || text.includes("\\"))
      continue;
    const look = { italic: true, color: style.theme.emphasis };
    const rtl = flowOf(style, [{ kind: "text", text }], Infinity);
    drawn.set(i, { element: /* @__PURE__ */ h(el.Box, {
      key: `b${i}`,
      paddingLeft: 2
    }, rtl ? renderFlow(el, style, rtl.lines, `b${i}.m`, look) : /* @__PURE__ */ h(el.Text, {
      ...look
    }, text)) });
  }
  return drawn;
};
var opensWithCopy = (block) => block.kind === "quote" && (block.blocks[0]?.kind === "code" || block.blocks[0]?.kind === "table" || block.blocks[0] !== undefined && opensWithCopy(block.blocks[0]));
var holdsOnlyEmptyCode = (block) => block.kind === "quote" && block.blocks.length === 1 && (block.blocks[0].kind === "code" && block.blocks[0].lines.length === 0 || holdsOnlyEmptyCode(block.blocks[0]));
var MARK2 = 2;
var codeLabel = (block) => `── ${block.lang || "code"}`;
var buttonText = (button) => button?.type === "Button" ? `[ ${button.props.label} ]` : button?.type === "Text" ? (button.children ?? []).filter((c) => typeof c === "string").join("") : undefined;
var keyOf2 = (button) => String(("props" in button ? button.props?.key : undefined) ?? "");
var markedRow = ({ Box }, key, element, float, start) => /* @__PURE__ */ h(Box, {
  key,
  flexDirection: "column",
  ...start ? { alignItems: "flex-end" } : { alignSelf: "flex-start" }
}, /* @__PURE__ */ h(Box, {
  flexDirection: "row",
  columnGap: 1,
  minWidth: float.needs,
  justifyContent: "space-between"
}, start ? float.marker : null, element, start ? null : float.marker));
var renderBlocks = (el, style, blocks, columns, drawn = new Map, copy, fold, tip) => {
  const { Box, Text } = el;
  const t = style.theme;
  const hover = style.copyButtonStyle === "hover";
  const reserved = (buttons) => buttons.reduce((w, button) => {
    const shown = buttonText(button);
    return shown === undefined ? w : w + (w ? 1 : 0) + width(shown);
  }, 0);
  const fitted = (parts) => parts.reduce((kept, part) => part && (!kept.length || reserved([...kept, part]) <= columns) ? [...kept, part] : kept, []);
  const scopeOf = (button) => `copy:${style.noteKey ?? ""}:${keyOf2(button)}`;
  const floating = (kept, low = false, start = false) => {
    const scope = scopeOf(kept[0]);
    return {
      needs: reserved(kept),
      marker: /* @__PURE__ */ h(Box, {
        flexShrink: 0,
        alignSelf: low ? "flex-end" : "flex-start",
        hover: { scope }
      }, /* @__PURE__ */ h(Text, {
        dimColor: true
      }, "⧉"), /* @__PURE__ */ h(Box, {
        position: "absolute",
        ...low ? { bottom: 0 } : { top: 0 },
        ...start ? { left: 0 } : { right: 0 },
        display: "none",
        hover: { scope, display: "flex" }
      }, kept.flatMap((button, i) => i ? [/* @__PURE__ */ h(Text, {
        key: `gap${i}`
      }, " "), button] : [button])))
    };
  };
  const shown = blocks.map((block) => drawable(block, style));
  const rtlTables = shown.map((block) => style.reorder && block.kind === "table" && isRtlTable(style, block));
  const buttons = blocks.map((block, b) => {
    const text = hover && holdsOnlyEmptyCode(block) ? undefined : blockSource(style, blocks, b);
    const isPlainCode = block.kind === "code" && !drawn.get(b)?.element;
    const { art, grid, hues } = artsOf(drawn.get(b), block, style.theme, rtlTables[b]);
    const first = text === undefined || isPlainCode ? null : copy?.(text, `copy${b}`, block.kind === "table" ? "⧉ md" : art === undefined ? undefined : "⧉ source");
    const second = first && art !== undefined ? copy?.(art, `art${b}`, "⧉ art") : null;
    const html = first && block.kind === "table" ? copy?.(() => tableText(block), `html${b}`, "⧉ html", () => tableHtml(block, rtlTables[b])) : null;
    return { first, second, html, png: second && copy?.(grid, `png${b}`, "▣ png", "png", hues) };
  });
  const codeHead = (label, button, shell) => {
    if (!hover || !button)
      return null;
    const float = floating([button]);
    return { ...float, minWidth: Math.min(columns, width(label) + 1 + float.needs + shell) };
  };
  const room = (b) => hover && buttons[b].first ? columns - MARK2 : columns;
  const beside = (b) => !buttons[b].first ? columns : hover ? columns - MARK2 : columns - reserved([buttons[b].first]) - 2;
  const rendered = shown.map((block, b) => {
    const key = `b${b}`;
    switch (block.kind) {
      case "heading":
        return renderHeading(el, style, block, key);
      case "paragraph":
        return drawn.get(b)?.element ?? renderParagraph(el, style, block, columns, key, tip);
      case "quote":
        return renderQuote(el, style, block, beside(b), key, copy, fold, tip);
      case "alert":
        return renderAlert(el, style, block, beside(b), key, copy, fold, tip);
      case "rule":
        return thematicBreak(el, style, columns, key);
      case "code": {
        const done = drawn.get(b)?.element;
        if (done)
          return done;
        const note = drawn.get(b)?.note;
        const lines = figureFallbackLines(block);
        const toggle = lines.length > FOLD_AT ? fold?.(codeId(lines), lines.length - FOLD_SHOW, `fold${b}`) : null;
        const shown = toggle?.folded ? FOLD_SHOW : Math.min(lines.length, DIFF_MAX);
        const numbered = lines.length >= NUMBER_AT && lines.length <= NUMBER_MAX;
        const shell = codeShell(style);
        const room = columns - 2 - shell.width - gutterOf(lines, numbered);
        const gutter = numbered ? String(lines.length).length : 0;
        const held = !style.nativeCode && mirrored(style) && lines.some((line) => hasRtl(line) && (!opensLatin(line) || width(line) > room));
        const rows = [...held ? heldCode(el, style, lines, shown, block.lang, gutter, room, key, block.isOpen) : codeRows(el, style, lines, shown, block.lang, numbered, room, key, block.isOpen), ...codeRest(el, lines.length, shown, key)];
        const button = copy?.(lines.join(`
`), `copy${b}`) ?? null;
        const label = codeLabel(block);
        const head = codeHead(label, button, shell.width);
        return /* @__PURE__ */ h(Box, {
          key,
          flexDirection: "column",
          alignSelf: "flex-start",
          minWidth: head?.minWidth,
          ...shell.props
        }, note ? /* @__PURE__ */ h(Text, {
          color: t.codeComment
        }, note) : null, /* @__PURE__ */ h(Box, {
          flexDirection: "row",
          justifyContent: "space-between",
          columnGap: head ? 1 : 4
        }, /* @__PURE__ */ h(Text, {
          color: t.codeComment
        }, label), head ? head.marker : button), codeBody(el, style, rows, gutter, held, toggle?.element ?? null));
      }
      case "list":
        return renderList(el, style, block, room(b), key, copy, fold, tip);
      case "table":
        return renderTable(el, style, block, room(b), key, rtlTables[b], tip);
      case "notes":
        return /* @__PURE__ */ h(Box, {
          key,
          flexDirection: "column"
        }, /* @__PURE__ */ h(Text, {
          dimColor: true
        }, "─".repeat(Math.min(columns, 12))), block.notes.map((note, i) => /* @__PURE__ */ h(Text, {
          key: `${key}.${i}`,
          dimColor: true,
          ...noteHover(style, note.note)
        }, note.mark, " ", renderInline(el, style, note.inline, `${key}.${i}`))));
    }
  });
  const copied = rendered.map((element, b) => {
    const block = blocks[b];
    const { first, second, html, png } = buttons[b];
    if (!first)
      return element;
    const { Box } = el;
    const hebrew = style.reorder && hasRtl(block.raw);
    const rtl = hebrew && !mirrored(style);
    const mirror = hebrew && mirrored(style);
    if (hover) {
      const wide = rtl && (block.kind === "list" || block.kind === "quote" || block.kind === "alert" || rtlTables[b]);
      const start = !!wide && (!!rtlTables[b] || leadSide(style, block, room(b)) === "R");
      return markedRow(el, `c${b}`, element, floating(fitted([first, second, html, png]), opensWithCopy(block), start), start);
    }
    const button = second ? /* @__PURE__ */ h(el.Box, {
      key: `copies${b}`,
      flexDirection: "row",
      columnGap: 1
    }, first, second, html, png) : first;
    return (block.kind === "quote" || block.kind === "alert" || block.kind === "heading") && !mirrored(style) ? /* @__PURE__ */ h(Box, {
      key: `c${b}`,
      flexDirection: "row",
      columnGap: 2,
      ...rtl ? { justifyContent: "flex-end" } : {}
    }, element, opensWithCopy(block) ? /* @__PURE__ */ h(Box, {
      alignSelf: "flex-end"
    }, button) : button) : /* @__PURE__ */ h(Box, {
      key: `c${b}`,
      flexDirection: "column",
      ...mirror ? { width: "100%" } : rtl && (block.kind === "list" || rtlTables[b]) ? {} : { alignSelf: "flex-start" }
    }, /* @__PURE__ */ h(Box, {
      justifyContent: "flex-end"
    }, button), element);
  });
  const cut = budgetCut(copied);
  const isFigure = (b) => b < cut && (blocks[b]?.kind === "table" || drawn.get(b)?.art !== undefined);
  const out = [];
  for (let b = 0;b < cut; b++) {
    if (!isFigure(b) || !isFigure(b + 1)) {
      out.push(copied[b]);
      continue;
    }
    const start = b;
    while (isFigure(b + 1))
      b++;
    out.push(/* @__PURE__ */ h(Box, {
      key: `row${start}`,
      flexDirection: "row",
      flexWrap: "wrap",
      columnGap: 4,
      rowGap: 1
    }, copied.slice(start, b + 1).map((figure, i) => /* @__PURE__ */ h(Box, {
      key: `f${start + i}`,
      flexShrink: style.gridFace && (blocks[start + i]?.kind === "table" || drawn.get(start + i)?.scales) ? 1 : 0
    }, figure))));
  }
  return [...out, ...restSource(el, blocks.slice(cut), REST_ROOM - textIn(out))];
};
var NODE_BUDGET = 19800;
var nodesIn = (n) => Array.isArray(n) ? n.reduce((sum, c) => sum + nodesIn(c), 0) : n !== null && typeof n === "object" ? 1 + nodesIn(n.children) : typeof n === "string" ? 1 : 0;
var REST_ROOM = 59000;
var TEXT_BUDGET = 90000;
var textIn = (n) => Array.isArray(n) ? n.reduce((sum, c) => sum + textIn(c), 0) : typeof n === "string" ? n.length : n !== null && typeof n === "object" ? textIn(n.children) : 0;
var budgetCut = (elements) => {
  let left = NODE_BUDGET;
  let room = TEXT_BUDGET;
  const cut = elements.findIndex((element) => (left -= nodesIn(element)) < 0 || (room -= textIn(element)) < 0);
  return cut < 0 ? elements.length : cut;
};
var REST_CHUNK = 8000;
var chunks = (text) => text.split(`
`).reduce((out, line) => {
  for (let at = 0;at < Math.max(line.length, 1); at += REST_CHUNK) {
    const piece = line.slice(at, at + REST_CHUNK);
    const last = out.length - 1;
    if (at === 0 && last >= 0 && out[last].length + piece.length + 1 <= REST_CHUNK)
      out[last] += `
${piece}`;
    else
      out.push(piece);
  }
  return out;
}, []);
var restSource = ({ Text }, rest, room) => {
  if (!rest.length)
    return [];
  const lines = rest.map((block) => block.raw).join(`

`).split(`
`);
  const fit = lines.findIndex((line) => (room -= line.length + 1) < 0);
  const kept = fit < 0 ? lines : lines.slice(0, fit);
  const text = kept.length ? chunks(kept.join(`
`).trimEnd()).map((text, i) => /* @__PURE__ */ h(Text, {
    key: `rest${i}`,
    dimColor: true
  }, text)) : [];
  return fit < 0 ? text : [...text, /* @__PURE__ */ h(Text, {
    key: "restMore",
    dimColor: true
  }, `… +${lines.length - fit} lines · /prismantis copy for the whole reply`)];
};
var VERBS2 = {
  Bash: "Ran",
  PowerShell: "Ran",
  Read: "Read",
  Write: "Wrote",
  Edit: "Edited",
  MultiEdit: "Edited",
  NotebookEdit: "Edited",
  Grep: "Searched",
  Glob: "Listed",
  WebFetch: "Fetched",
  WebSearch: "Searched the web for",
  Agent: "Delegated",
  Task: "Delegated"
};
var field = (input, ...keys) => {
  if (input === null || typeof input !== "object")
    return;
  for (const k of keys) {
    const v = input[k];
    if (typeof v === "string" && v.trim() !== "")
      return v.replace(CONTROL, "");
  }
  return;
};
var TARGET_FIELDS = ["file_path", "notebook_path", "path", "pattern", "url", "query", "description", "skill"];
var statusColor = (t, row) => row.isErrored ? t.codeFlag : row.isInterrupted ? t.codeComment : row.isRunning ? t.accent : t.number;
var toolDim = (style) => style.toolStyle !== "classic";
var runningDot = (style, running) => !running ? "●" : style.runningDot === "ring" ? "◌" : style.dotDark ? " " : "●";
var toolGutter = ({ Box, Text }, style, color, running) => style.toolStyle.startsWith("tree") ? /* @__PURE__ */ h(Box, {
  width: 4,
  flexShrink: 0
}, /* @__PURE__ */ h(Text, {
  color
}, "  ⎿ ")) : /* @__PURE__ */ h(Box, {
  width: 2,
  flexShrink: 0
}, /* @__PURE__ */ h(Text, {
  color
}, runningDot(style, running)));
var toolLayout = (el, style, columns, label, color, running, text) => {
  const { Box, Text } = el;
  if (style.toolStyle !== "chat")
    return /* @__PURE__ */ h(Box, {
      flexDirection: "row"
    }, toolGutter(el, style, color, running), text);
  const w = Math.min(width(label) + 2, Math.max(20, Math.floor(columns * 0.6)));
  return /* @__PURE__ */ h(Box, {
    flexDirection: "row",
    justifyContent: "flex-end",
    width: "100%"
  }, /* @__PURE__ */ h(Box, {
    width: w,
    flexDirection: "row"
  }, text, /* @__PURE__ */ h(Text, {
    color
  }, ` ${runningDot(style, running)}`)));
};
var slashes = (path) => path.replace(/\\/g, "/").replace(/\/+$/, "");
var folded = (path) => /^[a-z]:(\/|$)/i.test(path) ? path.toLowerCase() : path;
var shortPath = (style, path) => {
  const target = folded(slashes(path));
  for (const [root, home] of [[style.cwd, false], [style.home, true]]) {
    const base = folded(slashes(root));
    if (base !== "" && target.startsWith(`${base}/`))
      return home ? `~${path.slice(base.length)}` : path.slice(base.length + 1);
  }
  return path;
};
var compactPath = (path) => {
  const parts = path.split("/");
  if (!path.startsWith("/") || parts.length <= 6)
    return path;
  return [...parts.slice(0, 3), "…", ...parts.slice(-2)].join("/");
};
var sameDir = (a, b) => a !== "" && folded(slashes(a)) === folded(slashes(b));
var shortTarget = (places, path) => sameDir(places.cwd, path) ? "." : sameDir(places.home, path) ? "~" : compactPath(shortPath(places, path));
var PATH_FIELDS = ["file_path", "notebook_path", "path"];
var FILE_TOOLS = new Set(["Read", "Edit", "MultiEdit", "Write", "NotebookEdit", "Grep", "Glob"]);
var toolPath = (tool, path) => tool !== undefined && FILE_TOOLS.has(tool) ? path : undefined;
var targetOf = (style, input, fields) => {
  const target = field(input, ...fields);
  const path = target !== undefined && PATH_FIELDS.some((k) => field(input, k) === target) ? target : undefined;
  return { target: path === undefined ? target : shortPath(style, path), path };
};
var DIFF_LINES = 20;
var DIFF_MAX = 400;
var DIFF_EXTRA = 5000;
var HEX = /^#[0-9a-f]{6}$/i;
var channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
var tint = (base, color, share) => {
  if (!base || !color || !HEX.test(base) || !HEX.test(color))
    return;
  const [b, c] = [channels(base), channels(color)];
  return `#${b.map((v, i) => Math.round(v * (1 - share) + c[i] * share).toString(16).padStart(2, "0")).join("")}`;
};
var luminance = (hex) => {
  const [r, g, b] = channels(hex).map((v) => v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
var contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
var TEXT_CONTRAST = 4.5;
var fullHue = (hex) => {
  const [r, g, b] = channels(hex).map((v) => v / 255);
  const max = Math.max(r, g, b);
  const spread = max - Math.min(r, g, b);
  const lightness = (max + max - spread) / 2;
  if (spread === 0 || spread / (1 - Math.abs(2 * lightness - 1)) < 0.1)
    return hex;
  const sector = max === r ? ((g - b) / spread + 6) % 6 : max === g ? (b - r) / spread + 2 : (r - g) / spread + 4;
  const x = 1 - Math.abs(sector % 2 - 1);
  const pure = [[1, x, 0], [x, 1, 0], [0, 1, x], [0, x, 1], [x, 0, 1], [1, 0, x]][Math.floor(sector)];
  return `#${pure.map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("")}`;
};
var diffTint = (text, color) => {
  if (!text || !color || !HEX.test(text) || !HEX.test(color))
    return;
  const dark = contrast(text, "#000000") >= contrast(text, "#ffffff");
  const base = dark ? "#000000" : "#ffffff";
  const hue = fullHue(color);
  let share = dark ? 0.3 : 0.2;
  while (share > 0.05 && contrast(text, tint(base, hue, share)) < TEXT_CONTRAST)
    share -= 0.01;
  return tint(base, hue, share);
};
var diffLines = (output) => {
  if (output === null || typeof output !== "object")
    return;
  const out = output;
  if (!Array.isArray(out.structuredPatch) || out.structuredPatch.length === 0)
    return;
  const rows = [];
  for (const [index, hunk] of out.structuredPatch.entries()) {
    if (typeof hunk?.oldStart !== "number" || typeof hunk.newStart !== "number" || !Array.isArray(hunk.lines))
      return;
    rows.push(...hunkRows(hunk.lines, hunk.oldStart, hunk.newStart, index));
  }
  return rows;
};
var hunkRows = (lines, oldStart, newStart, hunk) => {
  const rows = [];
  let [o, n] = [oldStart, newStart];
  for (const l of lines) {
    if (typeof l !== "string")
      continue;
    const mark = l[0] === "+" || l[0] === "-" || l[0] === "\\" ? l[0] : " ";
    let num = 0;
    if (mark === "-")
      num = o++;
    else if (mark !== "\\") {
      if (mark === " ")
        o++;
      num = n++;
    }
    rows.push({ mark, num, text: l.slice(1).replace(CONTROL, ""), hunk });
  }
  return rows;
};
var realLines = (rows) => rows.filter((r) => r.mark !== "\\").length;
var firstLines = (rows, count) => {
  let [end, seen] = [0, 0];
  while (end < rows.length && (rows[end].mark === "\\" || seen < count))
    if (rows[end++].mark !== "\\")
      seen++;
  return rows.slice(0, end);
};
var EXTENSIONS = {
  mts: "typescript",
  cts: "typescript",
  mjs: "javascript",
  cjs: "javascript",
  pyi: "python",
  rs: "rust",
  h: "c",
  cc: "cpp",
  cxx: "cpp",
  hpp: "cpp",
  hh: "cpp",
  hxx: "cpp",
  jsonc: "json",
  htm: "html",
  tf: "hcl"
};
var pathLanguage = (path) => {
  const name = path?.split(/[\\/]/).pop() ?? "";
  if (/^(Dockerfile|Containerfile)(\.|$)/i.test(name))
    return "dockerfile";
  const dot = name.lastIndexOf(".");
  const ext = dot > 0 ? name.slice(dot + 1).toLowerCase() : "";
  if (Object.hasOwn(EXTENSIONS, ext))
    return EXTENSIONS[ext];
  return ext && grammarFor(ext) ? ext : undefined;
};
var lifted = new Map;
var onTint = (color, bg) => {
  if (!color || !HEX.test(color) || !HEX.test(bg) || contrast(color, bg) >= TEXT_CONTRAST)
    return color;
  return remember(lifted, `${color}${bg}`, () => {
    const toward = contrast(bg, "#ffffff") >= contrast(bg, "#000000") ? "#ffffff" : "#000000";
    let share = 0;
    while (share < 1 && contrast(tint(color, toward, share), bg) < TEXT_CONTRAST)
      share = Math.min(1, share + 0.02);
    return tint(color, toward, share);
  });
};
var fileSegments = (style, path, lines) => {
  const lang = pathLanguage(path);
  return (lang === undefined ? null : segmentRows(style, lines, lang)) ?? lines.map((text) => text ? [{ text, italic: false }] : []);
};
var diffSegments = (style, rows, path) => {
  const out = rows.map((r) => (r.mark === "-" || r.mark === "\\") && r.text ? [{ text: r.text, italic: false }] : []);
  let start = 0;
  while (start < rows.length) {
    let end = start;
    while (end < rows.length && rows[end].hunk === rows[start].hunk)
      end++;
    const after = Array.from({ length: end - start }, (_, i) => start + i).filter((r) => rows[r].mark === " " || rows[r].mark === "+");
    const now = fileSegments(style, path, after.map((r) => rows[r].text));
    after.forEach((r, i) => out[r] = now[i]);
    start = end;
  }
  return out;
};
var WORD_SHARE = 0.3;
var wordTint = (text, color) => {
  const row = diffTint(text, color);
  return row && tint(row, color, WORD_SHARE);
};
var WORD2 = /\w+|\s+|[^\w\s]/g;
var WORD_CELLS = 40000;
var WORD_CHANGE = 0.5;
var solid = (unit) => /\S/.test(unit);
var unitsOf = (segs) => segs.flatMap((s) => s.text.match(WORD2) ?? []);
var keptUnits = (a, b) => {
  const width = b.length + 1;
  const lcs = new Uint16Array((a.length + 1) * width);
  for (let i = a.length - 1;i >= 0; i--) {
    for (let j = b.length - 1;j >= 0; j--)
      lcs[i * width + j] = a[i] === b[j] ? lcs[(i + 1) * width + j + 1] + 1 : Math.max(lcs[(i + 1) * width + j], lcs[i * width + j + 1]);
  }
  const kept = [a.map(() => false), b.map(() => false)];
  for (let i = 0, j = 0;i < a.length && j < b.length; ) {
    if (a[i] === b[j])
      kept[0][i++] = kept[1][j++] = true;
    else if (lcs[(i + 1) * width + j] >= lcs[i * width + j + 1])
      i++;
    else
      j++;
  }
  return kept;
};
var changedUnits = (units, kept) => {
  const changed = units.map((u, i) => !kept[i] && solid(u));
  return units.map((_, i) => changed[i] || !kept[i] && changed[i - 1] === true && changed[i + 1] === true);
};
var weight = (units, flags) => units.reduce((n, u, i) => solid(u) && (!flags || flags[i]) ? n + u.length : n, 0);
var wordDiffs = new Map;
var wordDiff = (a, b) => {
  if (a.length * b.length > WORD_CELLS)
    return null;
  return remember(wordDiffs, `${a.join("\x01")}
${b.join("\x01")}`, () => {
    const kept = keptUnits(a, b);
    const flags = [changedUnits(a, kept[0]), changedUnits(b, kept[1])];
    const changed = weight(a, flags[0]) + weight(b, flags[1]);
    return changed === 0 || changed > (weight(a) + weight(b)) * WORD_CHANGE ? null : flags;
  });
};
var runOf2 = (rows, from, mark, hunk) => {
  const at = [];
  let end = from;
  for (;end < rows.length && rows[end].hunk === hunk && (rows[end].mark === mark || rows[end].mark === "\\"); end++)
    if (rows[end].mark === mark)
      at.push(end);
  return [at, end];
};
var wordFlags = (rows, segments) => {
  const flags = rows.map(() => null);
  for (let i = 0;i < rows.length; ) {
    if (rows[i].mark !== "-") {
      i++;
      continue;
    }
    const [removed, mid] = runOf2(rows, i, "-", rows[i].hunk);
    const [added, end] = runOf2(rows, mid, "+", rows[i].hunk);
    for (let k = 0;k < Math.min(removed.length, added.length); k++) {
      const diff = wordDiff(unitsOf(segments[removed[k]]), unitsOf(segments[added[k]]));
      if (diff)
        [flags[removed[k]], flags[added[k]]] = diff;
    }
    i = Math.max(end, i + 1);
  }
  return flags;
};
var merged = (pieces) => pieces.reduce((acc, p) => {
  const last = acc[acc.length - 1];
  if (last && last.color === p.color && last.italic === p.italic && last.word === p.word)
    acc[acc.length - 1] = { ...last, text: last.text + p.text };
  else
    acc.push(p);
  return acc;
}, []);
var wordPieces = (segs, flags) => {
  let u = 0;
  return merged(segs.flatMap((s) => flags ? (s.text.match(WORD2) ?? []).map((text) => ({ ...s, text, word: flags[u++] })) : [{ ...s, word: false }]));
};
var TAB = 8;
var tabbed = (pieces) => {
  if (!pieces.some((p) => p.text.includes("\t")))
    return pieces;
  let col = 0;
  return pieces.map((p) => {
    let text = "";
    for (const g of graphemes(p.text)) {
      const out = g === "\t" ? " ".repeat(TAB - col % TAB) : g;
      text += out;
      col += width(out);
    }
    return { ...p, text };
  });
};
var cutAt = (blank, space, from, at) => blank || space <= from ? at : space;
var rowStarts = (text, room) => {
  const starts = [0];
  let [used, at, space, seen] = [0, 0, -1, false];
  for (const g of /^[ -~]*$/.test(text) ? text : graphemes(text)) {
    const step = width(g);
    const from = starts[starts.length - 1];
    const blank = /\s/.test(g);
    if (used + step > room && at > from) {
      const cut = cutAt(blank, space, from, at);
      starts.push(cut);
      used = width(text.slice(cut, at));
      seen = /\S/.test(text.slice(cut, at));
      space = -1;
    }
    at += g.length;
    used += step;
    if (!blank)
      seen = true;
    else if (seen)
      space = at;
  }
  return starts;
};
var splitRows = (pieces, starts) => {
  const rows = starts.map(() => []);
  let [at, r] = [0, 0];
  for (const p of pieces) {
    for (let from = 0;from < p.text.length; ) {
      while (r + 1 < starts.length && starts[r + 1] <= at + from)
        r++;
      const end = Math.min(p.text.length, (starts[r + 1] ?? Infinity) - at);
      rows[r].push({ ...p, text: p.text.slice(from, end) });
      from = end;
    }
    at += p.text.length;
  }
  return rows;
};
var DIFF_ROOM = 8;
var visualRows = (pieces, room) => {
  const text = pieces.map((p) => p.text).join("");
  return room === undefined || room < DIFF_ROOM || width(text) <= room ? [pieces] : splitRows(pieces, rowStarts(text, room));
};
var lift = (color, band) => {
  const lifted = band && color ? onTint(color, band) : undefined;
  return lifted && lifted !== color ? { hover: { color: lifted } } : {};
};
var drawCode = ({ Text }, style, pieces, bg, word, key, band) => {
  if (!pieces.length)
    return " ";
  return pieces.map((p, j) => {
    const lit = p.word && word !== undefined;
    if (!lit && !p.color && !p.italic)
      return p.text;
    const on = lit ? word : bg;
    return /* @__PURE__ */ h(Text, {
      key: `${key}.${j}`,
      color: on ? onTint(p.color ?? style.theme.codeText, on) : p.color,
      italic: p.italic,
      ...lit ? { backgroundColor: word } : lift(p.color, band)
    }, p.text);
  });
};
var spend = (budget, cost) => {
  if (cost > budget.left)
    return false;
  budget.left -= cost;
  return true;
};
var filePieces = (style, path, lines) => fileSegments(style, path, lines).map((segs) => tabbed(wordPieces(segs, null)));
var onBand = (color, band) => {
  const lifted = band && color ? onTint(color, band) : undefined;
  return lifted ? { hover: { color: lifted } } : {};
};
var muted = (style, band) => onBand(style.theme.codeComment ?? style.theme.codeText, band);
var numberedLine = (el, style, label, pieces, key, band) => [
  /* @__PURE__ */ h(el.Text, {
    key: `${key}.g`,
    color: style.theme.codeComment,
    dimColor: true,
    ...muted(style, band)
  }, heldLabel(style, label, pieceText(pieces))),
  /* @__PURE__ */ h(el.Text, {
    key: `${key}.c`,
    color: style.theme.codeText,
    ...lift(style.theme.codeText, band)
  }, drawCode(el, style, pieces, undefined, undefined, `${key}.c`, band))
];
var partCost = (part) => Math.max(1, part.reduce((m, p) => m + (p.color || p.italic || p.word ? 2 : 1), 0));
var lineCost = (parts, bar, note, row = 0) => parts.reduce((n, part) => n + (bar ? 8 : 6) + row + partCost(part), 0) - (note ? 0 : bar ? 9 : 7);
var plainParts = (text) => [text ? [{ text, italic: false, word: false }] : []];
var UNTINTED = { "+": undefined, "-": undefined, " ": undefined, "\\": undefined };
var markColors = (theme) => ({ ...UNTINTED, "+": theme.diffAdded ?? theme.number, "-": theme.diffRemoved ?? theme.codeFlag, "\\": theme.codeText });
var diffPaint = (style, gutter) => {
  const t = style.theme;
  const marks = markColors(t);
  const tinted = style.diffStyle === "card" || style.diffStyle === "full";
  const lines = { ...UNTINTED, "+": diffTint(t.codeText, marks["+"]), "-": diffTint(t.codeText, marks["-"]) };
  return {
    look: style.diffStyle,
    gutter,
    marks,
    tints: tinted ? lines : UNTINTED,
    words: tinted ? { ...UNTINTED, "+": wordTint(t.codeText, marks["+"]), "-": wordTint(t.codeText, marks["-"]) } : lines
  };
};
var codeRoom = (paint, columns) => columns === undefined ? undefined : columns - 5 - (paint.look === "card" ? 4 : 0) - (paint.look === "bar" ? 2 : 0) - paint.gutter - 3;
var barOf = (mark) => mark === " " || mark === "\\" ? "  " : "▌ ";
var markOf2 = (mark) => mark === "\\" ? "  " : `${mark} `;
var numberOf = (paint, r, k) => `${k || r.mark === "\\" ? " ".repeat(paint.gutter) : String(r.num).padStart(paint.gutter)} `;
var lineRows = (el, style, paint, r, i, parts) => {
  const bg = paint.tints[r.mark];
  return parts.map((part, k) => /* @__PURE__ */ h(el.Box, {
    key: k ? `d${i}.${k}` : `d${i}`,
    flexDirection: "row",
    ...bg ? { backgroundColor: bg } : {}
  }, lineText(el, style, paint, r, `d${i}.${k}`, k, part, 0, false)));
};
var diffShape = (style, shown, path, columns) => {
  const paint = diffPaint(style, String(Math.max(0, ...shown.map((r) => r.num))).length);
  const segments = diffSegments(style, shown, path);
  const flags = wordFlags(shown, segments);
  const room = codeRoom(paint, columns);
  return {
    paint,
    room,
    lines: shown.map((r, i) => ({ r, i, parts: visualRows(tabbed(wordPieces(segments[i], flags[i] ?? null)), room), gap: i > 0 && r.hunk !== shown[i - 1].hunk }))
  };
};
var gapRow = (el, paint, key) => /* @__PURE__ */ h(el.Text, {
  key,
  dimColor: true
}, paint.look === "bar" ? "  ..." : "...");
var TEXT_ROW = 2;
var afforded = (line, paint, budget, row) => {
  const gap = line.gap && spend(budget, 2);
  if (spend(budget, lineCost(line.parts, paint.look === "bar", line.r.mark === "\\", row)))
    return { ...line, gap };
  return { ...line, gap, parts: line.r.mark === "\\" ? [] : plainParts(line.r.text) };
};
var diffBody = (el, style, shown, path, columns, budget) => {
  const { paint, lines } = diffShape(style, shown, path, columns);
  return lines.map((line) => afforded(line, paint, budget, 0)).flatMap(({ r, i, parts, gap }) => [...gap ? [gapRow(el, paint, `gap${i}`)] : [], ...lineRows(el, style, paint, r, i, parts)]);
};
var lineText = (el, style, paint, r, key, k, part, pad, fill = true) => {
  const { Text } = el;
  const bg = paint.tints[r.mark];
  const on = bg && fill ? { backgroundColor: bg } : {};
  const code = style.theme.codeText;
  return [
    ...paint.look === "bar" ? [/* @__PURE__ */ h(Text, {
      key: `${key}.b`,
      color: paint.marks[r.mark],
      ...on
    }, barOf(r.mark))] : [],
    /* @__PURE__ */ h(Text, {
      key: `${key}.n`,
      dimColor: true,
      ...on
    }, heldLabel(style, numberOf(paint, r, k), r.text)),
    /* @__PURE__ */ h(Text, {
      key: `${key}.m`,
      color: paint.marks[r.mark],
      dimColor: r.mark === " ",
      ...on
    }, markOf2(r.mark)),
    /* @__PURE__ */ h(Text, {
      key: `${key}.c`,
      color: bg ? onTint(code, bg) : code,
      ...on
    }, drawCode(el, style, part, bg, paint.words[r.mark], key)),
    ...bg && pad > 0 ? [/* @__PURE__ */ h(Text, {
      key: `${key}.p`,
      ...on
    }, " ".repeat(pad))] : []
  ];
};
var diffText = (el, style, shown, path, columns, budget) => {
  const { paint, room, lines } = diffShape(style, shown, path, columns);
  const kept = lines.map((line) => afforded(line, paint, budget, TEXT_ROW));
  const lead = (paint.look === "bar" ? 2 : 0) + paint.gutter + 3;
  const used = (part) => lead + (part.length ? width(part.map((p) => p.text).join("")) : 1);
  const fits = room !== undefined && room >= DIFF_ROOM;
  const span = !fits ? 0 : paint.look === "full" ? lead + room : Math.max(0, ...kept.flatMap((l) => l.parts.map(used)));
  const rows = kept.flatMap(({ r, i, parts, gap }) => [
    ...gap ? [[gapRow(el, paint, `t${i}.g`)]] : [],
    ...parts.map((part, k) => lineText(el, style, paint, r, `t${i}.${k}`, k, part, span - used(part)))
  ]);
  return /* @__PURE__ */ h(el.Text, {
    key: "rows"
  }, rows.flatMap((row, n) => n ? [`
`, ...row] : row));
};
var diffBox = (el, style, rows, fold, id, key, path, budget, columns, title) => {
  const { Box, Text } = el;
  const t = style.theme;
  const added = rows.filter((r) => r.mark === "+").length;
  const removed = rows.filter((r) => r.mark === "-").length;
  const total = realLines(rows);
  const toggle = total > DIFF_LINES ? fold?.(id, total - DIFF_LINES, `fold${key}`) : null;
  const shown = firstLines(rows, toggle?.folded === false ? DIFF_MAX : DIFF_LINES);
  const hidden = total - realLines(shown);
  const marks = markColors(t);
  const frame = style.diffStyle === "card" ? { borderStyle: "round", borderColor: t.rule, paddingX: 1 } : {};
  const head = /* @__PURE__ */ h(Text, {
    key: "head"
  }, title === undefined ? null : /* @__PURE__ */ h(Text, {
    color: t.path
  }, style.pressPreview === true && toggle?.around ? `${title} ` : drawPieces(el, style, [{ text: title, path }, { text: " " }])), /* @__PURE__ */ h(Text, {
    color: marks["+"],
    dimColor: added === 0
  }, `+${added}`), /* @__PURE__ */ h(Text, null, " "), /* @__PURE__ */ h(Text, {
    color: marks["-"],
    dimColor: removed === 0
  }, `−${removed}`));
  const press = style.pressPreview === true ? toggle?.around : undefined;
  return /* @__PURE__ */ h(Box, {
    key: `card${key}`,
    flexDirection: "column",
    flexShrink: 1,
    ...frame
  }, press ? press(/* @__PURE__ */ h(Text, {
    key: "all"
  }, head, `
`, diffText(el, style, shown, path, columns, budget)), { inverse: false }) : [head, ...diffBody(el, style, shown, path, columns, budget)], hidden > 0 && toggle?.folded !== true ? /* @__PURE__ */ h(Text, {
    dimColor: true
  }, `… +${hidden} lines`) : null, toggle?.element ?? null);
};
var diffRow = (el, style, cards, below) => /* @__PURE__ */ h(el.Box, {
  flexDirection: "row"
}, /* @__PURE__ */ h(el.Text, {
  dimColor: true
}, below ? "     " : "  ⎿  "), /* @__PURE__ */ h(el.Box, {
  flexDirection: "column",
  flexShrink: 1,
  ...style.diffStyle === "full" ? { flexGrow: 1 } : { alignItems: "flex-start" }
}, cards));
var editedIntoBeing = (output, rows) => {
  const out = output;
  const fresh = out.oldString === "" && (out.originalFile === null || out.originalFile === "") && rows.every((r) => r.mark === "+" || r.mark === "\\");
  return fresh && typeof out.filePath === "string" ? { kind: "created", path: out.filePath, lines: rows.filter((r) => r.mark === "+").map((r) => r.text) } : undefined;
};
var written = (output) => {
  if (output === null || typeof output !== "object")
    return;
  const out = output;
  return out.type === "create" && typeof out.filePath === "string" && typeof out.content === "string" ? { kind: "created", path: out.filePath, lines: lines(out.content) } : undefined;
};
var renderDiffCard = (el, style, output, fold, id, columns, bare = false) => {
  const budget = { left: DIFF_EXTRA };
  const write = written(output);
  if (write) {
    const card = wholeFileCard(el, style, write, fold, id, "", budget, columns, false);
    return bare ? card : diffRow(el, style, [card], false);
  }
  const rows = diffLines(output);
  if (rows === undefined)
    return;
  const made = editedIntoBeing(output, rows);
  const path = output.filePath;
  const card = made ? wholeFileCard(el, style, made, fold, id, "", budget, columns) : diffBox(el, style, rows, fold, id, "", typeof path === "string" ? path : undefined, budget, columns);
  return bare ? card : diffRow(el, style, [card], false);
};
var PREVIEW_LINES = 10;
var lineCount = (n) => n === 0 ? "empty" : `${n} ${n === 1 ? "line" : "lines"}`;
var BAND_SHARE = 0.12;
var BAND_FLOOR = 0.06;
var BAND_STEP = 1.2;
var BAND_MOST = 0.4;
var previewInks = (theme) => [theme.codeText, ...Object.values(PRISM_COLORS).map((k) => theme[k])].filter((c) => c !== undefined && HEX.test(c));
var stepped = (share, by) => Math.round((share + by) * 100) / 100;
var bandFrom = (background, text, step = BAND_STEP) => {
  let share = 0.02;
  while (share < BAND_MOST && contrast(tint(background, text, share), background) < step)
    share = stepped(share, 0.01);
  return tint(background, text, share);
};
var previewBand = (theme, background) => {
  const text = theme.codeText;
  if (!text || !HEX.test(text))
    return;
  if (background && HEX.test(background))
    return bandFrom(background, text);
  const base = contrast(text, "#000000") >= contrast(text, "#ffffff") ? "#000000" : "#ffffff";
  const inks = previewInks(theme).filter((c) => contrast(c, base) >= TEXT_CONTRAST);
  let share = BAND_SHARE;
  while (share > BAND_FLOOR && inks.some((c) => contrast(c, tint(base, text, share)) < TEXT_CONTRAST))
    share = stepped(share, -0.01);
  return tint(base, text, share);
};
var PREVIEW_ROW = 4;
var PLAIN_LINE = 7;
var previewRows = (pieces, text, room, budget) => {
  const rich = visualRows(pieces, room);
  if (spend(budget, Math.max(0, rich.reduce((n, part) => n + PREVIEW_ROW + partCost(part), 0) - PLAIN_LINE)))
    return rich;
  return [tabbed(plainParts(text)[0])];
};
var previewText = (el, style, path, shown, key, band, columns, budget) => {
  const gutter = String(shown.length).length;
  const room = columns === undefined ? undefined : columns - 5 - gutter - 2;
  return filePieces(style, path, shown).flatMap((pieces, i) => previewRows(pieces, shown[i], room, budget).flatMap((part, k) => [
    ...i || k ? [`
`] : [],
    ...numberedLine(el, style, k ? " ".repeat(gutter + 2) : `${String(i + 1).padStart(gutter)}  `, part, `${key}.${i}.${k}`, band)
  ]));
};
var wholeHead = (el, style, file, band) => /* @__PURE__ */ h(el.Text, {
  key: "head"
}, band ? /* @__PURE__ */ h(el.Text, {
  ...onBand(style.theme.codeText, band)
}, "Created ") : file.kind === "created" ? "Created " : "Deleted ", /* @__PURE__ */ h(el.Text, {
  color: style.theme.path,
  ...lift(style.theme.path, band)
}, shortPath(style, file.path)), /* @__PURE__ */ h(el.Text, {
  dimColor: true,
  ...muted(style, band)
}, ` (${lineCount(file.lines.length)})`));
var wholeRows = (el, style, file, shown, { marked, press, band, columns, budget }) => {
  const lines = file.lines.slice(0, shown);
  if (lines.length === 0)
    return null;
  if (!marked)
    return /* @__PURE__ */ h(el.Text, {
      key: "rows"
    }, previewText(el, style, file.path, lines, "rows", band, columns, budget));
  const diff = lines.map((text, i) => ({ mark: file.kind === "created" ? "+" : "-", num: i + 1, text, hunk: 0 }));
  return press ? diffText(el, style, diff, file.path, columns, budget) : /* @__PURE__ */ h(el.Box, {
    key: "rows",
    flexDirection: "column"
  }, diffBody(el, style, diff, file.path, columns, budget));
};
var wholeToggle = (fold, file, head, id, key) => {
  const n = file.lines.length;
  if (file.kind === "created")
    return n > PREVIEW_LINES ? fold(id, n - PREVIEW_LINES, `fold${key}`) : null;
  return n > 0 ? fold(id, n, `fold${key}`, { label: `show ${lineCount(n)}`, face: () => head }) : null;
};
var wholeBody = (el, style, file, head, rows, toggle, band) => {
  const press = style.pressPreview === true ? toggle?.around : undefined;
  const hover = { inverse: false, ...band ? { backgroundColor: band } : {} };
  if (press && file.kind === "created")
    return press(/* @__PURE__ */ h(el.Text, {
      key: "all"
    }, wholeHead(el, style, file, band), rows ? [`
`, rows] : null), hover);
  return [toggle?.faced ? toggle.element : head, rows && press ? press(rows, hover) : rows];
};
var wholeFileCard = (el, style, file, fold, id, key, budget, columns, marked = true) => {
  const n = file.lines.length;
  const created = file.kind === "created";
  const head = wholeHead(el, style, file);
  const toggle = wholeToggle(fold, file, head, id, key);
  const shown = Math.min(n, toggle?.folded === false ? DIFF_MAX : created ? PREVIEW_LINES : 0);
  const press = style.pressPreview === true && toggle?.around !== undefined;
  const band = press && !marked ? previewBand(style.theme, style.background) : undefined;
  const rows = wholeRows(el, style, file, shown, { marked, press, band, columns, budget });
  const rest = n > shown && (toggle ? !toggle.folded : created);
  return /* @__PURE__ */ h(el.Box, {
    key: `file${key}`,
    flexDirection: "column"
  }, wholeBody(el, style, file, head, rows, toggle, band), rest ? /* @__PURE__ */ h(el.Text, {
    key: "rest",
    dimColor: true
  }, `… +${n - shown} lines`) : null, toggle && !toggle.faced ? toggle.element : null);
};
var TREE_MOVERS = new Set(["checkout", "switch", "stash", "pull", "merge", "rebase", "reset", "restore", "clean", "cherry-pick", "revert"]);
var shellLabel = (call, style) => {
  const command = field(call.input, "command") ?? "";
  const plain = call.tool === "Bash" ? describeShell(command, style) : undefined;
  if (plain)
    return plain;
  const description = field(call.input, "description");
  if (description === undefined)
    return `Ran ${shortenPaths(command.split(`
`)[0], style)}`;
  const programs = call.tool === "Bash" ? programsOf(command) : [];
  return programs.length ? `${description} · ${programs.join(", ")}` : description;
};
var callPieces = (call, style) => {
  if (call.tool === "Bash" || call.tool === "PowerShell")
    return [{ text: shellLabel(call, style) }];
  if (call.tool === "Grep") {
    const pattern = field(call.input, "pattern");
    const path = field(call.input, "path");
    if (pattern !== undefined)
      return path === undefined ? [{ text: `Searched . for "${pattern}"` }] : [{ text: "Searched " }, { text: shortTarget(style, path), path }, { text: ` for "${pattern}"` }];
  }
  const verb = call.tool === "Skill" ? "Loaded skill" : VERBS2[call.tool] ?? call.tool.replace(/^mcp__([^_]+)__/, "$1 ");
  const target = field(call.input, ...TARGET_FIELDS);
  const args = call.tool === "Skill" ? field(call.input, "args") : undefined;
  if (target === undefined)
    return [{ text: verb }];
  const path = toolPath(call.tool, PATH_FIELDS.some((k) => field(call.input, k) === target) ? target : undefined);
  return [{ text: `${verb} ` }, { text: shortTarget(style, target), path }, ...args ? [{ text: ` ${args}` }] : []];
};
var quietToolRow = (el, style, row, columns) => {
  const t = style.theme;
  const dot = statusColor(t, row);
  const pieces = callPieces(row, style);
  const label = `${pieceText(pieces)}${row.isInterrupted ? " interrupted" : row.isErrored ? " failed" : ""}`;
  return toolLayout(el, style, columns, label, dot, row.isRunning, /* @__PURE__ */ h(el.Text, {
    wrap: "truncate-end",
    dimColor: toolDim(style)
  }, drawPieces(el, style, pieces), row.isInterrupted ? /* @__PURE__ */ h(el.Text, {
    dimColor: true
  }, " interrupted") : row.isErrored ? /* @__PURE__ */ h(el.Text, {
    color: t.codeFlag
  }, " failed") : null));
};
var renderToolRow = (el, style, row, columns = DEFAULT_COLUMNS) => {
  if (style.toolOutput !== "full")
    return quietToolRow(el, style, row, columns);
  const { Text } = el;
  const t = style.theme;
  const isShell = row.tool === "Bash" || row.tool === "PowerShell";
  const verb = VERBS2[row.tool] ?? row.tool.replace(/^mcp__([^_]+)__/, "$1 ");
  const found = isShell ? { target: field(row.input, "command")?.split(`
`)[0] } : targetOf(style, row.input, TARGET_FIELDS);
  const target = found.target;
  const dot = statusColor(t, row);
  const isPath = target !== undefined && (found.path !== undefined || /^(~|\.{0,2}\/|[A-Za-z]:\\)/.test(target));
  const label = `${verb}${target === undefined ? "" : ` ${target}`}${row.isInterrupted ? " interrupted" : row.isErrored ? " failed" : ""}`;
  return toolLayout(el, style, columns, label, dot, row.isRunning, /* @__PURE__ */ h(Text, {
    wrap: "truncate-end",
    dimColor: toolDim(style)
  }, /* @__PURE__ */ h(Text, {
    bold: !toolDim(style),
    dimColor: toolDim(style)
  }, verb), target === undefined ? null : /* @__PURE__ */ h(Text, null, " "), target === undefined ? null : isShell ? codeLine(el, style, target, "bash", "cmd") : /* @__PURE__ */ h(Text, {
    color: isPath ? t.path : t.inlineCode,
    dimColor: toolDim(style)
  }, drawPieces(el, style, [{ text: target, path: toolPath(row.tool, found.path) }])), row.isInterrupted ? /* @__PURE__ */ h(Text, {
    dimColor: true
  }, " interrupted") : row.isErrored ? /* @__PURE__ */ h(Text, {
    color: t.codeFlag
  }, " failed") : null));
};
var READ_TOOLS = new Set(["Read", "Grep", "Glob", "LS", "NotebookRead", "WebFetch", "WebSearch", "Skill"]);
var READ_COMMANDS = new Set([
  "awk",
  "basename",
  "cat",
  "cd",
  "column",
  "cut",
  "diff",
  "dirname",
  "du",
  "echo",
  "file",
  "find",
  "grep",
  "head",
  "jq",
  "less",
  "ls",
  "nl",
  "pdftotext",
  "printf",
  "pwd",
  "readlink",
  "realpath",
  "rg",
  "sed",
  "sort",
  "stat",
  "tail",
  "test",
  "tr",
  "tree",
  "true",
  "uniq",
  "wc",
  "which"
]);
var READ_SUBCOMMANDS = {
  git: /^(log|show|diff|status|blame|grep|ls-files|rev-parse|branch --show-current)\b/,
  gh: /^((pr|issue|run|release) (view|list|diff|checks)|search)\b/
};
var flagValue = (args, i, flag) => {
  const arg = args[i];
  return arg === flag ? args[i + 1] ?? "" : arg.slice(flag.length).replace(/^=/, "");
};
var ghApiReadsOnly = (rest) => !rest.some((a, i) => {
  if (/^(-[fF]|--field|--raw-field|--input)/.test(a))
    return true;
  if (!/^(-X|--method)/.test(a))
    return false;
  return !/^GET$/i.test(flagValue(rest, i, a.startsWith("--") ? "--method" : "-X"));
});
var HEREDOC = /<<(?!<)-?\s*(['"]?)([A-Za-z_][\w-]*)\1/g;
var dropHeredocBodies = (command) => {
  const lines = command.split(`
`);
  const out = [];
  for (let i = 0;i < lines.length; i++) {
    const line = lines[i];
    out.push(line);
    for (const [, , end] of line.matchAll(HEREDOC)) {
      while (i + 1 < lines.length && lines[i + 1].trim() !== end)
        i++;
      i++;
    }
  }
  return out.join(`
`);
};
var parseShell = (source) => {
  const command = dropHeredocBodies(source);
  const segments = [{ words: [], piped: false }];
  let word = "";
  let quote = "";
  let started = false;
  let redirects = false;
  const current = () => segments[segments.length - 1];
  const endWord = () => {
    if (started)
      current().words.push(word);
    word = "";
    started = false;
  };
  const endSegment = (piped) => {
    endWord();
    if (current().words.length)
      segments.push({ words: [], piped });
    else
      current().piped = piped;
  };
  for (let i = 0;i < command.length; i++) {
    const ch = command[i];
    if (quote) {
      if (ch === quote)
        quote = "";
      else if (ch === "\\" && quote === '"' && /[$`"\\\n]/.test(command[i + 1] ?? ""))
        word += command[++i];
      else
        word += ch;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      started = true;
    } else if (ch === "\\" && command[i + 1] === `
`) {
      i++;
    } else if (ch === "\\" && i + 1 < command.length) {
      word += command[++i];
      started = true;
    } else if (ch === `
` || ch === ";") {
      endSegment(false);
    } else if (ch === "&" && command[i + 1] === "&") {
      i++;
      endSegment(false);
    } else if (ch === "&" && command[i + 1] !== ">" && command[i - 1] !== "|" && command[i - 1] !== ">") {
      endSegment(false);
    } else if (ch === "|") {
      const or = command[i + 1] === "|";
      if (or)
        i++;
      endSegment(!or);
    } else if (ch === ">" || ch === "<") {
      const harmless = ch === ">" && /^(&\d|\s*\/dev\/null)/.exec(command.slice(i + 1));
      if (harmless)
        i += harmless[0].length;
      else
        redirects = true;
      if (/^(\d|&)$/.test(word)) {
        word = "";
        started = false;
      }
      endWord();
    } else if (/\s/.test(ch)) {
      endWord();
    } else {
      word += ch;
      started = true;
    }
  }
  endWord();
  return { segments: segments.filter((s) => s.words.length), redirects };
};
var isAssignment = (word) => /^[A-Za-z_][A-Za-z0-9_]*=/.test(word);
var LEADING_KEYWORDS = new Set(["do", "then", "else", "elif", "if", "while", "until", "!", "{", "(", "time"]);
var HEADER_KEYWORDS = new Set(["for", "select", "done", "fi", "esac", "}", ")"]);
var commandWords = (words) => {
  let i = 0;
  while (i < words.length && (isAssignment(words[i]) || LEADING_KEYWORDS.has(words[i])))
    i++;
  return HEADER_KEYWORDS.has(words[i] ?? "") ? [] : words.slice(i);
};
var readsOnly = ({ words }) => {
  const [name, ...rest] = commandWords(words);
  if (name === undefined)
    return true;
  const args = rest.join(" ");
  if (name === "gh" && rest[0] === "api")
    return ghApiReadsOnly(rest.slice(1));
  if (Object.hasOwn(READ_SUBCOMMANDS, name))
    return READ_SUBCOMMANDS[name].test(args) && !(name === "git" && rest.some((a) => /^--output\b/.test(a)));
  if (!READ_COMMANDS.has(name))
    return false;
  if (name === "sed") {
    const [script, ...files] = rest.filter((a) => a !== "-n");
    return script !== undefined && /^\d+(,\d+)?p$/.test(script) && files.every((f) => !f.startsWith("-"));
  }
  if (name === "find")
    return !rest.some((a) => /^-(delete|exec|execdir|ok|okdir|fprint|fprint0|fprintf|fls)$/.test(a));
  if (name === "awk")
    return !rest.some((a) => /^(-f|--file|-i|--include|-E|--exec|-l|--load)/.test(a)) && !/system\s*\(|getline|@(include|load)|[|>]/.test(args);
  if (name === "sort")
    return !rest.some((a) => /^(-[A-Za-z]*o|--output)/.test(a));
  if (name === "uniq")
    return operandsOf(name, rest).length < 2;
  if (name === "tree")
    return !rest.some((a) => /^(-o|--output)/.test(a));
  if (name === "rg")
    return !rest.some((a) => /^--pre/.test(a));
  if (name === "pdftotext")
    return rest.at(-1) === "-";
  return true;
};
var isReadOnlyCall = (tool, input) => {
  if (READ_TOOLS.has(tool))
    return true;
  if (tool !== "Bash" && tool !== "PowerShell")
    return false;
  const command = field(input, "command");
  if (command === undefined)
    return false;
  if (/\$\(|`|<<|\btee\b/.test(command))
    return false;
  const shell = parseShell(command);
  return !shell.redirects && shell.segments.every(readsOnly);
};
var TRIVIAL_PROGRAMS = new Set(["cd", "echo", "export", "printf", "pwd", "set", "test", "true"]);
var programsOf = (command) => {
  const names = [];
  for (const part of parseShell(command).segments) {
    const name = commandWords(part.words)[0]?.split("/").pop();
    if (name && !TRIVIAL_PROGRAMS.has(name) && !names.includes(name))
      names.push(name);
  }
  return names.length > 3 ? [...names.slice(0, 3), "…"] : names;
};
var shortenPaths = (text, places) => {
  const prefix = (path) => new RegExp(`(?<![\\w.~:/-])${path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/`, "g");
  let out = text;
  if (places.cwd)
    out = out.replace(prefix(places.cwd), "");
  if (places.home)
    out = out.replace(prefix(places.home), "~/");
  return out.replace(/(?<![\w.~:/-])\/[^\s'"`;|&<>()]+/g, compactPath);
};
var VALUE_FLAGS = {
  grep: new Set(["-A", "-B", "-C", "-m", "-e", "-f", "--max-count", "--include", "--exclude", "--exclude-dir"]),
  rg: new Set(["-A", "-B", "-C", "-m", "-e", "-f", "-g", "-t", "--type", "--glob", "--max-count", "--max-depth"]),
  tree: new Set(["-L", "-P", "-I"]),
  uniq: new Set(["-f", "-s", "-w"])
};
var operandsOf = (name, args) => {
  const valued = VALUE_FLAGS[name];
  const out = [];
  for (let i = 0;i < args.length; i++) {
    const a = args[i];
    if (valued?.has(a))
      i++;
    else if (!a.startsWith("-"))
      out.push(a);
  }
  return out;
};
var describeCommand = (name, args, places) => {
  const files = (list) => list.map((f) => shortTarget(places, f)).join(", ");
  const ops = operandsOf(name, args);
  if (TRIVIAL_PROGRAMS.has(name))
    return "";
  if (name === "sed") {
    const range = args.find((a) => /^\d+(,\d+)?p$/.test(a));
    const targets = ops.filter((a) => a !== range);
    if (!range || !targets.length)
      return;
    const [from, to] = range.slice(0, -1).split(",");
    return `Read ${files(targets)} lines ${from}${to ? `–${to}` : ""}`;
  }
  if (name === "cat" || name === "less" || name === "nl")
    return ops.length ? `Read ${files(ops)}` : undefined;
  if (name === "pdftotext")
    return ops.length ? `Read ${files(ops.slice(0, 1))}` : undefined;
  if (name === "head" || name === "tail") {
    const targets = ops.filter((a) => !/^\d+$/.test(a));
    return targets.length ? `Read ${name === "head" ? "start" : "end"} of ${files(targets)}` : undefined;
  }
  if (name === "grep" || name === "rg") {
    const e = args.indexOf("-e");
    const pattern = e >= 0 ? args[e + 1] : ops[0];
    const paths = e >= 0 ? ops : ops.slice(1);
    return pattern === undefined ? undefined : `Searched ${paths.length ? files(paths) : "."} for "${pattern}"`;
  }
  if (name === "ls" || name === "tree")
    return `Listed ${ops.length ? files(ops) : "."}`;
  if (name === "find")
    return `Listed ${args[0] && !args[0].startsWith("-") ? files([args[0]]) : "."}`;
  if (name === "wc")
    return ops.length ? `Counted ${files(ops)}` : undefined;
  return;
};
var describeShell = (command, places = { cwd: "", home: "" }) => {
  if (!isReadOnlyCall("Bash", { command }))
    return;
  const vars = new Map;
  const expand = (w) => w.replace(/\$\{?([A-Za-z_][A-Za-z0-9_]*)\}?/g, (m, v) => vars.get(v) ?? m);
  const parts = [];
  for (const segment of parseShell(command).segments) {
    const words = commandWords(segment.words);
    if (!words.length) {
      for (const w of segment.words.filter(isAssignment))
        vars.set(w.slice(0, w.indexOf("=")), expand(w.slice(w.indexOf("=") + 1)));
      continue;
    }
    if (segment.piped)
      continue;
    const [name, ...args] = words.map(expand);
    if (args.some((a) => /\$\{?[A-Za-z_]/.test(a)))
      return;
    const text = describeCommand(name, args, places);
    if (text === undefined)
      return;
    if (text)
      parts.push(text);
  }
  return parts.length ? parts.join(" · ") : undefined;
};
var lines = (value) => typeof value === "string" && value !== "" ? value.replace(CONTROL, "").replace(/\n$/, "").split(`
`) : [];
var BOX_INDENT = 2;
var SHELL_FRAME = BOX_INDENT + 4;
var PASTE = /<pasted_content id="([^"]*)">\n?([\s\S]*?)\n?<\/pasted_content id="\1">/g;
var CHAT_SHARE = 0.75;
var headDot = (style) => style.smallDot ? "●" : "⬤";
var youHead = (style) => style.bubbleLabels === "small" ? "You ● " : `You  ${headDot(style)} `;
var claudeHead = (style) => {
  const label = style.agentLabel ?? "Pi";
  return style.bubbleLabels === "small" ? `● ${label}` : `${headDot(style)}  ${label}`;
};
var youColor = (theme) => theme.promptBorder ?? theme.diffAdded ?? theme.accent;
var BUBBLE_STEP = 1.3;
var darkBackground = (hex) => contrast(hex, "#000000") < contrast(hex, "#ffffff");
var bubbleBand = (background, color, hued) => {
  if (!darkBackground(background))
    return bandFrom(background, color);
  return bandFrom(background, hued ? fullHue(color) : color, BUBBLE_STEP);
};
var bubbleFill = (theme, background, color, hued = false) => background && HEX.test(background) && color && HEX.test(color) ? bubbleBand(background, color, hued) : previewBand(theme, background);
var MIDNIGHT = "#0080c0";
var replyFill = (theme, background) => theme.replyFill ?? (background && HEX.test(background) ? tint(background, MIDNIGHT, darkBackground(background) ? 0.05 : 0.06) : previewBand(theme, background));
var promptFill = (theme, background, color) => theme.promptFill ?? bubbleFill(theme, background, color, true);
var readableOn = (ink, fill, fallback) => ink && fill && fallback && HEX.test(ink) && HEX.test(fill) && contrast(ink, fill) < TEXT_CONTRAST ? fallback : ink;
var promptInk = (style) => {
  const t = style.theme;
  if (style.promptStyle === "chevron")
    return t.accent;
  if (style.promptStyle === "framed")
    return t.promptText ?? t.heading;
  return style.promptStyle === "bubble" ? t.promptText ?? readableOn(t.heading, promptFill(t, style.background, youColor(t)), t.codeText) : t.heading;
};
var isChatPrompt = (style) => style.promptStyle === "bubble" || style.promptStyle === "framed";
var promptRoom = (style, columns) => isChatPrompt(style) ? Math.floor(columns * CHAT_SHARE) : columns;
var chatWidth = (lines, room, stamp, pasted) => pasted ? room : Math.min(room, Math.max(...lines.map(width)) + stamp + 4);
var chatSize = (style, hebrew, lines, columns, time, pasted) => hebrew && mirrored(style) ? "100%" : chatWidth(lines, promptRoom(style, columns), time === undefined ? 0 : time.length + 1, pasted);
var hugsText = (style, size) => style.gridFace === true && size !== "100%";
var chatRoom = (style, size) => hugsText(style, size) ? { flexShrink: 1 } : { width: size, flexShrink: 0 };
var chatPrompt = (el, style, content, size) => {
  const color = youColor(style.theme);
  const bubble = /* @__PURE__ */ h(el.Box, {
    borderStyle: "round",
    borderColor: color,
    ...style.promptStyle === "bubble" ? { backgroundColor: promptFill(style.theme, style.background, color) } : {},
    paddingX: 1,
    ...chatRoom(style, size)
  }, content);
  return /* @__PURE__ */ h(el.Box, {
    flexDirection: "column",
    width: "100%",
    ...size === "100%" ? {} : { alignItems: "flex-end" }
  }, style.bubbleLabels === "off" ? null : /* @__PURE__ */ h(el.Text, {
    color,
    bold: true
  }, youHead(style)), hugsText(style, size) ? /* @__PURE__ */ h(el.Box, {
    flexDirection: "row",
    justifyContent: "flex-end",
    width: `${Math.round(CHAT_SHARE * 100)}%`
  }, bubble) : bubble);
};
var promptMark = (el, style, rtl, tall) => {
  const glyph = style.promptStyle === "bar" ? rtl ? " ▐" : "▌ " : rtl ? " ‹" : "› ";
  return style.promptStyle === "bar" && tall > 1 ? quoteBar(el, glyph, style.theme.accent, tall) : /* @__PURE__ */ h(el.Text, {
    color: style.theme.accent,
    bold: true
  }, glyph);
};
var renderUserPrompt = (el, style, typed, columns, time, paste) => {
  const { Box, Text } = el;
  const pastes = [];
  const text = typed.replace(PASTE, (_, _id, body) => `\x00${pastes.push(body) - 1}\x00`).replace(/^\n+|\n+$/g, "");
  const own = (line) => paste && /^\0\d+\0$/.test(line) ? pastes[Number(line.slice(1, -1))] : undefined;
  const told = (line) => line.replace(/\0(\d+)\0/g, (_, n) => `[Pasted text +${lineCount(pastes[Number(n)].split(`
`).length)}]`);
  const t = style.theme;
  const color = promptInk(style);
  const rows = text.split(`
`);
  const marked = rows.map((line) => hyperlinks(parseInline(told(line), { numbers: false, paths: false }), style));
  const lines = rows.map((line, i) => own(line) === undefined ? flowOf(style, marked[i], promptRoom(style, columns) - 4 - (time === undefined ? 0 : time.length + 1)) : null);
  const hebrew = lines.some((l) => l?.base === "R");
  const rtl = hebrew && !mirrored(style);
  const body = /* @__PURE__ */ h(Box, {
    flexDirection: "column",
    ...rtl ? { alignItems: "flex-end" } : {}
  }, rows.map((line, i) => {
    const pasted = own(line);
    if (pasted !== undefined)
      return paste(pasted, `paste${i}`);
    const flow = lines[i];
    return flow ? renderFlow(el, style, flow.lines, `p${i}`, { color, bold: style.promptStyle === "chevron" }) : /* @__PURE__ */ h(Text, {
      key: `p${i}`,
      color,
      bold: style.promptStyle === "chevron"
    }, marked[i].every((n) => n.kind === "text") ? told(line) || " " : renderInline(el, style, marked[i], `p${i}`));
  }));
  const stamp = time === undefined ? null : /* @__PURE__ */ h(Box, {
    flexShrink: 0
  }, /* @__PURE__ */ h(Text, {
    color: t.codeComment
  }, rtl ? ` ${time}` : `${time} `));
  const content = stamp === null ? body : /* @__PURE__ */ h(Box, {
    flexDirection: "row"
  }, rtl ? body : stamp, rtl ? stamp : body);
  if (isChatPrompt(style))
    return chatPrompt(el, style, content, chatSize(style, hebrew, marked.map(inlineText), columns, time, rows.some((line) => own(line) !== undefined)));
  if (style.promptStyle === "wide") {
    return /* @__PURE__ */ h(Box, {
      borderStyle: "round",
      borderColor: t.accent,
      paddingX: 1,
      alignSelf: rtl ? "flex-end" : "flex-start",
      width: "100%"
    }, content);
  }
  const room = columns - 2 - (time === undefined ? 0 : time.length + 1);
  const tall = rows.reduce((sum, line) => sum + (own(line) === undefined ? textRows(told(line), room) : own(line).split(`
`).length + 4), 0);
  const mark = promptMark(el, style, rtl, tall);
  return /* @__PURE__ */ h(Box, {
    flexDirection: "row",
    alignItems: "stretch",
    ...rtl ? { justifyContent: "flex-end" } : {}
  }, rtl ? content : mark, rtl ? mark : content);
};
var chosenLook = (style) => style.replyStyle !== "auto" ? style.replyStyle : style.promptStyle === "bubble" ? "bubble" : "off";
var replyLook = (style) => {
  const look = chosenLook(style);
  return look === "solid" && replyFill(style.theme, style.background) === undefined ? "framed" : look;
};
var fillOf = (style) => {
  const look = replyLook(style);
  return look === "framed" || look === "off" ? undefined : replyFill(style.theme, style.background);
};
var replyRoom = (style) => ({ off: 0, solid: 0, bubble: 2, bleed: 2, framed: 2 })[replyLook(style)];
var solidEdge = (width, top) => width < 2 ? (top ? "▄" : "▀").repeat(width) : top ? `▗${"▄".repeat(width - 2)}▖` : `▝${"▀".repeat(width - 2)}▘`;
var claudeColor = (theme) => theme.replyBorder ?? (theme.accent === undefined ? undefined : "claude");
var replyFrame = (el, style, body, columns) => {
  const t = style.theme;
  const fill = fillOf(style);
  if (replyLook(style) === "solid") {
    const width = columns + 2;
    return /* @__PURE__ */ h(el.Box, {
      flexDirection: "column",
      width,
      flexShrink: 0
    }, /* @__PURE__ */ h(el.Text, {
      color: fill,
      wrap: "truncate-end"
    }, solidEdge(width, true)), /* @__PURE__ */ h(el.Box, {
      flexDirection: "column",
      paddingX: 1,
      backgroundColor: fill
    }, body), /* @__PURE__ */ h(el.Text, {
      color: fill,
      wrap: "truncate-end"
    }, solidEdge(width, false)));
  }
  return /* @__PURE__ */ h(el.Box, {
    flexDirection: "column",
    flexGrow: 1,
    paddingX: 1,
    borderStyle: "round",
    borderColor: claudeColor(t),
    borderDimColor: true,
    backgroundColor: fill,
    ...replyLook(style) === "bleed" ? { borderBackground: true } : {}
  }, body);
};
var renderReply = (el, style, drawn, first, columns, corner) => {
  const room = corner ? /* @__PURE__ */ h(el.Box, {
    width: MARK2,
    flexShrink: 0
  }) : null;
  const body = /* @__PURE__ */ h(el.Box, {
    flexDirection: "column",
    rowGap: 1,
    flexGrow: 1
  }, drawn);
  if (replyLook(style) === "off") {
    return /* @__PURE__ */ h(el.Box, {
      key: "msg",
      flexDirection: "row"
    }, /* @__PURE__ */ h(el.Box, {
      width: 2,
      flexShrink: 0
    }, /* @__PURE__ */ h(el.Text, {
      color: style.theme.accent
    }, first ? "●" : " ")), body, room);
  }
  return /* @__PURE__ */ h(el.Box, {
    key: "msg",
    flexDirection: "column"
  }, first && style.bubbleLabels !== "off" ? /* @__PURE__ */ h(el.Text, {
    color: claudeColor(style.theme),
    bold: true
  }, claudeHead(style)) : null, replyFrame(el, style, /* @__PURE__ */ h(el.Box, {
    flexDirection: "row"
  }, body, room), columns));
};

// src/core/figure.tsx
var FIGURE_MAX_COLUMNS = 100;
var FIGURE_MAX_LINES = 80;
var FIGURE_SAFE_COLUMNS = 74;
var RAW_MAX_LINE = FIGURE_MAX_COLUMNS * 4;
var LISTED_GLYPHS = 8;
var FIGURE_GLYPHS = "─│┌┐└┘├┤┬┴┼═║→←►◄▲▼✓✗●○█▏■□·";
var FIGURE_HINT = [
  "A fenced block whose opening line is exactly ```figure is drawn as a text picture, as written.",
  "Prefer one over mermaid when position carries meaning: durations racing on a time axis, a screen layout, phases, before/after; mermaid stays for plain flows and charts; none for short answers, code changes or reports. The prose never retells the picture.",
  "When asked to explain, compare or plan something and pictures would help, build the reply around them, with the core on the first screen as a picture or a sentence.",
  "Figures only: color as {warn:disk full}, not nested: accent for lines, warn for risk, ok for healthy, note for time, dim for asides, strong for emphasis.",
  `At most ${FIGURE_SAFE_COLUMNS} columns, glyphs one column wide such as ${FIGURE_GLYPHS}, no emoji or tabs; markup takes no columns, so align on the drawn text and pad box rows to the top border. CJK letters take two columns, count them twice. Draw a time axis with edge ticks like ▏───▏───▏, not ├┼┤: █ fills its cell, ├┼┤ sit mid-cell.`
].join(" ");
var MARKUP = new RegExp(`\\{(${FIGURE_ROLES.join("|")})(?::([^{}]*)\\}|\\}([^{}]*)\\{\\/\\1\\})`, "g");
var MARKER = /\{([A-Za-z][\w-]*):/g;
var TEXT_FORMS = { "▶": "►", "◀": "◄" };
var ROLE_TOKENS = { accent: "diagram", warn: "codeFlag", ok: "codeString", note: "heading", dim: "codeComment", strong: "strong" };
var EMOJI_CAPABLE = /\p{Extended_Pictographic}|\p{Emoji_Presentation}|\u20e3/u;
var CONTROL2 = /[\0-\x08\x0b-\x1f\x7f-\x9f]/;
var DIRECTION_MARK = /[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/;
var INVISIBLE = /[\u00ad\u200b-\u200d\u2028\u2029\ufeff]/;
var isRole = (name) => FIGURE_ROLES.some((role) => role === name);
var isFigureLang = (lang) => lang.toLowerCase() === "figure";
var textForm = (text) => text.replace(/[▶◀]/g, (glyph) => TEXT_FORMS[glyph] ?? glyph);
var figureRuns = (line) => {
  const runs = [];
  let at = 0;
  for (const match of line.matchAll(MARKUP)) {
    const [whole, role, colonText, tagText] = match;
    const text = colonText ?? tagText ?? "";
    if (match.index > at)
      runs.push({ text: textForm(line.slice(at, match.index)) });
    if (text && isRole(role))
      runs.push({ text: textForm(text), role });
    at = match.index + whole.length;
  }
  if (at < line.length)
    runs.push({ text: textForm(line.slice(at)) });
  return runs;
};
var figureText = (line) => figureRuns(line).map((run) => run.text).join("");
var swapsTwoLetters = (name, role) => {
  if (name.length !== role.length)
    return false;
  const differ = [...name].flatMap((letter, i) => letter === role[i] ? [] : [i]);
  const [first = -1, second = -1] = differ;
  return differ.length === 2 && second === first + 1 && name[first] === role[second] && name[second] === role[first];
};
var markupMessage = (marker, drawn, lastClose) => {
  const [written, name = ""] = marker;
  if (drawn.has(marker.index))
    return;
  const lower = name.toLowerCase();
  const role = FIGURE_ROLES.find((candidate) => candidate === lower || swapsTwoLetters(lower, candidate));
  if (!role)
    return;
  if (name !== role)
    return `"${written}" is not a role, roles are ${FIGURE_ROLES.join(", ")} in lower case`;
  if (lastClose < marker.index + written.length)
    return `"${written}" is not closed, end it with }`;
  return `"${written}" holds braces, markup does not nest`;
};
var markupMessages = (line) => {
  const drawn = new Set([...line.matchAll(MARKUP)].map((match) => match.index));
  const lastClose = line.lastIndexOf("}");
  return [...line.matchAll(MARKER)].flatMap((marker) => markupMessage(marker, drawn, lastClose) ?? []);
};
var quoted = (glyphs) => {
  const distinct = [...new Set(glyphs)];
  const listed = distinct.slice(0, LISTED_GLYPHS).map((glyph) => `"${glyph}"`).join(", ");
  return distinct.length > LISTED_GLYPHS ? `${listed} and ${distinct.length - LISTED_GLYPHS} more` : listed;
};
var lineMessages = (line) => {
  const text = figureText(line);
  const glyphs = graphemes(text);
  const emoji = glyphs.filter((glyph) => EMOJI_CAPABLE.test(glyph));
  const columns = width(text);
  return [
    ...columns > FIGURE_MAX_COLUMNS ? [`${columns} columns wide, at most ${FIGURE_MAX_COLUMNS}`] : [],
    ...text.includes("\t") ? ["tab, use spaces"] : [],
    ...CONTROL2.test(text) ? ["control character, use plain text"] : [],
    ...DIRECTION_MARK.test(text) ? ["direction mark, use plain text"] : [],
    ...INVISIBLE.test(text) ? ["invisible character, use plain text"] : [],
    ...emoji.length ? [`${quoted(emoji)} may draw as an emoji, use a text glyph`] : [],
    ...markupMessages(line)
  ];
};
var withoutTrailingBlanks = (lines) => {
  let end = lines.length;
  while (end > 0 && !lines[end - 1]?.trim())
    end--;
  return lines.slice(0, end);
};
var checkFigure = (lines, first = 0) => lines.flatMap((line, index) => lineMessages(line).map((message) => ({ line: first + index + 1, message })));
var leadingBlanks = (lines) => {
  const start = lines.findIndex((line) => line.trim());
  return start < 0 ? lines.length : start;
};
var ROLE_HUES = { warn: 0, ok: 120, note: 45 };
var INK = ["accent", "heading", "tableHeader", "emphasis", "inlineCode", "codeCommand", "codeFlag", "codeString", "link", "path", "number", "bullet", "quote"];
var HEX2 = /^#(?:[0-9a-f]{3}){1,2}$/i;
var RGB = /^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/i;
var channelsOf = (color) => {
  const value = color.trim();
  if (HEX2.test(value)) {
    const full = value.length === 4 ? [...value.slice(1)].map((digit) => digit + digit).join("") : value.slice(1);
    const [r = 0, g = 0, b = 0] = [0, 2, 4].map((at) => parseInt(full.slice(at, at + 2), 16));
    return [r, g, b];
  }
  const rgb = RGB.exec(value);
  return rgb ? [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])] : undefined;
};
var colorKey = (channels) => channels.join(",");
var hueOf = (channels) => {
  const [r, g, b] = channels.map((channel) => Math.min(channel, 255) / 255);
  const max = Math.max(r, g, b);
  const spread = max - Math.min(r, g, b);
  const lightness = (max + max - spread) / 2;
  const saturation = spread === 0 ? 0 : spread / (1 - Math.abs(2 * lightness - 1));
  const sector = spread === 0 ? 0 : max === r ? (g - b) / spread % 6 : max === g ? (b - r) / spread + 2 : (r - g) / spread + 4;
  return { hue: (sector * 60 + 360) % 360, saturation };
};
var hueDistance = (a, b) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));
var pickedRoles = new WeakMap;
var figureRoleColors = (theme) => {
  const known = pickedRoles.get(theme);
  if (known)
    return known;
  const inks = [...new Set(INK.map((token) => theme[token]).filter((color) => color !== undefined))].flatMap((color) => {
    const channels = channelsOf(color);
    return channels ? [{ color, key: colorKey(channels), ...hueOf(channels) }] : [];
  }).filter((ink) => ink.saturation > 0.15);
  const frame = theme.diagram === undefined ? undefined : channelsOf(theme.diagram);
  const taken = new Set(frame ? [colorKey(frame)] : []);
  const picked = {};
  for (const role of Object.keys(ROLE_HUES)) {
    const [best] = inks.filter((ink) => !taken.has(ink.key)).sort((a, b) => hueDistance(a.hue, ROLE_HUES[role]) - hueDistance(b.hue, ROLE_HUES[role]));
    if (!best)
      continue;
    picked[role] = best.color;
    taken.add(best.key);
  }
  pickedRoles.set(theme, picked);
  return picked;
};
var isHued = (role) => (role in ROLE_HUES);
var runColor = (style, role) => {
  if (!role)
    return style.theme.diagramText;
  const own = style.theme[ROLE_TOKENS[role]];
  if (!isHued(role) || own !== undefined && !channelsOf(own))
    return own;
  return figureRoleColors(style.theme)[role] ?? own;
};
var isBold = (style, role) => role === "strong" || role === "warn" && !runColor(style, "warn");
var runInk = (style, role) => ({ color: runColor(style, role), ...isBold(style, role) ? { bold: true } : {}, ...role === "dim" && !style.theme.codeComment ? { dim: true } : {} });
var heldRuns = (style, runs) => {
  const hold = !hasRtl(runs.map((run) => run.text).join("")) ? null : mirrored(style) ? holdText : style.shape === "engine" ? holdEngine : style.reorder && style.shape === "visual" ? holdVisual : null;
  const chars = runs.flatMap((run) => [...run.text]);
  const roles = runs.flatMap((run) => [...run.text].map(() => run.role));
  const base = hold ? hold(chars) : asIs(chars);
  const { cells, from } = mirrored(style) ? led(chars, base) : base;
  const held = [];
  cells.forEach((ch, p) => {
    const role = roles[from[p]];
    const last = held.at(-1);
    if (last && last.role === role)
      last.text += ch;
    else
      held.push(role ? { text: ch, role } : { text: ch });
  });
  return held;
};
var figureElement = ({ Box, Text }, style, rows, key) => /* @__PURE__ */ h(Box, {
  key,
  flexDirection: "column",
  paddingLeft: mirrored(style) ? 0 : 2
}, rows.map((row, i) => {
  const runs = heldRuns(style, row);
  return /* @__PURE__ */ h(Text, {
    key: `${key}.${i}`,
    ...heldLtr(style),
    ...artFace(style)
  }, runs.length ? runs.map((run, r) => /* @__PURE__ */ h(Text, {
    key: `r${r}`,
    color: runColor(style, run.role),
    bold: isBold(style, run.role),
    dimColor: run.role === "dim" && !style.theme.codeComment
  }, run.text)) : " ");
}));
var TOP_LEFT = "┌╔╭";
var TOP_RIGHT = "┐╗╮";
var BOTTOM_LEFT = "└╚╰";
var BOTTOM_RIGHT = "┘╝╯";
var SIDE = "│║├┤┼╟╢╠╣";
var RULE = "─═";
var MAX_REFRAMES = 200;
var isOf = (set, glyph) => !!glyph && set.includes(glyph);
var cellsOf = (runs) => runs.flatMap((run) => cells(run.text).map((glyph) => ({ glyph, role: run.role })));
var runsOf = (row) => row.reduce((runs, cell) => {
  const last = runs.at(-1);
  if (last && last.role === cell.role)
    last.text += cell.glyph;
  else
    runs.push(cell.role ? { text: cell.glyph, role: cell.role } : { text: cell.glyph });
  return runs;
}, []);
var nearest = (row, from, target, set) => {
  let best = -1;
  row.forEach((cell, column) => {
    if (column > from && isOf(set, cell.glyph) && (best < 0 || Math.abs(column - target) < Math.abs(best - target)))
      best = column;
  });
  return best;
};
var frameAt = (grid, top, left) => {
  const row = grid[top];
  const corner = row.findIndex((cell, column) => column > left && (isOf(TOP_RIGHT, cell.glyph) || isOf(TOP_LEFT, cell.glyph)));
  if (corner < 0 || !isOf(TOP_RIGHT, row[corner]?.glyph))
    return;
  const edges = [corner];
  for (let line = top + 1;line < grid.length; line++) {
    const cells = grid[line];
    const start = cells[left]?.glyph;
    if (isOf(BOTTOM_LEFT, start)) {
      const end = nearest(cells, left, corner, BOTTOM_RIGHT);
      return end < 0 ? undefined : { top, left, corner, edges: [...edges, end] };
    }
    if (!isOf(SIDE, start))
      return;
    const edge = nearest(cells, left, corner, SIDE);
    if (edge < 0)
      return;
    edges.push(edge);
  }
  return;
};
var framesOf = (grid) => grid.flatMap((row, top) => row.flatMap((cell, left) => isOf(TOP_LEFT, cell.glyph) ? [frameAt(grid, top, left)] : [])).filter((frame) => frame !== undefined).sort((a, b) => a.corner - a.left - (b.corner - b.left));
var fillOf2 = (row, edge, border) => {
  const before = row[edge - 1]?.glyph;
  return before && isOf(RULE, before) ? before : border ? "─" : " ";
};
var spareBefore = (row, edge, fill) => {
  let run = 0;
  while (row[edge - 1 - run]?.glyph === fill)
    run++;
  return Math.max(0, run - 1);
};
var blanks = (count, glyph, role) => Array.from({ length: count }, () => glyph === " " || !role ? { glyph } : { glyph, role });
var spacesAfter = (row, edge, most) => {
  let run = 0;
  while (run < most && row[edge + 1 + run]?.glyph === " ")
    run++;
  return run;
};
var firstAfter = (row, column) => row.findIndex((cell, at) => at > column && cell.glyph !== " " && cell.glyph !== "");
var place = (row, edge, target, shift, fill) => {
  if (target < edge)
    row.splice(target, edge - target);
  if (target > edge)
    row.splice(edge, 0, ...blanks(target - edge, fill, row[edge]?.role));
  if (shift > 0)
    row.splice(target + 1, 0, ...blanks(shift, " "));
  if (shift < 0)
    row.splice(target + 1, spacesAfter(row, target, -shift));
  return target !== edge || shift !== 0;
};
var pushRight = (grid, frame, frames, by) => {
  const bottom = frame.top + frame.edges.length - 1;
  const pushed = new Set(Array.from({ length: frame.edges.length }, (_, i) => frame.top + i));
  for (const other of [...frames].sort((a, b) => a.left - b.left)) {
    const rows = Array.from({ length: other.edges.length }, (_, i) => other.top + i);
    if (other.left <= frame.corner || !rows.some((row) => pushed.has(row)))
      continue;
    if (other.top <= bottom && other.top + other.edges.length - 1 >= frame.top && rows.every((row) => row >= frame.top && row <= bottom))
      continue;
    for (const row of rows) {
      if (pushed.has(row))
        continue;
      grid[row].splice(other.left, 0, ...blanks(by, " "));
      pushed.add(row);
    }
  }
};
var fit2 = (grid, frame, frames) => {
  const last = frame.edges.length - 1;
  const rows = frame.edges.map((_, i) => grid[frame.top + i]);
  const fills = frame.edges.map((edge, i) => fillOf2(rows[i], edge, i === 0 || i === last));
  const reaches = frame.edges.map((edge, i) => i === 0 ? edge : edge - spareBefore(rows[i], edge, fills[i]));
  const target = Math.max(frame.corner, ...reaches);
  const after = firstAfter(rows[0], frame.corner);
  const shifts = frame.edges.map((edge, i) => after >= 0 && firstAfter(rows[i], edge) === after ? edge - frame.corner : 0);
  const moved = frame.edges.map((edge, i) => place(rows[i], edge, target, shifts[i], fills[i])).some(Boolean);
  if (target > frame.corner)
    pushRight(grid, frame, frames, target - frame.corner);
  return moved;
};
var reframe = (rows) => {
  const grid = rows.map(cellsOf);
  for (let pass = 0;pass < MAX_REFRAMES; pass++) {
    const frames = framesOf(grid);
    if (!frames.some((frame) => fit2(grid, frame, frames)))
      break;
  }
  return grid.map(runsOf);
};
var decisions = new Map;
var drawable2 = (lines) => {
  const rows = reframe(lines.map(figureRuns));
  const texts = rows.map((runs) => runs.map((run) => run.text).join(""));
  return { rows, texts, widest: Math.max(0, ...texts.map(width)) };
};
var decide = (raw) => {
  const tooLong = raw.findIndex((line) => line.length > RAW_MAX_LINE);
  if (tooLong >= 0)
    return { note: `figure line ${tooLong + 1} is ${raw[tooLong].length} characters long` };
  if (raw.length > FIGURE_MAX_LINES * 2)
    return { note: `figure has ${raw.length} lines, at most ${FIGURE_MAX_LINES}` };
  const first = leadingBlanks(raw);
  const lines = withoutTrailingBlanks(raw.slice(first));
  if (lines.length > FIGURE_MAX_LINES)
    return { note: `figure has ${lines.length} lines, at most ${FIGURE_MAX_LINES}` };
  const [finding] = checkFigure(lines, first);
  return finding ? { note: `figure line ${finding.line}: ${finding.message}` } : drawable2(lines);
};
var drawFigure = (el, style, block, columns, key) => {
  if (block.isOpen)
    return null;
  const decision = remember(decisions, block.lines.join(`
`), () => decide(block.lines));
  if ("note" in decision)
    return decision;
  if (decision.rows.length === 0)
    return null;
  if (decision.widest > columns - 2)
    return { note: `figure is ${decision.widest} cols, ${columns - 2} fit` };
  const hues = () => decision.rows.map((row) => row.flatMap((run) => cells(run.text).map(() => runInk(style, run.role))));
  return { element: figureElement(el, style, decision.rows, key), art: decision.texts.join(`
`), hues };
};

// src/core/textart.ts
var LINE_HUE = -2;
var ARROW_HUE = -3;
var GOOD_HUE = -4;
var BAD_HUE = -5;
var fit3 = (label, max) => {
  if (width(label) <= max)
    return label;
  let out = "";
  for (const g of graphemes(label)) {
    if (width(out + g) > max - 1)
      break;
    out += g;
  }
  return `${out.trimEnd()}…`;
};
var oneLine = (label) => label.replace(/<br\s*\/?>/gi, " ").replace(/\s+/g, " ").trim();
var unquote2 = (text) => text.trim().replace(/^"(.*)"$/, "$1");
var line = (...parts) => ({ text: parts.map(([t]) => t).join(""), hue: parts.flatMap(([t, h2]) => cells(t).map(() => h2)) });
var blank2 = (rows, cols) => ({
  grid: Array.from({ length: rows }, () => Array(cols).fill(" ")),
  hues: Array.from({ length: rows }, () => Array(cols).fill(-1))
});
var paint = (c, row, col, text, hue) => cells(text).forEach((ch, k) => {
  c.grid[row][col + k] = ch;
  c.hues[row][col + k] = hue;
});
var rows = (c) => c.grid.map((row, r) => ({ text: row.join(""), hue: c.hues[r] }));
var art = (lines) => ({ text: lines.map((l) => l.text.trimEnd()).join(`
`), slices: lines.map((l) => l.hue) });
var wrap = (text, w, most) => {
  const lines = wrapRanges(text, w).map(([a, b]) => text.slice(a, b).trim());
  return lines.length > most ? [...lines.slice(0, most - 1), fit3(lines.slice(most - 1).join(" "), w)] : lines;
};
var withoutBlocks = (lines) => {
  let open = false;
  return lines.filter((l) => {
    const starts = /^accDescr\s*\{/i.test(l);
    const keep = !open && !starts;
    if (starts || open)
      open = !l.includes("}");
    return keep;
  });
};

// src/core/gitgraph.ts
var BOX = { h: "─", v: "│", cross: "┼", tee: ["├", "┤"], end: ["╰", "╯"], open: "╮", dots: { normal: "●", highlight: "■", reverse: "✗" } };
var PLAIN3 = { h: "-", v: "|", cross: "+", tee: ["+", "+"], end: ["+", "+"], open: "+", dots: { normal: "*", highlight: "#", reverse: "x" } };
var IGNORED2 = /^(accTitle|accDescr|title)\b/i;
var FLIP = { "╮": "╯", "╯": "╮", "╰": "╭", "╭": "╰" };
var STEP = 3;
var optionsOf = (text) => Object.fromEntries([...text.matchAll(/(\w+):\s*("([^"]*)"|[^\s"]+)/g)].map((m) => [m[1].toLowerCase(), m[3] ?? m[2]]));
var markOf3 = (type) => {
  const mark = (type ?? "normal").toLowerCase();
  return mark === "normal" || mark === "highlight" || mark === "reverse" ? mark : null;
};
var commit = (g, rest, label) => {
  const o = optionsOf(rest);
  const mark = markOf3(o.type);
  if (!mark || o.id && g.ids.has(o.id))
    return false;
  if (o.id)
    g.ids.set(o.id, g.current);
  g.rows.push({ kind: "commit", lane: g.current, label: label ?? o.id ?? "", tag: o.tag, mark });
  return true;
};
var merge = (g, rest) => {
  const [, name = "", more = ""] = /^("[^"]*"|\S+)\s*(.*)$/.exec(rest) ?? [];
  const from = g.names.indexOf(unquote2(name));
  const o = optionsOf(more);
  const mark = markOf3(o.type);
  if (from < 0 || from === g.current || !mark || o.id && g.ids.has(o.id))
    return false;
  if (o.id)
    g.ids.set(o.id, g.current);
  g.rows.push({ kind: "merge", from, to: g.current, label: o.id ?? "", tag: o.tag, mark });
  return true;
};
var branch = (g, rest) => {
  const name = unquote2(rest.replace(/\s+order:\s*\d+\s*$/i, ""));
  if (!name || g.names.includes(name))
    return false;
  g.names.push(name);
  g.rows.push({ kind: "fork", from: g.current, to: g.names.length - 1 });
  g.current = g.names.length - 1;
  return true;
};
var checkout = (g, rest) => {
  g.current = g.names.indexOf(unquote2(rest));
  return g.current >= 0;
};
var pick2 = (g, rest) => {
  const id = optionsOf(rest).id;
  return !!id && g.ids.has(id) && g.ids.get(id) !== g.current && commit(g, rest.replace(/\bid:\s*("[^"]*"|\S+)/, ""), `pick ${id}`);
};
var COMMANDS = { commit, merge, branch, checkout, switch: checkout, "cherry-pick": pick2 };
var parse2 = (source) => {
  const [first = "", ...rest] = withoutBlocks(source.split(`
`).map((l) => l.trim()).filter((l) => l && !l.startsWith("%%")));
  const head = /^gitGraph(?:\s+(LR|TB|BT))?\s*:?$/i.exec(first);
  if (!head)
    return null;
  const g = { names: ["main"], current: 0, ids: new Map, rows: [], upward: head[1]?.toUpperCase() === "BT" };
  for (const text of rest) {
    if (IGNORED2.test(text))
      continue;
    const [, word = "", args = ""] = /^(\S+)\s*(.*)$/.exec(text) ?? [];
    const key = word.toLowerCase();
    if (!Object.hasOwn(COMMANDS, key) || !COMMANDS[key](g, args))
      return null;
  }
  return g.rows.some((r) => r.kind !== "fork") ? g : null;
};
var lanesOf = (row) => row.kind === "commit" ? [row.lane] : [row.from, row.to];
var spans = (g) => {
  const span = g.names.map((_, i) => [i ? Infinity : 0, 0]);
  g.rows.forEach((row, r) => {
    if (row.kind === "fork")
      span[row.to][0] = r;
    for (const lane of lanesOf(row))
      span[lane][1] = r;
  });
  return span;
};
var across = (c, glyph, r, [from, to], hue, alive) => {
  const [low, high] = [Math.min(from, to), Math.max(from, to)];
  for (let x = low * STEP + 1;x < high * STEP; x++) {
    const crossed = x % STEP === 0 && alive(x / STEP, r);
    paint(c, r, x, crossed ? glyph.cross : glyph.h, crossed ? x / STEP : hue);
  }
};
var drawRow = (c, glyph, row, r, alive) => {
  if (row.kind === "commit")
    return paint(c, r, row.lane * STEP, glyph.dots[row.mark], row.lane);
  const hue = row.kind === "fork" ? row.to : row.from;
  across(c, glyph, r, [row.from, row.to], hue, alive);
  const side = row.from < row.to ? 0 : 1;
  paint(c, r, row.from * STEP, (alive(row.from, r + 1) ? glyph.tee : glyph.end)[side], row.from);
  if (row.kind === "fork")
    paint(c, r, row.to * STEP, glyph.open, row.to);
  else
    paint(c, r, row.to * STEP, glyph.dots[row.mark], row.to);
};
var labelOf = (g, row, room) => {
  if (row.kind === "fork")
    return [[fit3(g.names[row.to], room), row.to]];
  const tag = row.tag ? fit3(` [${row.tag}]`, Math.max(1, room - 2)) : "";
  const auto = row.kind === "merge" && !row.label;
  const label = fit3(auto ? `merge ${g.names[row.from]}` : row.label, Math.max(1, room - width(tag)));
  return [
    [label, auto ? LINE_HUE : -1],
    [tag, ARROW_HUE]
  ];
};
var legend = (names, cols) => {
  const out = [];
  names.forEach((name, i) => {
    const last = out.at(-1);
    const next = fit3(name, cols);
    if (last && width(last.text) + 3 + width(next) <= cols)
      out[out.length - 1] = { text: `${last.text}   ${next}`, hue: [...last.hue, -1, -1, -1, ...line([next, i]).hue] };
    else
      out.push(line([next, i]));
  });
  return out;
};
var gitGraphText = (source, ascii, columns) => {
  const g = parse2(source);
  if (!g)
    return null;
  const glyph = ascii ? PLAIN3 : BOX;
  const cols = Math.max(24, columns - 4);
  const span = spans(g);
  const alive = (lane, at) => span[lane][0] <= at && at <= span[lane][1];
  const width = g.names.length * STEP - 2;
  const c = blank2(g.rows.length, width);
  g.rows.forEach((row, r) => {
    g.names.forEach((_, lane) => alive(lane, r) && paint(c, r, lane * STEP, glyph.v, lane));
    drawRow(c, glyph, row, r, alive);
  });
  if (g.upward)
    c.grid.forEach((row) => row.forEach((ch, x) => row[x] = FLIP[ch] ?? ch));
  const room = Math.max(1, cols - width - 2);
  const drawn = rows(c).map((l, r) => {
    const parts = labelOf(g, g.rows[r], room);
    const rest = line(["  ", -1], ...parts);
    return { text: l.text + rest.text, hue: [...l.hue, ...rest.hue] };
  });
  return art([...g.upward ? drawn.reverse() : drawn, line(["", -1]), ...legend(g.names, cols)]);
};

// src/core/journey.ts
var ROUND = { h: "─", v: "│", fall: ["╮", "╰"], rise: ["╯", "╭"], dot: "●" };
var PLAIN4 = { h: "-", v: "|", fall: ["+", "+"], rise: ["+", "+"], dot: "o" };
var IGNORED3 = /^(accTitle|accDescr)\b/i;
var TASK = /^(.+?)\s*:\s*(\d+(?:\.\d+)?)\s*(?::(.*))?$/;
var GUTTER = 2;
var MIN_STEP = 8;
var MAX_STEP = 16;
var readLine = (j, text) => {
  const title = /^title\s+(.*)$/i.exec(text);
  const section = /^section\s+([^:]*)$/i.exec(text);
  if (title)
    j.title = unquote2(title[1]);
  if (section)
    j.sections.push(unquote2(section[1]));
  if (title || section)
    return true;
  if (IGNORED3.test(text))
    return true;
  const m = TASK.exec(text);
  const score = Number(m?.[2]);
  if (!m || score < 1 || score > 5)
    return false;
  const actors = (m[3] ?? "").split(",").map((a) => a.trim()).filter(Boolean);
  j.tasks.push({ name: oneLine(unquote2(m[1])), score, actors, section: j.sections.length - 1 });
  return true;
};
var parse3 = (source) => {
  const lines = source.split(`
`).map((l) => l.replace(/#.*$/, "").trim()).filter((l) => l && !l.startsWith("%%"));
  const [first = "", ...rest] = withoutBlocks(lines);
  if (!/^journey$/i.test(first))
    return null;
  const j = { sections: [], tasks: [] };
  for (const text of rest)
    if (!readLine(j, text))
      return null;
  return j.tasks.length ? j : null;
};
var level = (score) => 5 - Math.round(score);
var mood = (score) => score >= 4 ? GOOD_HUE : score <= 2 ? BAD_HUE : -1;
var link = (c, g, [r1, c1], [r2, c2]) => {
  if (r1 === r2)
    return paint(c, r1, c1 + 1, g.h.repeat(c2 - c1 - 1), LINE_HUE);
  const m = Math.floor((c1 + c2) / 2);
  const [turn, land] = r2 > r1 ? g.fall : g.rise;
  paint(c, r1, c1 + 1, g.h.repeat(m - c1 - 1) + turn, LINE_HUE);
  for (let r = Math.min(r1, r2) + 1;r < Math.max(r1, r2); r++)
    paint(c, r, m, g.v, LINE_HUE);
  paint(c, r2, m, land + g.h.repeat(c2 - m - 1), LINE_HUE);
};
var spans2 = (tasks) => tasks.reduce((out, t, i) => {
  const last = out.at(-1);
  if (last && last[0] === t.section)
    last[1]++;
  else
    out.push([t.section, 1, i]);
  return out;
}, []);
var sectionLine = (j, g, step) => {
  if (!j.sections.length)
    return [];
  const parts = spans2(j.tasks).map(([section, count]) => {
    const room = count * step - 1;
    const name = section < 0 ? "" : fit3(j.sections[section], room);
    const gap = room - width(name);
    const rule = name && gap >= 2 ? ` ${g.h.repeat(gap - 1)}` : " ".repeat(gap);
    return [`${name}${rule} `, section];
  });
  return [line([" ".repeat(GUTTER), -1], ...parts)];
};
var labels = (texts, step, hue) => {
  const wrapped = texts.map((t) => t ? wrap(t, step - 1, 2) : []);
  return Array.from({ length: Math.max(0, ...wrapped.map((w) => w.length)) }, (_, r) => line([" ".repeat(GUTTER), -1], ...wrapped.map((w) => {
    const text = w[r] ?? "";
    const left = Math.floor((step - 1 - width(text)) / 2);
    return [" ".repeat(left) + text + " ".repeat(step - left - width(text)), hue];
  })));
};
var across2 = (j, g, cols) => {
  const step = Math.min(MAX_STEP, Math.floor((cols - GUTTER) / j.tasks.length));
  if (step < MIN_STEP)
    return null;
  const centre = (i) => GUTTER + i * step + Math.floor((step - 1) / 2);
  const c = blank2(5, GUTTER + j.tasks.length * step);
  paint(c, 0, 0, "5", LINE_HUE);
  paint(c, 4, 0, "1", LINE_HUE);
  j.tasks.forEach((t, i) => {
    const next = j.tasks[i + 1];
    if (next)
      link(c, g, [level(t.score), centre(i)], [level(next.score), centre(i + 1)]);
    paint(c, level(t.score), centre(i), g.dot, mood(t.score));
  });
  return [...sectionLine(j, g, step), ...rows(c), ...labels(j.tasks.map((t) => t.name), step, -1), ...labels(j.tasks.map((t) => t.actors.join(", ")), step, LINE_HUE)];
};
var down = (j, g, cols) => {
  const indent = j.sections.length ? "  " : "";
  const nameWidth = Math.max(6, Math.min(Math.max(...j.tasks.map((t) => width(t.name))), cols - indent.length - 18));
  const scoreWidth = Math.max(...j.tasks.map((t) => String(t.score).length));
  return spans2(j.tasks).flatMap(([section, count, start]) => {
    const head = section < 0 ? [] : [line([fit3(j.sections[section], cols), section])];
    return [
      ...head,
      ...j.tasks.slice(start, start + count).map((t) => {
        const name = fit3(t.name, nameWidth);
        const used = indent.length + nameWidth + 13 + scoreWidth;
        const filled = 4 - level(t.score);
        return line([indent + name + " ".repeat(nameWidth - width(name) + 1), -1], [g.h.repeat(2 * filled), LINE_HUE], [g.dot, mood(t.score)], [" ".repeat(2 * (4 - filled) + 1), -1], [String(t.score).padEnd(scoreWidth), mood(t.score)], [t.actors.length ? `  ${fit3(t.actors.join(", "), Math.max(1, cols - used))}` : "", LINE_HUE]);
      })
    ];
  });
};
var journeyText = (source, ascii, columns) => {
  const j = parse3(source);
  if (!j)
    return null;
  const g = ascii ? PLAIN4 : ROUND;
  const cols = Math.max(24, columns - 4);
  const title = j.title ? [line([fit3(j.title, cols), -1])] : [];
  return art([...title, ...across2(j, g, cols) ?? down(j, g, cols)]);
};

// src/core/kanban.ts
var ROUND2 = { h: "─", v: "│", corners: ["╭", "╮", "╰", "╯"], dot: "·" };
var PLAIN5 = { h: "-", v: "|", corners: ["+", "+", "+", "+"], dot: "-" };
var GAP = 2;
var MIN_WIDTH = 16;
var MAX_WIDTH = 32;
var MOST_LINES = 4;
var URGENT = /^(very )?high$/i;
var textOf = (body) => oneLine(unquote2(/^[^\s[\]]*\[(.*)\]$/.exec(body)?.[1] ?? body));
var metaOf = (body) => Object.fromEntries([...body.matchAll(/(\w+)\s*:\s*('[^']*'|"[^"]*"|[^,}]+)/g)].map((m) => [m[1].toLowerCase(), m[2].trim().replace(/^(['"])(.*)\1$/, "$2")]));
var nodeOf = (text) => {
  const at = text.indexOf("@{", Math.max(0, text.lastIndexOf("]")));
  const card = { text: textOf((at < 0 ? text : text.slice(0, at)).trim()), meta: at < 0 ? {} : metaOf(text.slice(at + 2)) };
  return card.text ? card : null;
};
var joined = (lines) => lines.reduce((out, l) => {
  const last = out.at(-1);
  if (last !== undefined && /@\{[^}]*$/.test(last))
    out[out.length - 1] = `${last} ${l.trim()}`;
  else
    out.push(l);
  return out;
}, []);
var parse4 = (source) => {
  const [first = "", ...rest] = joined(source.split(`
`).filter((l) => l.trim() && !l.trim().startsWith("%%")));
  if (!/^kanban$/i.test(first.trim()))
    return null;
  const columns = [];
  let indent = -1;
  for (const raw of rest) {
    const node = nodeOf(raw.trim());
    const at = raw.replace(/\t/g, "    ").search(/\S/);
    if (!node)
      return null;
    if (columns.length && at > indent)
      columns.at(-1).cards.push(node);
    else {
      columns.push({ name: node.text, cards: [] });
      indent = at;
    }
  }
  return columns.length ? columns : null;
};
var metaRows = (card, room, dot) => {
  const { assigned, ticket, priority } = card.meta;
  const plain = [assigned, ticket].filter(Boolean).join(` ${dot} `);
  const urgency = URGENT.test(priority ?? "") ? BAD_HUE : LINE_HUE;
  const tail = plain && priority ? ` ${dot} ${priority}` : priority ?? "";
  if (width(plain) + width(tail) <= room)
    return plain || tail ? [[[plain, LINE_HUE], [tail, urgency]]] : [];
  return [plain, priority].flatMap((text, i) => text ? [[[fit3(text, room), i ? urgency : LINE_HUE]]] : []);
};
var cardLines = (card, size, hue, g) => {
  const room = size - 4;
  const edge = (l, r) => line([l + g.h.repeat(size - 2) + r, hue]);
  const row = (parts) => {
    const used = parts.reduce((sum, [t]) => sum + width(t), 0);
    return line([`${g.v} `, hue], ...parts, [`${" ".repeat(Math.max(0, room - used))} ${g.v}`, hue]);
  };
  return [
    edge(g.corners[0], g.corners[1]),
    ...wrap(card.text, room, MOST_LINES).map((t) => row([[t, -1]])),
    ...metaRows(card, room, g.dot).map(row),
    edge(g.corners[2], g.corners[3])
  ];
};
var columnLines = (column, i, size, g) => {
  const count = ` ${g.dot} ${column.cards.length}`;
  const head = line([fit3(column.name, size - width(count)), i], [count, i]);
  return [head, ...column.cards.flatMap((card) => cardLines(card, size, i, g))];
};
var join3 = (a, b) => ({ text: a.text + b.text, hue: [...a.hue, ...b.hue] });
var pad2 = (l, size) => {
  const text = l?.text ?? "";
  return join3(l ?? line(["", -1]), line([" ".repeat(Math.max(0, size - width(text))), -1]));
};
var side = (columns, g, cols) => {
  const size = Math.min(MAX_WIDTH, Math.floor((cols + GAP) / columns.length) - GAP);
  if (size < MIN_WIDTH)
    return null;
  const drawn = columns.map((c, i) => columnLines(c, i, size, g));
  const gap = line([" ".repeat(GAP), -1]);
  return Array.from({ length: Math.max(...drawn.map((d) => d.length)) }, (_, r) => drawn.map((d) => pad2(d[r], size)).reduce((row, cell) => join3(join3(row, gap), cell)));
};
var stacked = (columns, g, cols) => columns.flatMap((c, i) => [...i ? [line(["", -1])] : [], ...columnLines(c, i, Math.min(cols, MAX_WIDTH * 2), g)]);
var kanbanText = (source, ascii, columns) => {
  const board = parse4(source);
  if (!board)
    return null;
  const g = ascii ? PLAIN5 : ROUND2;
  const cols = Math.max(MIN_WIDTH, columns - 4);
  return art(side(board, g, cols) ?? stacked(board, g, cols));
};

// src/core/mindmap.ts
var BOX2 = { h: "─", v: "│", top: "┌", mid: "├", bottom: "└", down: "┬", cross: "┼", side: "┤" };
var PLAIN6 = { h: "-", v: "|", top: "+", mid: "+", bottom: "`", down: "+", cross: "+", side: "+" };
var SHAPES = [
  ["((", "))"],
  ["))", "(("],
  ["{{", "}}"],
  ["(", ")"],
  [")", "("],
  ["[", "]"]
];
var shaped = (body) => {
  for (const [open, close] of SHAPES) {
    const at = body.indexOf(open);
    if (at < 0 || /\s/.test(body.slice(0, at)) || !body.endsWith(close) || body.length < at + open.length + close.length)
      continue;
    return body.slice(at + open.length, body.length - close.length);
  }
  return body;
};
var unmark = (text) => text.replace(/(\*\*|__)(.+?)\1|([*_])(.+?)\3/g, "$2$4");
var labelOf2 = (text) => {
  const body = unquote2(shaped(text.replace(/\s*:::[\w\s-]*$/, "")));
  const markdown = /^`(.*)`$/.exec(body);
  return oneLine(markdown ? unmark(markdown[1]) : body);
};
var attach = (stack, indent, node) => {
  while (stack.length && stack.at(-1)[0] >= indent)
    stack.pop();
  stack.at(-1)?.[1].kids.push(node);
  const root = !stack.length;
  stack.push([indent, node]);
  return root;
};
var parse5 = (source) => {
  const lines = source.split(`
`).filter((l) => l.trim() && !l.trim().startsWith("%%"));
  if (!/^mindmap$/i.test(lines.shift()?.trim() ?? ""))
    return null;
  const stack = [];
  let root;
  for (const raw of lines) {
    if (/^::icon\(|^:::/.test(raw.trim()))
      continue;
    const label = labelOf2(raw.trim());
    if (!label)
      return null;
    const node = { label, kids: [], row: 0 };
    if (!attach(stack, raw.replace(/\t/g, "    ").search(/\S/), node))
      continue;
    if (root)
      return null;
    root = node;
  }
  return root ?? null;
};
var placeRows = (n, next) => {
  if (!n.kids.length)
    return n.row = next.row++;
  const rows = n.kids.map((k) => placeRows(k, next));
  return n.row = Math.floor((rows[0] + rows.at(-1)) / 2);
};
var widths = (n, depth = 0, out = []) => {
  out[depth] = Math.max(out[depth] ?? 0, width(n.label));
  for (const k of n.kids)
    widths(k, depth + 1, out);
  return out;
};
var joint = (g, r, kid, [first, last, at]) => {
  if (first === last)
    return g.h;
  if (r === first)
    return r === at ? g.down : g.top;
  if (r === last)
    return g.bottom;
  if (kid)
    return r === at ? g.cross : g.mid;
  return r === at ? g.side : g.v;
};
var drawNode = (c, g, x, n, depth, hue) => {
  const left = x[depth];
  paint(c, n.row, left, n.label, depth === 0 ? ARROW_HUE : depth === 1 ? hue : -1);
  if (!n.kids.length)
    return;
  const arm = depth === 0 ? LINE_HUE : hue;
  const spine = x[depth + 1] - 3;
  const span = [n.kids[0].row, n.kids.at(-1).row, n.row];
  const kidRows = new Set(n.kids.map((k) => k.row));
  paint(c, n.row, left + width(n.label), ` ${g.h.repeat(spine - left - width(n.label) - 1)}`, arm);
  for (let r = span[0];r <= span[1]; r++)
    paint(c, r, spine, joint(g, r, kidRows.has(r), span), arm);
  n.kids.forEach((k, i) => {
    const own = depth === 0 ? i : hue;
    paint(c, k.row, spine + 1, `${g.h} `, own);
    drawNode(c, g, x, k, depth + 1, own);
  });
};
var flat = (n, depth = 0) => [[n, depth], ...n.kids.flatMap((k) => flat(k, depth + 1))];
var across3 = (root, g, cols) => {
  const x = widths(root).reduce((at, size, d) => [...at, at[d] + size + 5], [0]);
  const span = Math.max(...flat(root).map(([n, d]) => x[d] + width(n.label)));
  if (span > cols)
    return null;
  const next = { row: 0 };
  placeRows(root, next);
  const c = blank2(next.row, span);
  drawNode(c, g, x, root, 0, 0);
  return rows(c);
};
var outline = (root, g, cols) => {
  const out = [line([fit3(root.label, cols), ARROW_HUE])];
  const walk = (kids, prefix, depth, hue) => kids.forEach((k, i) => {
    const last = i === kids.length - 1;
    const own = hue ?? i;
    const glyph = depth === 1 ? LINE_HUE : own;
    const room = cols - prefix.reduce((sum, [t]) => sum + width(t), 0) - 3;
    out.push(line(...prefix, [last ? g.bottom : g.mid, glyph], [`${g.h} `, own], [fit3(k.label, Math.max(1, room)), depth === 1 ? own : -1]));
    walk(k.kids, [...prefix, [last ? "   " : `${g.v}  `, glyph]], depth + 1, own);
  });
  walk(root.kids, [], 1);
  return out;
};
var mindmapText = (source, ascii, columns) => {
  const root = parse5(source);
  if (!root)
    return null;
  const g = ascii ? PLAIN6 : BOX2;
  const cols = Math.max(20, columns - 4);
  return art(across3(root, g, cols) ?? outline(root, g, cols));
};

// src/core/quadrant.ts
var MARKS = "123456789abcdefghijklmnopqrstuvwxyz";
var IGNORED4 = /^(classDef|accTitle|accDescr)\b/i;
var POINT = /^(.+?)(?::::[\w-]+)?\s*:\s*\[\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\]/;
var axisOf = (text) => {
  const [from = "", to] = text.split("-->").map(unquote2);
  return [from, to || undefined];
};
var pointOf = (line) => {
  const m = POINT.exec(line);
  if (!m)
    return;
  const [x, y] = [Number(m[2]), Number(m[3])];
  return x >= 0 && x <= 1 && y >= 0 && y <= 1 ? { name: unquote2(m[1]), x, y } : null;
};
var readLine2 = (q, line) => {
  const named = /^(title|x-axis|y-axis|quadrant-([1-4]))\s+(.*)$/i.exec(line);
  if (named) {
    const [key, slot, text] = [named[1].toLowerCase(), named[2], named[3]];
    if (slot)
      q.names[Number(slot) - 1] = unquote2(text);
    else if (key === "title")
      q.title = unquote2(text);
    else
      q[key === "x-axis" ? "x" : "y"] = axisOf(text);
    return true;
  }
  if (IGNORED4.test(line))
    return true;
  const point = pointOf(line);
  if (point)
    q.points.push(point);
  return !!point;
};
var parse6 = (source) => {
  const [first = "", ...rest] = source.split(`
`).map((l) => l.trim()).filter((l) => l && !l.startsWith("%%"));
  if (!/^quadrantChart$/i.test(first))
    return null;
  const q = { names: [], points: [] };
  for (const line of rest)
    if (!readLine2(q, line))
      return null;
  return q.points.length <= MARKS.length && (q.points.length || q.names.some(Boolean)) ? q : null;
};
var canvas = (rows, cols) => ({
  grid: Array.from({ length: rows }, () => Array(cols).fill(" ")),
  hues: Array.from({ length: rows }, () => Array(cols).fill(-1)),
  taken: Array.from({ length: rows }, () => Array(cols).fill(false))
});
var put = (c, row, col, text, hue = -1) => cells(text).forEach((ch, k) => {
  if (col + k < 0 || col + k >= c.grid[row].length)
    return;
  c.grid[row][col + k] = ch;
  c.hues[row][col + k] = hue;
  c.taken[row][col + k] = true;
});
var drawAxes = (c, mid, middle, ascii) => {
  c.grid[middle].fill(ascii ? "-" : "─");
  c.hues[middle].fill(LINE_HUE);
  c.grid.forEach((row, r) => {
    row[mid] = ascii ? "|" : "│";
    c.hues[r][mid] = LINE_HUE;
  });
  c.grid[middle][mid] = ascii ? "+" : "┼";
};
var drawNames = (c, names, mid) => {
  const [rows, cols] = [c.grid.length, c.grid[0].length];
  const room = mid - 3;
  const [q1, q2, q3, q4] = [0, 1, 2, 3].map((i) => fit3(names[i] ?? "", room));
  put(c, 0, 1, q2);
  put(c, 0, cols - 1 - width(q1), q1);
  put(c, rows - 1, 1, q3);
  put(c, rows - 1, cols - 1 - width(q4), q4);
};
var sameSide = (at, axis, side) => at !== axis && (side === 0 || Math.sign(at - axis) === side);
var nearest2 = (c, [row, col], [middle, mid], [down, right]) => {
  let best;
  let far = Infinity;
  c.taken.forEach((line, r) => {
    if (!sameSide(r, middle, down))
      return;
    line.forEach((taken, k) => {
      const d = 4 * (r - row) ** 2 + (k - col) ** 2;
      if (d >= far || taken || line[k - 1] || line[k + 1] || !sameSide(k, mid, right))
        return;
      best = [r, k];
      far = d;
    });
  });
  return best;
};
var place2 = (c, p, i, middle, mid) => {
  const [rows, cols] = [c.grid.length, c.grid[0].length];
  const spot = nearest2(c, [Math.round((1 - p.y) * (rows - 1)), Math.round(p.x * (cols - 1))], [middle, mid], [Math.sign(0.5 - p.y), Math.sign(p.x - 0.5)]);
  if (spot)
    put(c, spot[0], spot[1], MARKS[i], i);
  return !!spot;
};
var centred = (text, at, cols) => Math.max(0, Math.min(at, cols - width(text)));
var pointing = (arrow, text, mid, cols) => line([" ".repeat(centred(`${arrow} ${text}`, mid, cols)), -1], [arrow, ARROW_HUE], [` ${text}`, -1]);
var yLines = (y, mid, cols, ascii) => {
  if (!y)
    return [];
  const low = fit3(y[0], cols - 2);
  if (!y[1])
    return [undefined, line([" ".repeat(centred(low, mid - Math.floor(width(low) / 2), cols)) + low, -1])];
  return [pointing(ascii ? "^" : "▲", fit3(y[1], cols - 2), mid, cols), pointing(ascii ? "v" : "▼", low, mid, cols)];
};
var xLine = (x, cols, ascii) => {
  if (!x)
    return;
  if (!x[1])
    return line([" ".repeat(Math.max(0, Math.floor((cols - width(x[0])) / 2))) + fit3(x[0], cols), -1]);
  const half = Math.floor(cols / 2) - 1;
  const [left, right] = [` ${fit3(x[0], half - 2)}`, `${fit3(x[1], half - 2)} `];
  return line([ascii ? "<" : "◄", ARROW_HUE], [left + " ".repeat(cols - 2 - width(left) - width(right)) + right, -1], [ascii ? ">" : "►", ARROW_HUE]);
};
var legend2 = (points, cols) => {
  const lines = [];
  let row = { text: "", hue: [] };
  points.forEach((p, i) => {
    const name = ` ${fit3(p.name, cols - 2)}`;
    if (row.text && width(`${row.text}   ${MARKS[i]}${name}`) > cols) {
      lines.push(row);
      row = { text: "", hue: [] };
    }
    const next = line([row.text ? "   " : "", -1], [MARKS[i], i], [name, -1]);
    row = { text: row.text + next.text, hue: [...row.hue, ...next.hue] };
  });
  return row.text ? [...lines, row] : lines;
};
var quadrantText = (source, ascii, columns) => {
  const q = parse6(source);
  const cols = Math.max(24, Math.min(64, columns - 4));
  if (!q)
    return null;
  const rows2 = Math.max(9, Math.min(15, Math.round(cols * 0.35) | 1));
  const [mid, middle] = [Math.floor(cols / 2), Math.floor(rows2 / 2)];
  const c = canvas(rows2, cols);
  drawAxes(c, mid, middle, ascii);
  drawNames(c, q.names, mid);
  if (!q.points.every((p, i) => place2(c, p, i, middle, mid)))
    return null;
  const [top, bottom] = yLines(q.y, mid, cols, ascii);
  const plot = rows(c);
  const out = [q.title ? line([fit3(q.title, cols), -1]) : undefined, top, ...plot, bottom, xLine(q.x, cols, ascii), ...legend2(q.points, cols)].filter((l) => !!l);
  return art(out);
};

// src/core/svg.ts
var SIZE2 = 10;
var CELL = 6;
var LINE = 12;
var PAD = 6;
var PIXELS = 1.4;
var FACE = "ui-monospace, 'SF Mono', Menlo, Consolas, 'DejaVu Sans Mono', monospace";
var SVG_CELL_ASPECT = LINE / CELL;
var px = (n) => String(Math.round(n * 100) / 100);
var fills = (line, row, foreground) => line.flatMap((glyph) => (glyph.fill ?? []).map(([x0, y0, x1, y1]) => ({ x: glyph.at + x0, y: row + y0, w: x1 - x0, h: y1 - y0, ink: hex(...glyph.color ?? foreground) })));
var joined2 = (rects, line, at, size) => [...rects].sort((a, b) => line(a).localeCompare(line(b)) || a[at] - b[at]).reduce((out, rect) => {
  const last = out.at(-1);
  if (last && line(last) === line(rect) && last[at] + last[size] === rect[at])
    last[size] += rect[size];
  else
    out.push({ ...rect });
  return out;
}, []);
var merged2 = (rects) => joined2(joined2(rects, (r) => `${r.y}:${r.h}:${r.ink}`, "x", "w"), (r) => `${r.x}:${r.w}:${r.ink}`, "y", "h");
var rect = ({ x, y, w, h: h2, ink }) => `<rect x="${px(PAD + x * CELL)}" y="${px(PAD + y * LINE)}" width="${px(w * CELL)}" height="${px(h2 * LINE)}" fill="${ink}"/>`;
var look = (glyph, foreground) => `fill="${hex(...glyph.color ?? foreground)}"${glyph.bold ? ' font-weight="bold"' : ""}${glyph.italic ? ' font-style="italic"' : ""}`;
var sameLook = (a, b) => a.color?.join() === b.color?.join() && a.bold === b.bold && a.italic === b.italic;
var runs = (line) => line.filter((glyph) => !glyph.fill).reduce((out, glyph) => {
  const last = out.at(-1);
  if (last && sameLook(last[0], glyph))
    last.push(glyph);
  else
    out.push([glyph]);
  return out;
}, []);
var text2 = (run, row, foreground) => `<text x="${run.map((glyph) => px(PAD + glyph.at * CELL)).join(" ")}" y="${px(PAD + row * LINE + SIZE2)}" ${look(run[0], foreground)}>${escapeHtml(run.map((glyph) => glyph.text).join(""))}</text>`;
var artSvg = ({ lines, columns, foreground, background }) => {
  const width = columns * CELL + 2 * PAD;
  const height = lines.length * LINE + 2 * PAD;
  const marks = [...merged2(lines.flatMap((line, row) => fills(line, row, foreground))).map(rect), ...lines.flatMap((line, row) => runs(line).map((run) => text2(run, row, foreground)))];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${px(width * PIXELS)}" height="${px(height * PIXELS)}" viewBox="0 0 ${width} ${height}" font-family="${FACE}" font-size="${SIZE2}" shape-rendering="crispEdges"><rect width="100%" height="100%" rx="6" fill="${hex(...background)}"/>${marks.join("")}</svg>`;
};

// src/core/vendor/mermaid-text.js
function normalizeBrTags(label) {
  return (label.startsWith('"') && label.endsWith('"') ? label.slice(1, -1) : label).replace(/<br\s*\/?>/gi, `
`).replace(/\\n/g, `
`).replace(/<\/?(?:sub|sup|small|mark)\s*>/gi, "").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(?<!\*)\*([^\s*](?:[^*]*[^\s*])?)\*(?!\*)/g, "<i>$1</i>").replace(/~~(.+?)~~/g, "<s>$1</s>");
}
function parseMermaid(text) {
  let lines = text.split(`
`).map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith("%%"));
  if (lines.length === 0)
    throw new Error("Empty mermaid diagram");
  let header = lines[0];
  return /^stateDiagram(-v2)?\s*$/i.test(header) ? parseStateDiagram(lines) : parseFlowchart(lines);
}
function parseFlowchart(lines) {
  let headerMatch = lines[0].match(/^(?:graph|flowchart)\s+(TD|TB|LR|BT|RL)\s*$/i);
  if (!headerMatch)
    throw new Error(`Invalid mermaid header: "${lines[0]}". Expected "graph TD", "flowchart LR", "stateDiagram-v2", etc.`);
  let graph = {
    direction: headerMatch[1].toUpperCase(),
    nodes: /* @__PURE__ */ new Map,
    edges: [],
    subgraphs: [],
    classDefs: /* @__PURE__ */ new Map,
    classAssignments: /* @__PURE__ */ new Map,
    nodeStyles: /* @__PURE__ */ new Map,
    linkStyles: /* @__PURE__ */ new Map
  }, subgraphStack = [];
  for (let i = 1;i < lines.length; i++) {
    let line = lines[i], classDefMatch = line.match(/^classDef\s+(\w+)\s+(.+)$/);
    if (classDefMatch) {
      let name = classDefMatch[1], propsStr = classDefMatch[2], props = parseStyleProps(propsStr);
      graph.classDefs.set(name, props);
      continue;
    }
    let classAssignMatch = line.match(/^class\s+([\w,-]+)\s+(\w+)$/);
    if (classAssignMatch) {
      let nodeIds = classAssignMatch[1].split(",").map((s) => s.trim()), className = classAssignMatch[2];
      for (let id of nodeIds)
        graph.classAssignments.set(id, className);
      continue;
    }
    let styleMatch = line.match(/^style\s+([\w,-]+)\s+(.+)$/);
    if (styleMatch) {
      let nodeIds = styleMatch[1].split(",").map((s) => s.trim()), props = parseStyleProps(styleMatch[2]);
      for (let id of nodeIds)
        graph.nodeStyles.set(id, { ...graph.nodeStyles.get(id), ...props });
      continue;
    }
    let linkStyleMatch = line.match(/^linkStyle\s+(default|[\d,\s]+)\s+(.+)$/);
    if (linkStyleMatch) {
      let target = linkStyleMatch[1].trim(), props = parseStyleProps(linkStyleMatch[2]);
      if (target === "default")
        graph.linkStyles.set("default", { ...graph.linkStyles.get("default"), ...props });
      else {
        let indices = target.split(",").map((s) => parseInt(s.trim(), 10));
        for (let idx of indices)
          isNaN(idx) || graph.linkStyles.set(idx, { ...graph.linkStyles.get(idx), ...props });
      }
      continue;
    }
    let dirMatch = line.match(/^direction\s+(TD|TB|LR|BT|RL)\s*$/i);
    if (dirMatch && subgraphStack.length > 0) {
      subgraphStack[subgraphStack.length - 1].direction = dirMatch[1].toUpperCase();
      continue;
    }
    let subgraphMatch = line.match(/^subgraph\s+(.+)$/);
    if (subgraphMatch) {
      let rest = subgraphMatch[1].trim(), bracketMatch = rest.match(/^([\w-]+)\s*\[(.+)\]$/), id, label;
      bracketMatch ? (id = bracketMatch[1], label = normalizeBrTags(bracketMatch[2])) : (label = normalizeBrTags(rest), id = rest.replace(/\s+/g, "_").replace(/[^\w]/g, ""));
      let sg = { id, label, nodeIds: [], children: [] };
      subgraphStack.push(sg);
      continue;
    }
    if (line === "end") {
      let completed = subgraphStack.pop();
      completed && (subgraphStack.length > 0 ? subgraphStack[subgraphStack.length - 1].children.push(completed) : graph.subgraphs.push(completed));
      continue;
    }
    parseEdgeLine(line, graph, subgraphStack);
  }
  return graph;
}
function parseStateDiagram(lines) {
  let graph = {
    direction: "TD",
    nodes: /* @__PURE__ */ new Map,
    edges: [],
    subgraphs: [],
    classDefs: /* @__PURE__ */ new Map,
    classAssignments: /* @__PURE__ */ new Map,
    nodeStyles: /* @__PURE__ */ new Map,
    linkStyles: /* @__PURE__ */ new Map
  }, compositeStack = [], compositeStateIds = /* @__PURE__ */ new Set, startCount = 0, endCount = 0;
  for (let i = 1;i < lines.length; i++) {
    let line = lines[i], dirMatch = line.match(/^direction\s+(TD|TB|LR|BT|RL)\s*$/i);
    if (dirMatch) {
      compositeStack.length > 0 ? compositeStack[compositeStack.length - 1].direction = dirMatch[1].toUpperCase() : graph.direction = dirMatch[1].toUpperCase();
      continue;
    }
    let linkStyleMatch = line.match(/^linkStyle\s+(default|[\d,\s]+)\s+(.+)$/);
    if (linkStyleMatch) {
      let target = linkStyleMatch[1].trim(), props = parseStyleProps(linkStyleMatch[2]);
      if (target === "default")
        graph.linkStyles.set("default", { ...graph.linkStyles.get("default"), ...props });
      else {
        let indices = target.split(",").map((s) => parseInt(s.trim(), 10));
        for (let idx of indices)
          isNaN(idx) || graph.linkStyles.set(idx, { ...graph.linkStyles.get(idx), ...props });
      }
      continue;
    }
    let compositeMatch = line.match(/^state\s+(?:"([^"]+)"\s+as\s+)?([\w\p{L}]+)\s*\{$/u);
    if (compositeMatch) {
      let label = compositeMatch[1] ?? compositeMatch[2], id = compositeMatch[2], sg = { id, label, nodeIds: [], children: [] };
      compositeStack.push(sg), compositeStateIds.add(id), graph.nodes.delete(id);
      continue;
    }
    if (line === "}") {
      let completed = compositeStack.pop();
      completed && (compositeStack.length > 0 ? compositeStack[compositeStack.length - 1].children.push(completed) : graph.subgraphs.push(completed));
      continue;
    }
    let stateAliasMatch = line.match(/^state\s+"([^"]+)"\s+as\s+([\w\p{L}]+)\s*$/u);
    if (stateAliasMatch) {
      let label = normalizeBrTags(stateAliasMatch[1]), id = stateAliasMatch[2];
      registerStateNode(graph, compositeStack, { id, label, shape: "rounded" });
      continue;
    }
    let transitionMatch = line.match(/^(\[\*\]|[\w\p{L}-]+)\s*(-->)\s*(\[\*\]|[\w\p{L}-]+)(?:\s*:\s*(.+))?$/u);
    if (transitionMatch) {
      let sourceId = transitionMatch[1], targetId = transitionMatch[3], rawTransitionLabel = transitionMatch[4]?.trim(), edgeLabel = rawTransitionLabel ? normalizeBrTags(rawTransitionLabel) : undefined;
      sourceId === "[*]" ? (startCount++, sourceId = `_start${startCount > 1 ? startCount : ""}`, registerStateNode(graph, compositeStack, { id: sourceId, label: "", shape: "state-start" })) : compositeStateIds.has(sourceId) || ensureStateNode(graph, compositeStack, sourceId), targetId === "[*]" ? (endCount++, targetId = `_end${endCount > 1 ? endCount : ""}`, registerStateNode(graph, compositeStack, { id: targetId, label: "", shape: "state-end" })) : compositeStateIds.has(targetId) || ensureStateNode(graph, compositeStack, targetId), graph.edges.push({
        source: sourceId,
        target: targetId,
        label: edgeLabel,
        style: "solid",
        hasArrowStart: false,
        hasArrowEnd: true
      });
      continue;
    }
    let stateDescMatch = line.match(/^([\w\p{L}-]+)\s*:\s*(.+)$/u);
    if (stateDescMatch) {
      let id = stateDescMatch[1], label = normalizeBrTags(stateDescMatch[2].trim());
      registerStateNode(graph, compositeStack, { id, label, shape: "rounded" });
      continue;
    }
  }
  return graph;
}
function registerStateNode(graph, compositeStack, node) {
  if (!graph.nodes.has(node.id) && graph.nodes.set(node.id, node), compositeStack.length > 0) {
    let current = compositeStack[compositeStack.length - 1];
    current.nodeIds.includes(node.id) || current.nodeIds.push(node.id);
  }
}
function ensureStateNode(graph, compositeStack, id) {
  if (!graph.nodes.has(id))
    registerStateNode(graph, compositeStack, { id, label: id, shape: "rounded" });
  else if (compositeStack.length > 0) {
    let current = compositeStack[compositeStack.length - 1];
    current.nodeIds.includes(id) || current.nodeIds.push(id);
  }
}
function parseStyleProps(propsStr) {
  let cleaned = propsStr.replace(/;\s*$/, ""), props = {};
  for (let pair of cleaned.split(",")) {
    let colonIdx = pair.indexOf(":");
    if (colonIdx > 0) {
      let key = pair.slice(0, colonIdx).trim(), val = pair.slice(colonIdx + 1).trim();
      key && val && (props[key] = val);
    }
  }
  return props;
}
var ARROW_REGEX = /^(<)?(-->|-.->|==>|---|-\.-|===)(?:\|([^|]*)\|)?/;
var TEXT_ARROW_REGEX = /^(<)?(--|-\.|==)\s+(.+?)\s+(-->|---|\.\->|-\.\-|==>|===)/;
var NODE_PATTERNS = [
  { regex: /^((?:\w|-(?![-.>]))+)\(\(\((.+?)\)\)\)/, shape: "doublecircle" },
  { regex: /^((?:\w|-(?![-.>]))+)\(\[(.+?)\]\)/, shape: "stadium" },
  { regex: /^((?:\w|-(?![-.>]))+)\(\((.+?)\)\)/, shape: "circle" },
  { regex: /^((?:\w|-(?![-.>]))+)\[\[(.+?)\]\]/, shape: "subroutine" },
  { regex: /^((?:\w|-(?![-.>]))+)\[\((.+?)\)\]/, shape: "cylinder" },
  { regex: /^((?:\w|-(?![-.>]))+)\[\/(.+?)\\\]/, shape: "trapezoid" },
  { regex: /^((?:\w|-(?![-.>]))+)\[\\(.+?)\/\]/, shape: "trapezoid-alt" },
  { regex: /^((?:\w|-(?![-.>]))+)>(.+?)\]/, shape: "asymmetric" },
  { regex: /^((?:\w|-(?![-.>]))+)\{\{(.+?)\}\}/, shape: "hexagon" },
  { regex: /^((?:\w|-(?![-.>]))+)\[(.+?)\]/, shape: "rectangle" },
  { regex: /^((?:\w|-(?![-.>]))+)\((.+?)\)/, shape: "rounded" },
  { regex: /^((?:\w|-(?![-.>]))+)\{(.+?)\}/, shape: "diamond" }
];
var BARE_NODE_REGEX = /^((?:\w|-(?![-.>]))+)/;
var CLASS_SHORTHAND_REGEX = /^:::([\w][\w-]*)/;
function parseEdgeLine(line, graph, subgraphStack) {
  let remaining = line.trim(), firstGroup = consumeNodeGroup(remaining, graph, subgraphStack);
  if (!firstGroup || firstGroup.ids.length === 0)
    return;
  remaining = firstGroup.remaining.trim();
  let prevGroupIds = firstGroup.ids;
  for (;remaining.length > 0; ) {
    let hasArrowStart, style, hasArrowEnd, edgeLabel, arrowMatch = remaining.match(ARROW_REGEX);
    if (arrowMatch) {
      hasArrowStart = !!arrowMatch[1];
      let arrowOp = arrowMatch[2], rawEdgeLabel = arrowMatch[3]?.trim();
      edgeLabel = rawEdgeLabel ? normalizeBrTags(rawEdgeLabel) : undefined, remaining = remaining.slice(arrowMatch[0].length).trim(), style = arrowStyleFromOp(arrowOp), hasArrowEnd = arrowOp.endsWith(">");
    } else {
      let textMatch = remaining.match(TEXT_ARROW_REGEX);
      if (!textMatch)
        break;
      hasArrowStart = !!textMatch[1];
      let rawLabel = textMatch[3].trim();
      edgeLabel = rawLabel ? normalizeBrTags(rawLabel) : undefined;
      let openOp = textMatch[2], closeOp = textMatch[4];
      remaining = remaining.slice(textMatch[0].length).trim(), style = textArrowStyleFromOps(openOp, closeOp), hasArrowEnd = closeOp.endsWith(">");
    }
    let nextGroup = consumeNodeGroup(remaining, graph, subgraphStack);
    if (!nextGroup || nextGroup.ids.length === 0)
      break;
    remaining = nextGroup.remaining.trim();
    for (let sourceId of prevGroupIds)
      for (let targetId of nextGroup.ids)
        graph.edges.push({
          source: sourceId,
          target: targetId,
          label: edgeLabel,
          style,
          hasArrowStart,
          hasArrowEnd
        });
    prevGroupIds = nextGroup.ids;
  }
}
function consumeNodeGroup(text, graph, subgraphStack) {
  let first = consumeNode(text, graph, subgraphStack);
  if (!first)
    return null;
  let ids = [first.id], remaining = first.remaining.trim();
  for (;remaining.startsWith("&"); ) {
    remaining = remaining.slice(1).trim();
    let next = consumeNode(remaining, graph, subgraphStack);
    if (!next)
      break;
    ids.push(next.id), remaining = next.remaining.trim();
  }
  return { ids, remaining };
}
function consumeNode(text, graph, subgraphStack) {
  let id = null, remaining = text;
  for (let { regex, shape } of NODE_PATTERNS) {
    let match = text.match(regex);
    if (match) {
      id = match[1];
      let label = normalizeBrTags(match[2]);
      registerNode(graph, subgraphStack, { id, label, shape }), remaining = text.slice(match[0].length);
      break;
    }
  }
  if (id === null) {
    let bareMatch = text.match(BARE_NODE_REGEX);
    bareMatch && (id = bareMatch[1], graph.nodes.has(id) || registerNode(graph, subgraphStack, { id, label: id, shape: "rectangle" }), remaining = text.slice(bareMatch[0].length));
  }
  if (id === null)
    return null;
  let classMatch = remaining.match(CLASS_SHORTHAND_REGEX);
  return classMatch && (graph.classAssignments.set(id, classMatch[1]), remaining = remaining.slice(classMatch[0].length)), { id, remaining };
}
function registerNode(graph, subgraphStack, node) {
  !graph.nodes.has(node.id) && graph.nodes.set(node.id, node), trackInSubgraph(subgraphStack, node.id);
}
function trackInSubgraph(subgraphStack, nodeId) {
  if (subgraphStack.length > 0) {
    let current = subgraphStack[subgraphStack.length - 1];
    current.nodeIds.includes(nodeId) || current.nodeIds.push(nodeId);
  }
}
function arrowStyleFromOp(op) {
  return op === "-.->" || op === "-.-" ? "dotted" : op === "==>" || op === "===" ? "thick" : "solid";
}
function textArrowStyleFromOps(openOp, closeOp) {
  return openOp === "-." || closeOp === ".->" || closeOp === "-.-" ? "dotted" : openOp === "==" || closeOp === "==>" || closeOp === "===" ? "thick" : "solid";
}
var Up = { x: 1, y: 0 };
var Down = { x: 1, y: 2 };
var Left = { x: 0, y: 1 };
var Right = { x: 2, y: 1 };
var UpperRight = { x: 2, y: 0 };
var UpperLeft = { x: 0, y: 0 };
var LowerRight = { x: 2, y: 2 };
var LowerLeft = { x: 0, y: 2 };
var Middle = { x: 1, y: 1 };
function gridCoordEquals(a, b) {
  return a.x === b.x && a.y === b.y;
}
function drawingCoordEquals(a, b) {
  return a.x === b.x && a.y === b.y;
}
function gridCoordDirection(c, dir) {
  return { x: c.x + dir.x, y: c.y + dir.y };
}
function gridKey(c) {
  return `${c.x},${c.y}`;
}
var EMPTY_STYLE = { name: "", styles: {} };
var DEFAULT_ASCII_THEME = {
  fg: "#27272a",
  border: "#a1a1aa",
  line: "#71717a",
  arrow: "#52525b",
  corner: "#71717a",
  junction: "#a1a1aa"
};
function detectColorMode() {
  let proc = globalThis.process;
  if (proc) {
    if (!proc.stdout?.isTTY)
      return "none";
    let colorTerm = proc.env?.COLORTERM?.toLowerCase() ?? "", term = proc.env?.TERM?.toLowerCase() ?? "";
    return colorTerm === "truecolor" || colorTerm === "24bit" ? "truecolor" : term.includes("256color") || term.includes("256") ? "ansi256" : term && term !== "dumb" ? "ansi16" : "none";
  }
  return typeof document < "u" ? "html" : "none";
}
function parseHex2(hex) {
  let h2 = hex.replace("#", "");
  return h2.length === 3 ? {
    r: parseInt(h2[0] + h2[0], 16),
    g: parseInt(h2[1] + h2[1], 16),
    b: parseInt(h2[2] + h2[2], 16)
  } : {
    r: parseInt(h2.substring(0, 2), 16),
    g: parseInt(h2.substring(2, 4), 16),
    b: parseInt(h2.substring(4, 6), 16)
  };
}
var ESC = "\x1B[";
var RESET = `${ESC}0m`;
function truecolorFg(hex) {
  let { r, g, b } = parseHex2(hex);
  return `${ESC}38;2;${r};${g};${b}m`;
}
function rgbTo256(r, g, b) {
  let avg = (r + g + b) / 3;
  if (Math.max(Math.abs(r - avg), Math.abs(g - avg), Math.abs(b - avg)) < 10) {
    let gray = Math.round(avg / 255 * 23);
    return 232 + Math.min(23, Math.max(0, gray));
  }
  let toIndex = (v) => v < 48 ? 0 : v < 115 ? 1 : Math.min(5, Math.floor((v - 35) / 40)), ri = toIndex(r), gi = toIndex(g), bi = toIndex(b);
  return 16 + 36 * ri + 6 * gi + bi;
}
function ansi256Fg(hex) {
  let { r, g, b } = parseHex2(hex), index = rgbTo256(r, g, b);
  return `${ESC}38;5;${index}m`;
}
function ansi16Fg(hex) {
  let { r, g, b } = parseHex2(hex), luma = 0.299 * r + 0.587 * g + 0.114 * b, bright = luma > 100 ? 0 : 60, code;
  return r > 180 && g < 100 && b < 100 ? code = 31 : g > 180 && r < 100 && b < 100 ? code = 32 : r > 150 && g > 150 && b < 100 ? code = 33 : b > 180 && r < 100 && g < 100 ? code = 34 : r > 150 && b > 150 && g < 100 ? code = 35 : g > 150 && b > 150 && r < 100 ? code = 36 : luma > 200 ? code = 37 : luma < 50 ? code = 30 : code = 37, `${ESC}${code + bright}m`;
}
function escapeHtml2(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function htmlSpan(hex, text) {
  return `<span style="color:${hex}">${escapeHtml2(text)}</span>`;
}
function getRoleColor(role, theme) {
  switch (role) {
    case "text":
      return theme.fg;
    case "border":
      return theme.border;
    case "line":
      return theme.line;
    case "arrow":
      return theme.arrow;
    case "corner":
      return theme.corner ?? theme.line;
    case "junction":
      return theme.junction ?? theme.border;
    default:
      return theme.fg;
  }
}
function getAnsiColor(role, theme, mode) {
  if (mode === "none")
    return "";
  let hex = getRoleColor(role, theme);
  switch (mode) {
    case "truecolor":
      return truecolorFg(hex);
    case "ansi256":
      return ansi256Fg(hex);
    case "ansi16":
      return ansi16Fg(hex);
    default:
      return "";
  }
}
function colorizeLine(chars, roles, theme, mode) {
  if (mode === "none")
    return chars.join("");
  if (mode === "html")
    return colorizeLineHtml(chars, roles, theme);
  let result = "", currentRole = null, buffer = "";
  for (let i = 0;i < chars.length; i++) {
    let char = chars[i], role = roles[i] ?? null;
    if (char === " ") {
      buffer.length > 0 && (currentRole !== null ? result += getAnsiColor(currentRole, theme, mode) + buffer + RESET : result += buffer, buffer = "", currentRole = null), result += char;
      continue;
    }
    if (role === currentRole) {
      buffer += char;
      continue;
    }
    buffer.length > 0 && (currentRole !== null ? result += getAnsiColor(currentRole, theme, mode) + buffer + RESET : result += buffer), buffer = char, currentRole = role;
  }
  return buffer.length > 0 && currentRole !== null ? result += getAnsiColor(currentRole, theme, mode) + buffer + RESET : buffer.length > 0 && (result += buffer), result;
}
function colorizeLineHtml(chars, roles, theme) {
  let result = "", currentRole = null, buffer = "", flush = () => {
    buffer.length !== 0 && (currentRole !== null ? result += htmlSpan(getRoleColor(currentRole, theme), buffer) : result += escapeHtml2(buffer), buffer = "", currentRole = null);
  };
  for (let i = 0;i < chars.length; i++) {
    let char = chars[i], role = roles[i] ?? null;
    if (char === " ") {
      flush(), result += " ";
      continue;
    }
    if (role === currentRole) {
      buffer += char;
      continue;
    }
    flush(), buffer = char, currentRole = role;
  }
  return flush(), result;
}
function colorizeText(text, hex, mode) {
  if (mode === "none" || text.length === 0)
    return text;
  if (mode === "html")
    return htmlSpan(hex, text);
  let code;
  switch (mode) {
    case "truecolor":
      code = truecolorFg(hex);
      break;
    case "ansi256":
      code = ansi256Fg(hex);
      break;
    case "ansi16":
      code = ansi16Fg(hex);
      break;
    default:
      return text;
  }
  return `${code}${text}${RESET}`;
}
function mkCanvas(x, y) {
  let canvas = [];
  for (let i = 0;i <= x; i++) {
    let col = [];
    for (let j = 0;j <= y; j++)
      col.push(" ");
    canvas.push(col);
  }
  return canvas;
}
function copyCanvas(source) {
  let [maxX, maxY] = getCanvasSize(source);
  return mkCanvas(maxX, maxY);
}
function mkRoleCanvas(x, y) {
  let roleCanvas = [];
  for (let i = 0;i <= x; i++) {
    let col = [];
    for (let j = 0;j <= y; j++)
      col.push(null);
    roleCanvas.push(col);
  }
  return roleCanvas;
}
function increaseRoleCanvasSize(roleCanvas, newX, newY) {
  let currX = roleCanvas.length - 1, currY = (roleCanvas[0]?.length ?? 1) - 1, targetX = Math.max(newX, currX), targetY = Math.max(newY, currY), grown = mkRoleCanvas(targetX, targetY);
  for (let x = 0;x < grown.length; x++)
    for (let y = 0;y < grown[0].length; y++)
      x < roleCanvas.length && y < roleCanvas[0].length && (grown[x][y] = roleCanvas[x][y]);
  return roleCanvas.length = 0, roleCanvas.push(...grown), roleCanvas;
}
function setRole(roleCanvas, x, y, role) {
  (x >= roleCanvas.length || y >= (roleCanvas[0]?.length ?? 0)) && increaseRoleCanvasSize(roleCanvas, x, y), roleCanvas[x][y] = role;
}
function getCanvasSize(canvas) {
  return [canvas.length - 1, (canvas[0]?.length ?? 1) - 1];
}
function increaseSize(canvas, newX, newY) {
  let [currX, currY] = getCanvasSize(canvas), targetX = Math.max(newX, currX), targetY = Math.max(newY, currY), grown = mkCanvas(targetX, targetY);
  for (let x = 0;x < grown.length; x++)
    for (let y = 0;y < grown[0].length; y++)
      x < canvas.length && y < canvas[0].length && (grown[x][y] = canvas[x][y]);
  return canvas.length = 0, canvas.push(...grown), canvas;
}
var JUNCTION_CHARS = /* @__PURE__ */ new Set([
  "─",
  "│",
  "┌",
  "┐",
  "└",
  "┘",
  "├",
  "┤",
  "┬",
  "┴",
  "┼",
  "╴",
  "╵",
  "╶",
  "╷"
]);
function clearLabelGaps(canvas, label) {
  for (let y = 0;y < (label[0]?.length ?? 0); y++) {
    let xs = label.map((col, x) => col[y] !== " " ? x : -1).filter((x) => x >= 0);
    if (xs.length !== 0)
      for (let x = xs[0];x <= xs[xs.length - 1]; x++)
        label[x][y] === " " && !isAlphanumeric(canvas[x][y]) && (canvas[x][y] = " ");
  }
}
function isJunctionChar(c) {
  return JUNCTION_CHARS.has(c);
}
function isAlphanumeric(c) {
  return /^[a-zA-Z0-9]$/.test(c);
}
var JUNCTION_MAP = {
  "─": { "│": "┼", "┌": "┬", "┐": "┬", "└": "┴", "┘": "┴", "├": "┼", "┤": "┼", "┬": "┬", "┴": "┴" },
  "│": { "─": "┼", "┌": "├", "┐": "┤", "└": "├", "┘": "┤", "├": "├", "┤": "┤", "┬": "┼", "┴": "┼" },
  "┌": { "─": "┬", "│": "├", "┐": "┬", "└": "├", "┘": "┼", "├": "├", "┤": "┼", "┬": "┬", "┴": "┼" },
  "┐": { "─": "┬", "│": "┤", "┌": "┬", "└": "┼", "┘": "┤", "├": "┼", "┤": "┤", "┬": "┬", "┴": "┼" },
  "└": { "─": "┴", "│": "├", "┌": "├", "┐": "┼", "┘": "┴", "├": "├", "┤": "┼", "┬": "┼", "┴": "┴" },
  "┘": { "─": "┴", "│": "┤", "┌": "┼", "┐": "┤", "└": "┴", "├": "┼", "┤": "┤", "┬": "┼", "┴": "┴" },
  "├": { "─": "┼", "│": "├", "┌": "├", "┐": "┼", "└": "├", "┘": "┼", "┤": "┼", "┬": "┼", "┴": "┼" },
  "┤": { "─": "┼", "│": "┤", "┌": "┼", "┐": "┤", "└": "┼", "┘": "┤", "├": "┼", "┬": "┼", "┴": "┼" },
  "┬": { "─": "┬", "│": "┼", "┌": "┬", "┐": "┬", "└": "┼", "┘": "┼", "├": "┼", "┤": "┼", "┴": "┼" },
  "┴": { "─": "┴", "│": "┼", "┌": "┼", "┐": "┼", "└": "┴", "┘": "┴", "├": "┼", "┤": "┼", "┬": "┼" }
};
function mergeJunctions(c1, c2) {
  return JUNCTION_MAP[c1]?.[c2] ?? c1;
}
function mergeCanvases(base, offset, useAscii, ...overlays) {
  let [maxX, maxY] = getCanvasSize(base);
  for (let overlay of overlays) {
    let [oX, oY] = getCanvasSize(overlay);
    maxX = Math.max(maxX, oX + offset.x), maxY = Math.max(maxY, oY + offset.y);
  }
  let merged = mkCanvas(maxX, maxY);
  for (let x = 0;x <= maxX; x++)
    for (let y = 0;y <= maxY; y++)
      x < base.length && y < base[0].length && (merged[x][y] = base[x][y]);
  for (let overlay of overlays)
    for (let x = 0;x < overlay.length; x++)
      for (let y = 0;y < overlay[0].length; y++) {
        let c = overlay[x][y];
        if (c !== " ") {
          let mx = x + offset.x, my = y + offset.y, current = merged[mx][my];
          !useAscii && isJunctionChar(c) && isJunctionChar(current) ? merged[mx][my] = mergeJunctions(current, c) : isAlphanumeric(current) && isAlphanumeric(c) || (merged[mx][my] = c);
        }
      }
  return merged;
}
function canvasToString(canvas, options) {
  let [maxX, maxY] = getCanvasSize(canvas), lines = [], roleCanvas = options?.roleCanvas, colorMode = options?.colorMode ?? "none", theme = options?.theme ?? DEFAULT_ASCII_THEME;
  for (let y = 0;y <= maxY; y++)
    if (colorMode === "none" || !roleCanvas) {
      let line = "";
      for (let x = 0;x <= maxX; x++)
        line += canvas[x][y];
      lines.push(line);
    } else {
      let chars = [], roles = [];
      for (let x = 0;x <= maxX; x++)
        chars.push(canvas[x][y]), roles.push(roleCanvas[x]?.[y] ?? null);
      lines.push(colorizeLine(chars, roles, theme, colorMode));
    }
  return lines.join(`
`);
}
var VERTICAL_FLIP_MAP = {
  "▲": "▼",
  "▼": "▲",
  "◤": "◣",
  "◣": "◤",
  "◥": "◢",
  "◢": "◥",
  "^": "v",
  v: "^",
  "┌": "└",
  "└": "┌",
  "┐": "┘",
  "┘": "┐",
  "┬": "┴",
  "┴": "┬",
  "╵": "╷",
  "╷": "╵"
};
function flipCanvasVertically(canvas) {
  for (let col of canvas)
    col.reverse();
  for (let col of canvas)
    for (let y = 0;y < col.length; y++) {
      let flipped = VERTICAL_FLIP_MAP[col[y]];
      flipped && (col[y] = flipped);
    }
  return canvas;
}
function flipRoleCanvasVertically(roleCanvas) {
  for (let col of roleCanvas)
    col.reverse();
  return roleCanvas;
}
function drawText(canvas, start, text, forceOverwrite = false) {
  increaseSize(canvas, start.x + text.length, start.y);
  for (let i = 0;i < text.length; i++) {
    let x = start.x + i, current = canvas[x][start.y];
    (forceOverwrite || current === " ") && (canvas[x][start.y] = text[i]);
  }
}
function setCanvasSizeToGrid(canvas, columnWidth, rowHeight) {
  let maxX = 0, maxY = 0;
  for (let w of columnWidth.values())
    maxX += w;
  for (let h2 of rowHeight.values())
    maxY += h2;
  increaseSize(canvas, maxX - 1, maxY - 1);
}
function setRoleCanvasSizeToGrid(roleCanvas, columnWidth, rowHeight) {
  let maxX = 0, maxY = 0;
  for (let w of columnWidth.values())
    maxX += w;
  for (let h2 of rowHeight.values())
    maxY += h2;
  increaseRoleCanvasSize(roleCanvas, maxX - 1, maxY - 1);
}
function convertToAsciiGraph(parsed, config) {
  let nodeMap = /* @__PURE__ */ new Map, index = 0;
  for (let [id, mNode] of parsed.nodes) {
    let asciiNode = {
      name: id,
      displayLabel: mNode.label,
      shape: mNode.shape,
      index,
      gridCoord: null,
      drawingCoord: null,
      drawing: null,
      drawn: false,
      styleClassName: "",
      styleClass: EMPTY_STYLE
    };
    nodeMap.set(id, asciiNode), index++;
  }
  let nodes = [...nodeMap.values()], edges = [];
  for (let mEdge of parsed.edges) {
    let from = nodeMap.get(mEdge.source), to = nodeMap.get(mEdge.target);
    !from || !to || edges.push({
      from,
      to,
      text: mEdge.label ?? "",
      path: [],
      labelLine: [],
      startDir: { x: 0, y: 0 },
      endDir: { x: 0, y: 0 },
      style: mEdge.style,
      hasArrowStart: mEdge.hasArrowStart,
      hasArrowEnd: mEdge.hasArrowEnd
    });
  }
  let subgraphs = [];
  for (let mSg of parsed.subgraphs)
    convertSubgraph(mSg, null, nodeMap, subgraphs);
  deduplicateSubgraphNodes(parsed.subgraphs, subgraphs, nodeMap, parsed);
  for (let [nodeId, className] of parsed.classAssignments) {
    let node = nodeMap.get(nodeId), classDef = parsed.classDefs.get(className);
    node && classDef && (node.styleClassName = className, node.styleClass = { name: className, styles: classDef });
  }
  return {
    nodes,
    edges,
    canvas: mkCanvas(0, 0),
    roleCanvas: mkRoleCanvas(0, 0),
    grid: /* @__PURE__ */ new Map,
    columnWidth: /* @__PURE__ */ new Map,
    rowHeight: /* @__PURE__ */ new Map,
    subgraphs,
    config,
    offsetX: 0,
    offsetY: 0,
    bundles: []
  };
}
function convertSubgraph(mSg, parent, nodeMap, allSubgraphs) {
  let normalizedDirection;
  mSg.direction && (normalizedDirection = mSg.direction === "LR" || mSg.direction === "RL" ? "LR" : "TD");
  let sg = {
    name: mSg.label,
    nodes: [],
    parent,
    children: [],
    minX: 0,
    minY: 0,
    maxX: 0,
    maxY: 0,
    direction: normalizedDirection
  };
  for (let nodeId of mSg.nodeIds) {
    let node = nodeMap.get(nodeId);
    node && sg.nodes.push(node);
  }
  allSubgraphs.push(sg);
  for (let childMSg of mSg.children) {
    let child = convertSubgraph(childMSg, sg, nodeMap, allSubgraphs);
    sg.children.push(child);
    for (let childNode of child.nodes)
      sg.nodes.includes(childNode) || sg.nodes.push(childNode);
  }
  return sg;
}
function deduplicateSubgraphNodes(mermaidSubgraphs, asciiSubgraphs, nodeMap, parsed) {
  let sgMap = /* @__PURE__ */ new Map;
  buildSgMap(mermaidSubgraphs, asciiSubgraphs, sgMap);
  let nodeOwner = /* @__PURE__ */ new Map;
  function claimNodes(mSg) {
    let asciiSg = sgMap.get(mSg);
    if (asciiSg) {
      for (let child of mSg.children)
        claimNodes(child);
      for (let nodeId of mSg.nodeIds)
        nodeOwner.has(nodeId) || nodeOwner.set(nodeId, asciiSg);
    }
  }
  for (let mSg of mermaidSubgraphs)
    claimNodes(mSg);
  for (let asciiSg of asciiSubgraphs)
    asciiSg.nodes = asciiSg.nodes.filter((node) => {
      let nodeId;
      for (let [id, n] of nodeMap)
        if (n === node) {
          nodeId = id;
          break;
        }
      if (!nodeId)
        return false;
      let owner = nodeOwner.get(nodeId);
      return owner ? isAncestorOrSelf(asciiSg, owner) : true;
    });
}
function isAncestorOrSelf(candidate, target) {
  let current = target;
  for (;current !== null; ) {
    if (current === candidate)
      return true;
    current = current.parent;
  }
  return false;
}
function buildSgMap(mSgs, aSgs, result) {
  let flatMermaid = [];
  function flatten(sgs) {
    for (let sg of sgs)
      flatMermaid.push(sg), flatten(sg.children);
  }
  flatten(mSgs);
  for (let i = 0;i < flatMermaid.length && i < aSgs.length; i++)
    result.set(flatMermaid[i], aSgs[i]);
}
var MinHeap = class {
  items = [];
  size() {
    return this.items.length;
  }
  push(item) {
    this.items.push(item), this.bubbleUp(this.items.length - 1);
  }
  pop() {
    if (this.items.length === 0)
      return;
    let top = this.items[0], last = this.items.pop();
    return this.items.length > 0 && (this.items[0] = last, this.sinkDown(0)), top;
  }
  bubbleUp(i) {
    for (;i > 0; ) {
      let parent = i - 1 >> 1;
      if (this.items[i].priority < this.items[parent].priority)
        [this.items[i], this.items[parent]] = [this.items[parent], this.items[i]], i = parent;
      else
        break;
    }
  }
  sinkDown(i) {
    let n = this.items.length;
    for (;; ) {
      let smallest = i, left = 2 * i + 1, right = 2 * i + 2;
      if (left < n && this.items[left].priority < this.items[smallest].priority && (smallest = left), right < n && this.items[right].priority < this.items[smallest].priority && (smallest = right), smallest !== i)
        [this.items[i], this.items[smallest]] = [this.items[smallest], this.items[i]], i = smallest;
      else
        break;
    }
  }
};
function heuristic(a, b) {
  let absX = Math.abs(a.x - b.x), absY = Math.abs(a.y - b.y);
  return absX === 0 || absY === 0 ? absX + absY : absX + absY + 1;
}
var MOVE_DIRS = [
  { x: 1, y: 0 },
  { x: -1, y: 0 },
  { x: 0, y: 1 },
  { x: 0, y: -1 }
];
function isFreeInGrid(grid, c) {
  return c.x < 0 || c.y < 0 ? false : !grid.has(gridKey(c));
}
function getPath(grid, from, to) {
  let pq = new MinHeap;
  pq.push({ coord: from, priority: 0 });
  let costSoFar = /* @__PURE__ */ new Map;
  costSoFar.set(gridKey(from), 0);
  let cameFrom = /* @__PURE__ */ new Map;
  cameFrom.set(gridKey(from), null);
  let steps = 0;
  for (;pq.size() > 0; ) {
    if (++steps > 50000)
      throw new Error("mermaid edge routing gave up");
    let current = pq.pop().coord;
    if (gridCoordEquals(current, to)) {
      let path = [], c = current;
      for (;c !== null; )
        path.unshift(c), c = cameFrom.get(gridKey(c)) ?? null;
      return path;
    }
    let currentCost = costSoFar.get(gridKey(current));
    for (let dir of MOVE_DIRS) {
      let next = { x: current.x + dir.x, y: current.y + dir.y };
      if (!isFreeInGrid(grid, next) && !gridCoordEquals(next, to))
        continue;
      let newCost = currentCost + 1, nextKey = gridKey(next), existingCost = costSoFar.get(nextKey);
      if (existingCost === undefined || newCost < existingCost) {
        costSoFar.set(nextKey, newCost);
        let priority = newCost + heuristic(next, to);
        pq.push({ coord: next, priority }), cameFrom.set(nextKey, current);
      }
    }
  }
  return null;
}
function mergePath(path) {
  if (path.length <= 2)
    return path;
  let toRemove = /* @__PURE__ */ new Set, step0 = path[0], step1 = path[1];
  for (let idx = 2;idx < path.length; idx++) {
    let step2 = path[idx], prevDx = step1.x - step0.x, prevDy = step1.y - step0.y, dx = step2.x - step1.x, dy = step2.y - step1.y;
    prevDx === dx && prevDy === dy && toRemove.add(idx - 1), step0 = step1, step1 = step2;
  }
  return path.filter((_, i) => !toRemove.has(i));
}
function getOpposite(d) {
  return d === Up ? Down : d === Down ? Up : d === Left ? Right : d === Right ? Left : d === UpperRight ? LowerLeft : d === UpperLeft ? LowerRight : d === LowerRight ? UpperLeft : d === LowerLeft ? UpperRight : Middle;
}
function dirEquals(a, b) {
  return a.x === b.x && a.y === b.y;
}
function determineDirection(from, to) {
  return from.x === to.x ? from.y < to.y ? Down : Up : from.y === to.y ? from.x < to.x ? Right : Left : from.x < to.x ? from.y < to.y ? LowerRight : UpperRight : from.y < to.y ? LowerLeft : UpperLeft;
}
function selfReferenceDirection(graphDirection) {
  return graphDirection === "LR" ? [Right, Down, Down, Right] : [Down, Right, Right, Down];
}
function determineStartAndEndDir(edge, graphDirection) {
  if (edge.from === edge.to)
    return selfReferenceDirection(graphDirection);
  let d = determineDirection(edge.from.gridCoord, edge.to.gridCoord), preferredDir, preferredOppositeDir, alternativeDir, alternativeOppositeDir, isBackwards = graphDirection === "LR" ? dirEquals(d, Left) || dirEquals(d, UpperLeft) || dirEquals(d, LowerLeft) : dirEquals(d, Up) || dirEquals(d, UpperLeft) || dirEquals(d, UpperRight);
  return dirEquals(d, LowerRight) ? graphDirection === "LR" ? (preferredDir = Down, preferredOppositeDir = Left, alternativeDir = Right, alternativeOppositeDir = Up) : (preferredDir = Right, preferredOppositeDir = Up, alternativeDir = Down, alternativeOppositeDir = Left) : dirEquals(d, UpperRight) ? graphDirection === "LR" ? (preferredDir = Up, preferredOppositeDir = Left, alternativeDir = Right, alternativeOppositeDir = Down) : (preferredDir = Right, preferredOppositeDir = Down, alternativeDir = Up, alternativeOppositeDir = Left) : dirEquals(d, LowerLeft) ? graphDirection === "LR" ? (preferredDir = Down, preferredOppositeDir = Down, alternativeDir = Left, alternativeOppositeDir = Up) : (preferredDir = Left, preferredOppositeDir = Up, alternativeDir = Down, alternativeOppositeDir = Right) : dirEquals(d, UpperLeft) ? graphDirection === "LR" ? (preferredDir = Down, preferredOppositeDir = Down, alternativeDir = Left, alternativeOppositeDir = Down) : (preferredDir = Right, preferredOppositeDir = Right, alternativeDir = Up, alternativeOppositeDir = Right) : isBackwards ? graphDirection === "LR" && dirEquals(d, Left) ? (preferredDir = Down, preferredOppositeDir = Down, alternativeDir = Left, alternativeOppositeDir = Right) : graphDirection === "TD" && dirEquals(d, Up) ? (preferredDir = Right, preferredOppositeDir = Right, alternativeDir = Up, alternativeOppositeDir = Down) : (preferredDir = d, preferredOppositeDir = getOpposite(d), alternativeDir = d, alternativeOppositeDir = getOpposite(d)) : (preferredDir = d, preferredOppositeDir = getOpposite(d), alternativeDir = d, alternativeOppositeDir = getOpposite(d)), [preferredDir, preferredOppositeDir, alternativeDir, alternativeOppositeDir];
}
function determinePath(graph, edge) {
  let sourceSg = getNodeSubgraph(graph, edge.from), targetSg = getNodeSubgraph(graph, edge.to), effectiveDir = sourceSg && sourceSg === targetSg && sourceSg.direction ? sourceSg.direction : graph.config.graphDirection, [preferredDir, preferredOppositeDir, alternativeDir, alternativeOppositeDir] = determineStartAndEndDir(edge, effectiveDir), prefFrom = gridCoordDirection(edge.from.gridCoord, preferredDir), prefTo = gridCoordDirection(edge.to.gridCoord, preferredOppositeDir), preferredPath = getPath(graph.grid, prefFrom, prefTo), altFrom = gridCoordDirection(edge.from.gridCoord, alternativeDir), altTo = gridCoordDirection(edge.to.gridCoord, alternativeOppositeDir), alternativePath = getPath(graph.grid, altFrom, altTo);
  if (preferredPath !== null && alternativePath !== null) {
    preferredPath = mergePath(preferredPath), alternativePath = mergePath(alternativePath), preferredPath.length <= alternativePath.length ? (edge.startDir = preferredDir, edge.endDir = preferredOppositeDir, edge.path = preferredPath) : (edge.startDir = alternativeDir, edge.endDir = alternativeOppositeDir, edge.path = alternativePath);
    return;
  }
  if (preferredPath !== null) {
    edge.startDir = preferredDir, edge.endDir = preferredOppositeDir, edge.path = mergePath(preferredPath);
    return;
  }
  if (alternativePath !== null) {
    edge.startDir = alternativeDir, edge.endDir = alternativeOppositeDir, edge.path = mergePath(alternativePath);
    return;
  }
  edge.startDir = preferredDir, edge.endDir = preferredOppositeDir, edge.path = [prefFrom, prefTo];
}
function determineLabelLine(graph, edge) {
  if (edge.text.length === 0)
    return;
  let lenLabel = edge.text.length, pathLen = edge.path.length, isVerticalFlow = graph.config.graphDirection === "TD", segments = [];
  for (let i = 1;i < pathLen; i++) {
    let p1 = edge.path[i - 1], p2 = edge.path[i], line = [p1, p2], width = calculateLineWidth(graph, line), isVertical = p1.x === p2.x;
    segments.push({ line, width, index: i, isVertical });
  }
  let suitableSegments = segments.filter((s) => s.width >= lenLabel && s.index > 1), largestLine;
  if (suitableSegments.length > 0)
    suitableSegments.sort((a, b) => b.index - a.index), largestLine = suitableSegments[0].line;
  else {
    let fallbackSegments = segments.filter((s) => s.width >= lenLabel);
    fallbackSegments.length > 0 ? (fallbackSegments.sort((a, b) => b.index - a.index), largestLine = fallbackSegments[0].line) : (segments.sort((a, b) => b.width - a.width), largestLine = segments[0]?.line ?? [edge.path[0], edge.path[1]]);
  }
  let minX = Math.min(largestLine[0].x, largestLine[1].x), maxX = Math.max(largestLine[0].x, largestLine[1].x), middleX = minX + Math.floor((maxX - minX) / 2), current = graph.columnWidth.get(middleX) ?? 0;
  graph.columnWidth.set(middleX, Math.max(current, lenLabel + 2)), edge.labelLine = [largestLine[0], largestLine[1]];
}
function calculateLineWidth(graph, line) {
  let total = 0, startX = Math.min(line[0].x, line[1].x), endX = Math.max(line[0].x, line[1].x);
  for (let x = startX;x <= endX; x++)
    total += graph.columnWidth.get(x) ?? 0;
  return total;
}
function analyzeEdgeBundles(graph) {
  if (graph.config.graphDirection !== "TD")
    return [];
  let bundles = [], bundledEdges = /* @__PURE__ */ new Set, edgesByTarget = /* @__PURE__ */ new Map;
  for (let edge of graph.edges) {
    if (edge.from === edge.to)
      continue;
    let existing = edgesByTarget.get(edge.to) ?? [];
    existing.push(edge), edgesByTarget.set(edge.to, existing);
  }
  for (let [target, edges] of edgesByTarget) {
    if (edges.length < 2 || !canBundle(edges, graph) || edges.some((e) => bundledEdges.has(e)))
      continue;
    let bundle = {
      type: "fan-in",
      edges: [...edges],
      sharedNode: target,
      otherNodes: edges.map((e) => e.from),
      junctionPoint: null,
      sharedPath: [],
      junctionDir: Middle,
      sharedNodeDir: Middle
    };
    for (let edge of edges)
      edge.bundle = bundle, bundledEdges.add(edge);
    bundles.push(bundle);
  }
  let edgesBySource = /* @__PURE__ */ new Map;
  for (let edge of graph.edges) {
    if (edge.from === edge.to || bundledEdges.has(edge))
      continue;
    let existing = edgesBySource.get(edge.from) ?? [];
    existing.push(edge), edgesBySource.set(edge.from, existing);
  }
  for (let [source, edges] of edgesBySource) {
    if (edges.length < 2 || !canBundle(edges, graph))
      continue;
    let bundle = {
      type: "fan-out",
      edges: [...edges],
      sharedNode: source,
      otherNodes: edges.map((e) => e.to),
      junctionPoint: null,
      sharedPath: [],
      junctionDir: Middle,
      sharedNodeDir: Middle
    };
    for (let edge of edges)
      edge.bundle = bundle, bundledEdges.add(edge);
    bundles.push(bundle);
  }
  return bundles;
}
function canBundle(edges, graph) {
  if (edges.length < 2)
    return false;
  let firstStyle = edges[0].style, firstFromSg = getNodeSubgraph(graph, edges[0].from), firstToSg = getNodeSubgraph(graph, edges[0].to);
  for (let edge of edges) {
    if (edge.style !== firstStyle || edge.text.length > 0)
      return false;
    let fromSg = getNodeSubgraph(graph, edge.from), toSg = getNodeSubgraph(graph, edge.to);
    if (fromSg !== firstFromSg || toSg !== firstToSg || fromSg !== toSg)
      return false;
  }
  return true;
}
function calculateJunctionPoint(graph, bundle) {
  let dir = graph.config.graphDirection, sharedCoord = bundle.sharedNode.gridCoord, otherCoords = bundle.otherNodes.map((n) => n.gridCoord);
  if (bundle.type === "fan-in") {
    let minX = Math.min(...otherCoords.map((c) => c.x)), maxX = Math.max(...otherCoords.map((c) => c.x)), minY = Math.min(...otherCoords.map((c) => c.y)), maxY = Math.max(...otherCoords.map((c) => c.y));
    if (dir === "TD") {
      let junctionY = sharedCoord.y - 1, centerX = Math.floor((minX + maxX) / 2) + 1;
      return { x: sharedCoord.x + 1, y: junctionY };
    } else {
      let junctionX = sharedCoord.x - 1, junctionY = sharedCoord.y + 1;
      return { x: junctionX, y: junctionY };
    }
  } else {
    let minX = Math.min(...otherCoords.map((c) => c.x)), maxX = Math.max(...otherCoords.map((c) => c.x)), minY = Math.min(...otherCoords.map((c) => c.y)), maxY = Math.max(...otherCoords.map((c) => c.y));
    if (dir === "TD") {
      let junctionY = sharedCoord.y + 3;
      return { x: sharedCoord.x + 1, y: junctionY };
    } else {
      let junctionX = sharedCoord.x + 3, junctionY = sharedCoord.y + 1;
      return { x: junctionX, y: junctionY };
    }
  }
}
function routeBundledEdges(graph, bundle) {
  let dir = graph.config.graphDirection;
  bundle.junctionPoint = calculateJunctionPoint(graph, bundle);
  let junction = bundle.junctionPoint;
  if (bundle.type === "fan-in") {
    bundle.junctionDir = dir === "TD" ? Up : Left, bundle.sharedNodeDir = dir === "TD" ? Down : Right;
    let targetCoord = bundle.sharedNode.gridCoord, targetEntry = dir === "TD" ? { x: targetCoord.x + 1, y: targetCoord.y } : { x: targetCoord.x, y: targetCoord.y + 1 }, sharedPath = getPath(graph.grid, junction, targetEntry);
    bundle.sharedPath = sharedPath ? mergePath(sharedPath) : [junction, targetEntry];
    for (let edge of bundle.edges) {
      let sourceCoord = edge.from.gridCoord, sourceExit = dir === "TD" ? { x: sourceCoord.x + 1, y: sourceCoord.y + 2 } : { x: sourceCoord.x + 2, y: sourceCoord.y + 1 }, pathToJunction = getPath(graph.grid, sourceExit, junction);
      edge.pathToJunction = pathToJunction ? mergePath(pathToJunction) : [sourceExit, junction], edge.startDir = dir === "TD" ? Down : Right, edge.endDir = dir === "TD" ? Up : Left, edge.path = [...edge.pathToJunction, ...bundle.sharedPath.slice(1)];
    }
  } else {
    bundle.junctionDir = dir === "TD" ? Down : Right, bundle.sharedNodeDir = dir === "TD" ? Up : Left;
    let sourceCoord = bundle.sharedNode.gridCoord, sourceExit = dir === "TD" ? { x: sourceCoord.x + 1, y: sourceCoord.y + 2 } : { x: sourceCoord.x + 2, y: sourceCoord.y + 1 }, sharedPath = getPath(graph.grid, sourceExit, junction);
    bundle.sharedPath = sharedPath ? mergePath(sharedPath) : [sourceExit, junction];
    for (let edge of bundle.edges) {
      let targetCoord = edge.to.gridCoord, targetEntry = dir === "TD" ? { x: targetCoord.x + 1, y: targetCoord.y } : { x: targetCoord.x, y: targetCoord.y + 1 }, pathToJunction = getPath(graph.grid, junction, targetEntry);
      edge.pathToJunction = pathToJunction ? mergePath(pathToJunction) : [junction, targetEntry], edge.startDir = dir === "TD" ? Down : Right, edge.endDir = dir === "TD" ? Up : Left, edge.path = [...bundle.sharedPath, ...edge.pathToJunction.slice(1)];
    }
  }
}
function processBundles(graph) {
  for (let bundle of graph.bundles)
    routeBundledEdges(graph, bundle);
}
function splitLines(label) {
  return label.split(`
`);
}
function maxLineWidth(label) {
  let lines = splitLines(label);
  return Math.max(...lines.map((l) => l.length), 0);
}
function lineCount2(label) {
  return splitLines(label).length;
}
var SHAPE_CORNERS = {
  rectangle: {
    unicode: { tl: "┌", tr: "┐", bl: "└", br: "┘" },
    ascii: { tl: "+", tr: "+", bl: "+", br: "+" }
  },
  rounded: {
    unicode: { tl: "╭", tr: "╮", bl: "╰", br: "╯" },
    ascii: { tl: ".", tr: ".", bl: "'", br: "'" }
  },
  circle: {
    unicode: { tl: "◯", tr: "◯", bl: "◯", br: "◯" },
    ascii: { tl: "o", tr: "o", bl: "o", br: "o" }
  },
  doublecircle: {
    unicode: { tl: "◎", tr: "◎", bl: "◎", br: "◎" },
    ascii: { tl: "@", tr: "@", bl: "@", br: "@" }
  },
  diamond: {
    unicode: { tl: "◇", tr: "◇", bl: "◇", br: "◇" },
    ascii: { tl: "<", tr: ">", bl: "<", br: ">" }
  },
  hexagon: {
    unicode: { tl: "⌜", tr: "⌝", bl: "⌞", br: "⌟" },
    ascii: { tl: "*", tr: "*", bl: "*", br: "*" }
  },
  stadium: {
    unicode: { tl: "(", tr: ")", bl: "(", br: ")" },
    ascii: { tl: "(", tr: ")", bl: "(", br: ")" }
  },
  subroutine: {
    unicode: { tl: "╟", tr: "╢", bl: "╟", br: "╢" },
    ascii: { tl: "|", tr: "|", bl: "|", br: "|" }
  },
  cylinder: {
    unicode: { tl: "╭", tr: "╮", bl: "╰", br: "╯" },
    ascii: { tl: ".", tr: ".", bl: "'", br: "'" }
  },
  asymmetric: {
    unicode: { tl: "▷", tr: "┐", bl: "▷", br: "┘" },
    ascii: { tl: ">", tr: "+", bl: ">", br: "+" }
  },
  trapezoid: {
    unicode: { tl: "/", tr: "\\", bl: "└", br: "┘" },
    ascii: { tl: "/", tr: "\\", bl: "+", br: "+" }
  },
  "trapezoid-alt": {
    unicode: { tl: "┌", tr: "┐", bl: "\\", br: "/" },
    ascii: { tl: "+", tr: "+", bl: "\\", br: "/" }
  },
  "state-start": {
    unicode: { tl: "●", tr: "●", bl: "●", br: "●" },
    ascii: { tl: "*", tr: "*", bl: "*", br: "*" }
  },
  "state-end": {
    unicode: { tl: "◉", tr: "◉", bl: "◉", br: "◉" },
    ascii: { tl: "@", tr: "@", bl: "@", br: "@" }
  }
};
function getCorners(shape, useAscii) {
  let corners = SHAPE_CORNERS[shape] ?? SHAPE_CORNERS.rectangle;
  return useAscii ? corners.ascii : corners.unicode;
}
function getBoxDimensions(label, options) {
  let lines = splitLines(label), maxLineWidth2 = Math.max(...lines.map((l) => l.length), 0), lineCount2 = lines.length, innerWidth = 2 * options.padding + maxLineWidth2, width = innerWidth + 2, rawInnerHeight = lineCount2 + 2 * options.padding, innerHeight = rawInnerHeight % 2 === 0 ? rawInnerHeight + 1 : rawInnerHeight, height = innerHeight + 2;
  return {
    width,
    height,
    labelArea: {
      x: 1 + options.padding,
      y: 1 + options.padding,
      width: maxLineWidth2,
      height: lineCount2
    },
    gridColumns: [1, innerWidth, 1],
    gridRows: [1, innerHeight, 1]
  };
}
function renderBox(label, dimensions, corners, useAscii) {
  let { width, height } = dimensions, canvas = mkCanvas(width - 1, height - 1), from = { x: 0, y: 0 }, to = { x: width - 1, y: height - 1 }, hLine = useAscii ? "-" : "─", vLine = useAscii ? "|" : "│";
  for (let x = from.x + 1;x < to.x; x++)
    canvas[x][from.y] = hLine, canvas[x][to.y] = hLine;
  for (let y = from.y + 1;y < to.y; y++)
    canvas[from.x][y] = vLine, canvas[to.x][y] = vLine;
  canvas[from.x][from.y] = corners.tl, canvas[to.x][from.y] = corners.tr, canvas[from.x][to.y] = corners.bl, canvas[to.x][to.y] = corners.br;
  let lines = splitLines(label), w = width - 1, h2 = height - 1, startY = Math.floor(h2 / 2) - Math.floor((lines.length - 1) / 2);
  for (let i = 0;i < lines.length; i++) {
    let line = lines[i], textX = Math.floor(w / 2) - Math.ceil(line.length / 2) + 1;
    for (let j = 0;j < line.length; j++) {
      let x = textX + j, y = startY + i;
      x >= 0 && x < canvas.length && y >= 0 && y < canvas[0].length && (canvas[x][y] = line[j]);
    }
  }
  return canvas;
}
function getBoxAttachmentPoint(dir, dimensions, baseCoord) {
  let { width, height } = dimensions, centerX = baseCoord.x + Math.floor(width / 2), centerY = baseCoord.y + Math.floor(height / 2);
  return dirEquals(dir, Up) ? { x: centerX, y: baseCoord.y } : dirEquals(dir, Down) ? { x: centerX, y: baseCoord.y + height - 1 } : dirEquals(dir, Left) ? { x: baseCoord.x, y: centerY } : dirEquals(dir, Right) ? { x: baseCoord.x + width - 1, y: centerY } : dirEquals(dir, UpperLeft) ? { x: baseCoord.x, y: baseCoord.y } : dirEquals(dir, UpperRight) ? { x: baseCoord.x + width - 1, y: baseCoord.y } : dirEquals(dir, LowerLeft) ? { x: baseCoord.x, y: baseCoord.y + height - 1 } : dirEquals(dir, LowerRight) ? { x: baseCoord.x + width - 1, y: baseCoord.y + height - 1 } : { x: centerX, y: centerY };
}
var rectangleRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    let corners = getCorners("rectangle", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};
var diamondRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    let corners = getCorners("diamond", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};
var circleRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    let corners = getCorners("circle", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};
var stateStartRenderer = {
  getDimensions(_label, _options) {
    return {
      width: 5,
      height: 3,
      labelArea: { x: 2, y: 1, width: 1, height: 1 },
      gridColumns: [1, 3, 1],
      gridRows: [1, 1, 1]
    };
  },
  render(_label, dimensions, options) {
    let { width, height } = dimensions, canvas = mkCanvas(width - 1, height - 1), centerX = Math.floor(width / 2);
    return options.useAscii ? (canvas[0][0] = ".", canvas[1][0] = "-", canvas[2][0] = "-", canvas[3][0] = "-", canvas[4][0] = ".", canvas[0][1] = "|", canvas[centerX][1] = "*", canvas[4][1] = "|", canvas[0][2] = "'", canvas[1][2] = "-", canvas[2][2] = "-", canvas[3][2] = "-", canvas[4][2] = "'") : (canvas[0][0] = "╭", canvas[1][0] = "─", canvas[2][0] = "─", canvas[3][0] = "─", canvas[4][0] = "╮", canvas[0][1] = "│", canvas[centerX][1] = "●", canvas[4][1] = "│", canvas[0][2] = "╰", canvas[1][2] = "─", canvas[2][2] = "─", canvas[3][2] = "─", canvas[4][2] = "╯"), canvas;
  },
  getAttachmentPoint(dir, dimensions, baseCoord) {
    let { width, height } = dimensions, centerX = baseCoord.x + Math.floor(width / 2), centerY = baseCoord.y + Math.floor(height / 2);
    return dirEquals(dir, Up) ? { x: centerX, y: baseCoord.y } : dirEquals(dir, Down) ? { x: centerX, y: baseCoord.y + height - 1 } : dirEquals(dir, Left) ? { x: baseCoord.x, y: centerY } : dirEquals(dir, Right) ? { x: baseCoord.x + width - 1, y: centerY } : { x: centerX, y: centerY };
  }
};
var stateEndRenderer = {
  getDimensions(_label, _options) {
    return {
      width: 5,
      height: 3,
      labelArea: { x: 2, y: 1, width: 1, height: 1 },
      gridColumns: [1, 3, 1],
      gridRows: [1, 1, 1]
    };
  },
  render(_label, dimensions, options) {
    let { width, height } = dimensions, canvas = mkCanvas(width - 1, height - 1), centerX = Math.floor(width / 2);
    return options.useAscii ? (canvas[0][0] = "#", canvas[1][0] = "=", canvas[2][0] = "=", canvas[3][0] = "=", canvas[4][0] = "#", canvas[0][1] = "#", canvas[centerX][1] = "*", canvas[4][1] = "#", canvas[0][2] = "#", canvas[1][2] = "=", canvas[2][2] = "=", canvas[3][2] = "=", canvas[4][2] = "#") : (canvas[0][0] = "╔", canvas[1][0] = "═", canvas[2][0] = "═", canvas[3][0] = "═", canvas[4][0] = "╗", canvas[0][1] = "║", canvas[centerX][1] = "◎", canvas[4][1] = "║", canvas[0][2] = "╚", canvas[1][2] = "═", canvas[2][2] = "═", canvas[3][2] = "═", canvas[4][2] = "╝"), canvas;
  },
  getAttachmentPoint(dir, dimensions, baseCoord) {
    let { width, height } = dimensions, centerX = baseCoord.x + Math.floor(width / 2), centerY = baseCoord.y + Math.floor(height / 2);
    return dirEquals(dir, Up) ? { x: centerX, y: baseCoord.y } : dirEquals(dir, Down) ? { x: centerX, y: baseCoord.y + height - 1 } : dirEquals(dir, Left) ? { x: baseCoord.x, y: centerY } : dirEquals(dir, Right) ? { x: baseCoord.x + width - 1, y: centerY } : { x: centerX, y: centerY };
  }
};
var roundedRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    let corners = getCorners("rounded", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};
var stadiumRenderer = {
  getDimensions(label, options) {
    let lines = splitLines(label), maxLineWidth2 = Math.max(...lines.map((l) => l.length), 0), lineCount2 = lines.length, innerWidth = 2 * options.padding + maxLineWidth2, width = innerWidth + 4, innerHeight = lineCount2 + 2 * options.padding, height = Math.max(innerHeight + 2, 3);
    return {
      width,
      height,
      labelArea: {
        x: 2 + options.padding,
        y: 1 + options.padding,
        width: maxLineWidth2,
        height: lineCount2
      },
      gridColumns: [2, innerWidth, 2],
      gridRows: [1, innerHeight, 1]
    };
  },
  render(label, dimensions, options) {
    let { width, height } = dimensions, canvas = mkCanvas(width - 1, height - 1), centerY = Math.floor(height / 2), hChar = options.useAscii ? "-" : "─";
    if (height === 3)
      canvas[0][centerY] = "(", canvas[width - 1][centerY] = ")";
    else if (options.useAscii) {
      for (let y = 0;y < height; y++)
        canvas[0][y] = "(", canvas[width - 1][y] = ")";
      for (let x = 1;x < width - 1; x++)
        canvas[x][0] = hChar, canvas[x][height - 1] = hChar;
    } else {
      canvas[0][0] = "╭";
      for (let x = 1;x < width - 1; x++)
        canvas[x][0] = hChar;
      canvas[width - 1][0] = "╮";
      for (let y = 1;y < height - 1; y++)
        canvas[0][y] = "│", canvas[width - 1][y] = "│";
      canvas[0][height - 1] = "╰";
      for (let x = 1;x < width - 1; x++)
        canvas[x][height - 1] = hChar;
      canvas[width - 1][height - 1] = "╯";
    }
    let lines = splitLines(label), startY = centerY - Math.floor((lines.length - 1) / 2);
    for (let i = 0;i < lines.length; i++) {
      let line = lines[i], textX = Math.floor(width / 2) - Math.floor(line.length / 2);
      for (let j = 0;j < line.length; j++) {
        let x = textX + j, y = startY + i;
        x > 0 && x < width - 1 && y >= 0 && y < height && (canvas[x][y] = line[j]);
      }
    }
    return canvas;
  },
  getAttachmentPoint: getBoxAttachmentPoint
};
var hexagonRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    let corners = getCorners("hexagon", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};
var subroutineRenderer = {
  getDimensions(label, options) {
    let lines = splitLines(label), maxLineWidth2 = Math.max(...lines.map((l) => l.length), 0), lineCount2 = lines.length, innerWidth = 2 * options.padding + maxLineWidth2, width = innerWidth + 4, innerHeight = lineCount2 + 2 * options.padding, height = innerHeight + 2;
    return {
      width,
      height,
      labelArea: {
        x: 2 + options.padding,
        y: 1 + options.padding,
        width: maxLineWidth2,
        height: lineCount2
      },
      gridColumns: [2, innerWidth, 2],
      gridRows: [1, innerHeight, 1]
    };
  },
  render(label, dimensions, options) {
    let { width, height } = dimensions, canvas = mkCanvas(width - 1, height - 1), hChar = options.useAscii ? "-" : "─", vChar = options.useAscii ? "|" : "│";
    canvas[0][0] = options.useAscii ? "+" : "┌", canvas[1][0] = options.useAscii ? "+" : "┬";
    for (let x = 2;x < width - 2; x++)
      canvas[x][0] = hChar;
    canvas[width - 2][0] = options.useAscii ? "+" : "┬", canvas[width - 1][0] = options.useAscii ? "+" : "┐";
    for (let y = 1;y < height - 1; y++)
      canvas[0][y] = vChar, canvas[1][y] = vChar, canvas[width - 2][y] = vChar, canvas[width - 1][y] = vChar;
    canvas[0][height - 1] = options.useAscii ? "+" : "└", canvas[1][height - 1] = options.useAscii ? "+" : "┴";
    for (let x = 2;x < width - 2; x++)
      canvas[x][height - 1] = hChar;
    canvas[width - 2][height - 1] = options.useAscii ? "+" : "┴", canvas[width - 1][height - 1] = options.useAscii ? "+" : "┘";
    let lines = splitLines(label), startY = Math.floor(height / 2) - Math.floor((lines.length - 1) / 2);
    for (let i = 0;i < lines.length; i++) {
      let line = lines[i], textX = Math.floor(width / 2) - Math.floor(line.length / 2);
      for (let j = 0;j < line.length; j++) {
        let x = textX + j, y = startY + i;
        x > 1 && x < width - 2 && y > 0 && y < height - 1 && (canvas[x][y] = line[j]);
      }
    }
    return canvas;
  },
  getAttachmentPoint: getBoxAttachmentPoint
};
var doublecircleRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    let corners = getCorners("doublecircle", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};
var cylinderRenderer = {
  getDimensions(label, options) {
    let lines = splitLines(label), maxLineWidth2 = Math.max(...lines.map((l) => l.length), 0), lineCount2 = lines.length, innerWidth = 2 * options.padding + maxLineWidth2, width = innerWidth + 2, innerHeight = lineCount2 + 2 * options.padding + 2, height = innerHeight + 2;
    return {
      width,
      height,
      labelArea: {
        x: 1 + options.padding,
        y: 2 + options.padding,
        width: maxLineWidth2,
        height: lineCount2
      },
      gridColumns: [1, innerWidth, 1],
      gridRows: [2, innerHeight - 2, 2]
    };
  },
  render(label, dimensions, options) {
    let { width, height } = dimensions, canvas = mkCanvas(width - 1, height - 1), hChar = options.useAscii ? "-" : "─", vChar = options.useAscii ? "|" : "│";
    canvas[0][0] = options.useAscii ? "." : "╭";
    for (let x = 1;x < width - 1; x++)
      canvas[x][0] = hChar;
    canvas[width - 1][0] = options.useAscii ? "." : "╮", canvas[0][1] = vChar;
    for (let x = 1;x < width - 1; x++)
      canvas[x][1] = hChar;
    canvas[width - 1][1] = vChar;
    for (let y = 2;y < height - 2; y++)
      canvas[0][y] = vChar, canvas[width - 1][y] = vChar;
    canvas[0][height - 2] = vChar;
    for (let x = 1;x < width - 1; x++)
      canvas[x][height - 2] = hChar;
    canvas[width - 1][height - 2] = vChar, canvas[0][height - 1] = options.useAscii ? "'" : "╰";
    for (let x = 1;x < width - 1; x++)
      canvas[x][height - 1] = hChar;
    canvas[width - 1][height - 1] = options.useAscii ? "'" : "╯";
    let lines = splitLines(label), startY = Math.floor(height / 2) - Math.floor((lines.length - 1) / 2);
    for (let i = 0;i < lines.length; i++) {
      let line = lines[i], textX = Math.floor(width / 2) - Math.floor(line.length / 2);
      for (let j = 0;j < line.length; j++) {
        let x = textX + j, y = startY + i;
        x > 0 && x < width - 1 && y > 1 && y < height - 2 && (canvas[x][y] = line[j]);
      }
    }
    return canvas;
  },
  getAttachmentPoint: getBoxAttachmentPoint
};
var asymmetricRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    let corners = getCorners("asymmetric", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};
var trapezoidRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    let corners = getCorners("trapezoid", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};
var trapezoidAltRenderer = {
  getDimensions: getBoxDimensions,
  render(label, dimensions, options) {
    let corners = getCorners("trapezoid-alt", options.useAscii);
    return renderBox(label, dimensions, corners, options.useAscii);
  },
  getAttachmentPoint: getBoxAttachmentPoint
};
var shapeRegistry = /* @__PURE__ */ new Map([
  ["rectangle", rectangleRenderer],
  ["rounded", roundedRenderer],
  ["diamond", diamondRenderer],
  ["stadium", stadiumRenderer],
  ["circle", circleRenderer],
  ["subroutine", subroutineRenderer],
  ["doublecircle", doublecircleRenderer],
  ["hexagon", hexagonRenderer],
  ["cylinder", cylinderRenderer],
  ["asymmetric", asymmetricRenderer],
  ["trapezoid", trapezoidRenderer],
  ["trapezoid-alt", trapezoidAltRenderer],
  ["state-start", stateStartRenderer],
  ["state-end", stateEndRenderer]
]);
function getShapeRenderer(shape) {
  return shapeRegistry.get(shape) ?? rectangleRenderer;
}
function getShapeDimensions(shape, label, options) {
  return getShapeRenderer(shape).getDimensions(label, options);
}
function getShapeAttachmentPoint(shape, dir, dimensions, baseCoord) {
  return getShapeRenderer(shape).getAttachmentPoint(dir, dimensions, baseCoord);
}
function drawNode2(node, graph) {
  return drawBoxWithGridDimensions(node, graph);
}
function drawBoxWithGridDimensions(node, graph) {
  let gc = node.gridCoord, useAscii = graph.config.useAscii, w = 0;
  for (let i = 0;i < 2; i++)
    w += graph.columnWidth.get(gc.x + i) ?? 0;
  let h2 = 0;
  for (let i = 0;i < 2; i++)
    h2 += graph.rowHeight.get(gc.y + i) ?? 0;
  let from = { x: 0, y: 0 }, to = { x: w, y: h2 }, box = mkCanvas(Math.max(from.x, to.x), Math.max(from.y, to.y)), corners = getCorners(node.shape, useAscii), isDoubleBox = node.shape === "state-end", hChar = useAscii ? isDoubleBox ? "=" : "-" : isDoubleBox ? "═" : "─", vChar = useAscii ? isDoubleBox ? "‖" : "|" : isDoubleBox ? "║" : "│", effectiveCorners = isDoubleBox ? useAscii ? { tl: "#", tr: "#", bl: "#", br: "#" } : { tl: "╔", tr: "╗", bl: "╚", br: "╝" } : corners;
  for (let x = from.x + 1;x < to.x; x++)
    box[x][from.y] = hChar;
  for (let x = from.x + 1;x < to.x; x++)
    box[x][to.y] = hChar;
  for (let y = from.y + 1;y < to.y; y++)
    box[from.x][y] = vChar;
  for (let y = from.y + 1;y < to.y; y++)
    box[to.x][y] = vChar;
  box[from.x][from.y] = effectiveCorners.tl, box[to.x][from.y] = effectiveCorners.tr, box[from.x][to.y] = effectiveCorners.bl, box[to.x][to.y] = effectiveCorners.br;
  let label = node.displayLabel, lines = splitLines(label), startY = from.y + Math.floor(h2 / 2) - Math.floor((lines.length - 1) / 2);
  for (let i = 0;i < lines.length; i++) {
    let line = lines[i], textX = from.x + Math.floor(w / 2) - Math.ceil(line.length / 2) + 1;
    for (let j = 0;j < line.length; j++)
      textX + j >= 0 && textX + j < box.length && startY + i >= 0 && startY + i < box[0].length && (box[textX + j][startY + i] = line[j]);
  }
  return box;
}
function drawBox(node, graph) {
  return drawNode2(node, graph);
}
function drawMultiBox(sections, useAscii, padding = 1) {
  let maxTextWidth = 0;
  for (let section of sections)
    for (let line of section)
      maxTextWidth = Math.max(maxTextWidth, line.length);
  let boxWidth = maxTextWidth + 2 * padding + 2, totalLines = 0;
  for (let section of sections)
    totalLines += Math.max(section.length, 1);
  let numDividers = sections.length - 1, boxHeight = totalLines + numDividers + 2, hLine = useAscii ? "-" : "─", vLine = useAscii ? "|" : "│", tl = useAscii ? "+" : "┌", tr = useAscii ? "+" : "┐", bl = useAscii ? "+" : "└", br = useAscii ? "+" : "┘", divL = useAscii ? "+" : "├", divR = useAscii ? "+" : "┤", canvas = mkCanvas(boxWidth - 1, boxHeight - 1);
  canvas[0][0] = tl;
  for (let x = 1;x < boxWidth - 1; x++)
    canvas[x][0] = hLine;
  canvas[boxWidth - 1][0] = tr, canvas[0][boxHeight - 1] = bl;
  for (let x = 1;x < boxWidth - 1; x++)
    canvas[x][boxHeight - 1] = hLine;
  canvas[boxWidth - 1][boxHeight - 1] = br;
  for (let y = 1;y < boxHeight - 1; y++)
    canvas[0][y] = vLine, canvas[boxWidth - 1][y] = vLine;
  let row = 1;
  for (let s = 0;s < sections.length; s++) {
    let section = sections[s], lines = section.length > 0 ? section : [""];
    for (let line of lines) {
      let startX = 1 + padding;
      for (let i = 0;i < line.length; i++)
        canvas[startX + i][row] = line[i];
      row++;
    }
    if (s < sections.length - 1) {
      canvas[0][row] = divL;
      for (let x = 1;x < boxWidth - 1; x++)
        canvas[x][row] = hLine;
      canvas[boxWidth - 1][row] = divR, row++;
    }
  }
  return canvas;
}
var LINE_CHARS = {
  solid: {
    h: { unicode: "─", ascii: "-" },
    v: { unicode: "│", ascii: "|" }
  },
  dotted: {
    h: { unicode: "┄", ascii: "." },
    v: { unicode: "┆", ascii: ":" }
  },
  thick: {
    h: { unicode: "━", ascii: "=" },
    v: { unicode: "┃", ascii: "‖" }
  }
};
function drawLine(canvas, from, to, offsetFrom, offsetTo, useAscii, style = "solid") {
  let dir = determineDirection(from, to), drawnCoords = [], chars = LINE_CHARS[style], hChar = useAscii ? chars.h.ascii : chars.h.unicode, vChar = useAscii ? chars.v.ascii : chars.v.unicode;
  if (dirEquals(dir, Up))
    for (let y = from.y - offsetFrom;y >= to.y - offsetTo; y--)
      drawnCoords.push({ x: from.x, y }), canvas[from.x][y] = vChar;
  else if (dirEquals(dir, Down))
    for (let y = from.y + offsetFrom;y <= to.y + offsetTo; y++)
      drawnCoords.push({ x: from.x, y }), canvas[from.x][y] = vChar;
  else if (dirEquals(dir, Left))
    for (let x = from.x - offsetFrom;x >= to.x - offsetTo; x--)
      drawnCoords.push({ x, y: from.y }), canvas[x][from.y] = hChar;
  else if (dirEquals(dir, Right))
    for (let x = from.x + offsetFrom;x <= to.x + offsetTo; x++)
      drawnCoords.push({ x, y: from.y }), canvas[x][from.y] = hChar;
  else if (dirEquals(dir, UpperLeft)) {
    for (let x = from.x - offsetFrom;x >= to.x; x--)
      drawnCoords.push({ x, y: from.y }), canvas[x][from.y] = hChar;
    for (let y = from.y - 1;y >= to.y - offsetTo; y--)
      drawnCoords.push({ x: to.x, y }), canvas[to.x][y] = vChar;
  } else if (dirEquals(dir, UpperRight)) {
    for (let x = from.x + offsetFrom;x <= to.x; x++)
      drawnCoords.push({ x, y: from.y }), canvas[x][from.y] = hChar;
    for (let y = from.y - 1;y >= to.y - offsetTo; y--)
      drawnCoords.push({ x: to.x, y }), canvas[to.x][y] = vChar;
  } else if (dirEquals(dir, LowerLeft)) {
    for (let x = from.x - offsetFrom;x >= to.x; x--)
      drawnCoords.push({ x, y: from.y }), canvas[x][from.y] = hChar;
    for (let y = from.y + 1;y <= to.y + offsetTo; y++)
      drawnCoords.push({ x: to.x, y }), canvas[to.x][y] = vChar;
  } else if (dirEquals(dir, LowerRight))
    if (to.x - from.x <= 1)
      for (let y = from.y + offsetFrom;y <= to.y + offsetTo; y++)
        drawnCoords.push({ x: from.x, y }), canvas[from.x][y] = vChar;
    else {
      for (let x = from.x + offsetFrom;x <= to.x; x++)
        drawnCoords.push({ x, y: from.y }), canvas[x][from.y] = hChar;
      for (let y = from.y + 1;y <= to.y + offsetTo; y++)
        drawnCoords.push({ x: to.x, y }), canvas[to.x][y] = vChar;
    }
  return drawnCoords;
}
function drawArrow(graph, edge) {
  if (edge.path.length === 0) {
    let empty = copyCanvas(graph.canvas);
    return [empty, empty, empty, empty, empty, empty];
  }
  let labelCanvas = drawArrowLabel(graph, edge), [pathCanvas, linesDrawn, lineDirs] = drawPath(graph, edge.path, edge.style), boxStartCanvas = drawBoxStart(graph, edge.path, linesDrawn[0], edge.from.shape), arrowHeadEndCanvas;
  edge.hasArrowEnd ? arrowHeadEndCanvas = drawArrowHead(graph, linesDrawn[linesDrawn.length - 1], lineDirs[lineDirs.length - 1]) : arrowHeadEndCanvas = copyCanvas(graph.canvas);
  let arrowHeadStartCanvas;
  if (edge.hasArrowStart && linesDrawn.length > 0) {
    let firstPoint = linesDrawn[0][0], startDir = reverseDirection(lineDirs[0]), arrowPos = { x: firstPoint.x, y: firstPoint.y };
    dirEquals(lineDirs[0], Right) ? arrowPos.x = firstPoint.x - 1 : dirEquals(lineDirs[0], Left) ? arrowPos.x = firstPoint.x + 1 : dirEquals(lineDirs[0], Down) ? arrowPos.y = firstPoint.y - 1 : dirEquals(lineDirs[0], Up) && (arrowPos.y = firstPoint.y + 1), arrowHeadStartCanvas = drawArrowHead(graph, [firstPoint, arrowPos], startDir);
  } else
    arrowHeadStartCanvas = copyCanvas(graph.canvas);
  let cornersCanvas = drawCorners(graph, edge.path);
  return [pathCanvas, boxStartCanvas, arrowHeadEndCanvas, arrowHeadStartCanvas, cornersCanvas, labelCanvas];
}
function reverseDirection(dir) {
  return dirEquals(dir, Up) ? Down : dirEquals(dir, Down) ? Up : dirEquals(dir, Left) ? Right : dirEquals(dir, Right) ? Left : dirEquals(dir, UpperLeft) ? LowerRight : dirEquals(dir, UpperRight) ? LowerLeft : dirEquals(dir, LowerLeft) ? UpperRight : dirEquals(dir, LowerRight) ? UpperLeft : Middle;
}
function drawPath(graph, path, style = "solid") {
  let canvas = copyCanvas(graph.canvas), previousCoord = path[0], linesDrawn = [], lineDirs = [];
  for (let i = 1;i < path.length; i++) {
    let nextCoord = path[i], prevDC = gridToDrawingCoord(graph, previousCoord), nextDC = gridToDrawingCoord(graph, nextCoord);
    if (drawingCoordEquals(prevDC, nextDC)) {
      previousCoord = nextCoord;
      continue;
    }
    let dir = determineDirection(previousCoord, nextCoord), segment = drawLine(canvas, prevDC, nextDC, 1, -1, graph.config.useAscii, style);
    segment.length === 0 && segment.push(prevDC), linesDrawn.push(segment), lineDirs.push(dir), previousCoord = nextCoord;
  }
  return [canvas, linesDrawn, lineDirs];
}
function drawBoxStart(graph, path, firstLine, sourceShape) {
  let canvas = copyCanvas(graph.canvas);
  if (graph.config.useAscii || sourceShape === "state-start" || sourceShape === "state-end")
    return canvas;
  let from = firstLine[0], dir = determineDirection(path[0], path[1]);
  return dirEquals(dir, Up) ? canvas[from.x][from.y + 1] = "┴" : dirEquals(dir, Down) ? canvas[from.x][from.y - 1] = "┬" : dirEquals(dir, Left) ? canvas[from.x + 1][from.y] = "┤" : dirEquals(dir, Right) && (canvas[from.x - 1][from.y] = "├"), canvas;
}
function drawArrowHead(graph, lastLine, fallbackDir) {
  let canvas = copyCanvas(graph.canvas);
  if (lastLine.length === 0)
    return canvas;
  let from = lastLine[0], lastPos = lastLine[lastLine.length - 1], dir = determineDirection(from, lastPos);
  (lastLine.length === 1 || dirEquals(dir, Middle)) && (dir = fallbackDir);
  let char;
  return graph.config.useAscii ? dirEquals(dir, Up) ? char = "^" : dirEquals(dir, Down) ? char = "v" : dirEquals(dir, Left) ? char = "<" : dirEquals(dir, Right) ? char = ">" : dirEquals(fallbackDir, Up) ? char = "^" : dirEquals(fallbackDir, Down) ? char = "v" : dirEquals(fallbackDir, Left) ? char = "<" : dirEquals(fallbackDir, Right) ? char = ">" : char = "*" : dirEquals(dir, Up) ? char = "▲" : dirEquals(dir, Down) ? char = "▼" : dirEquals(dir, Left) ? char = "◄" : dirEquals(dir, Right) ? char = "►" : dirEquals(dir, UpperRight) ? char = "◥" : dirEquals(dir, UpperLeft) ? char = "◤" : dirEquals(dir, LowerRight) ? char = "◢" : dirEquals(dir, LowerLeft) ? char = "◣" : dirEquals(fallbackDir, Up) ? char = "▲" : dirEquals(fallbackDir, Down) ? char = "▼" : dirEquals(fallbackDir, Left) ? char = "◄" : dirEquals(fallbackDir, Right) ? char = "►" : dirEquals(fallbackDir, UpperRight) ? char = "◥" : dirEquals(fallbackDir, UpperLeft) ? char = "◤" : dirEquals(fallbackDir, LowerRight) ? char = "◢" : dirEquals(fallbackDir, LowerLeft) ? char = "◣" : char = "●", canvas[lastPos.x][lastPos.y] = char, canvas;
}
function drawCorners(graph, path) {
  let canvas = copyCanvas(graph.canvas);
  for (let idx = 1;idx < path.length - 1; idx++) {
    let coord = path[idx], dc = gridToDrawingCoord(graph, coord), prevDir = determineDirection(path[idx - 1], coord), nextDir = determineDirection(coord, path[idx + 1]), corner;
    graph.config.useAscii ? corner = "+" : dirEquals(prevDir, Right) && dirEquals(nextDir, Down) || dirEquals(prevDir, Up) && dirEquals(nextDir, Left) ? corner = "┐" : dirEquals(prevDir, Right) && dirEquals(nextDir, Up) || dirEquals(prevDir, Down) && dirEquals(nextDir, Left) ? corner = "┘" : dirEquals(prevDir, Left) && dirEquals(nextDir, Down) || dirEquals(prevDir, Up) && dirEquals(nextDir, Right) ? corner = "┌" : dirEquals(prevDir, Left) && dirEquals(nextDir, Up) || dirEquals(prevDir, Down) && dirEquals(nextDir, Right) ? corner = "└" : corner = "+", canvas[dc.x][dc.y] = corner;
  }
  return canvas;
}
function drawArrowLabel(graph, edge) {
  let canvas = copyCanvas(graph.canvas);
  if (edge.text.length === 0)
    return canvas;
  let drawingLine = lineToDrawing(graph, edge.labelLine), isUpwardEdge;
  if (edge.path.length >= 2) {
    let startY = edge.path[0].y, endY = edge.path[edge.path.length - 1].y;
    endY < startY ? isUpwardEdge = true : endY > startY && (isUpwardEdge = false);
  }
  return drawTextOnLine(canvas, drawingLine, edge.text, isUpwardEdge), canvas;
}
function drawTextOnLine(canvas, line, label, isUpwardEdge) {
  if (line.length < 2)
    return;
  let minX = Math.min(line[0].x, line[1].x), maxX = Math.max(line[0].x, line[1].x), minY = Math.min(line[0].y, line[1].y), maxY = Math.max(line[0].y, line[1].y), middleX = minX + Math.floor((maxX - minX) / 2), middleY = minY + Math.floor((maxY - minY) / 2);
  if (isUpwardEdge !== undefined && minX === maxX) {
    let segmentHeight = maxY - minY, offset = Math.max(1, Math.floor(segmentHeight / 4));
    isUpwardEdge ? middleY = middleY + offset : middleY = middleY - offset;
  }
  let lines = splitLines(label), startY = middleY - Math.floor((lines.length - 1) / 2);
  for (let i = 0;i < lines.length; i++) {
    let lineText = lines[i], startX = middleX - Math.floor(lineText.length / 2);
    drawText(canvas, { x: startX, y: startY + i }, lineText);
  }
}
function getNodeAttachmentPoint(graph, node, dir) {
  let gc = node.gridCoord, w = 0;
  for (let i = 0;i < 2; i++)
    w += graph.columnWidth.get(gc.x + i) ?? 0;
  let h2 = 0;
  for (let i = 0;i < 2; i++)
    h2 += graph.rowHeight.get(gc.y + i) ?? 0;
  let gridDimensions = {
    width: w + 1,
    height: h2 + 1,
    labelArea: { x: 0, y: 0, width: 0, height: 0 },
    gridColumns: [0, 0, 0],
    gridRows: [0, 0, 0]
  }, baseCoord = node.drawingCoord;
  return getShapeAttachmentPoint(node.shape, dir, gridDimensions, baseCoord);
}
function drawBundledEdgeSegment(graph, edge, bundle) {
  let empty = copyCanvas(graph.canvas);
  if (!edge.pathToJunction || edge.pathToJunction.length === 0)
    return [empty, empty, empty, empty, empty, empty];
  let pathCanvas = copyCanvas(graph.canvas), useAscii = graph.config.useAscii, drawingPath = edge.pathToJunction.map((gc, idx) => bundle.type === "fan-in" && idx === 0 ? getNodeAttachmentPoint(graph, edge.from, edge.startDir) : bundle.type === "fan-out" && idx === edge.pathToJunction.length - 1 ? getNodeAttachmentPoint(graph, edge.to, edge.endDir) : gridToDrawingCoord(graph, gc));
  for (let i = 1;i < drawingPath.length; i++) {
    let from = drawingPath[i - 1], to = drawingPath[i];
    drawingCoordEquals(from, to) || drawLine(pathCanvas, from, to, 1, -1, useAscii, edge.style);
  }
  let cornersCanvas = copyCanvas(graph.canvas);
  for (let idx = 1;idx < edge.pathToJunction.length - 1; idx++) {
    let coord = edge.pathToJunction[idx], dc = gridToDrawingCoord(graph, coord), prevDir = determineDirection(edge.pathToJunction[idx - 1], coord), nextDir = determineDirection(coord, edge.pathToJunction[idx + 1]), corner;
    useAscii ? corner = "+" : dirEquals(prevDir, Right) && dirEquals(nextDir, Down) || dirEquals(prevDir, Up) && dirEquals(nextDir, Left) ? corner = "┐" : dirEquals(prevDir, Right) && dirEquals(nextDir, Up) || dirEquals(prevDir, Down) && dirEquals(nextDir, Left) ? corner = "┘" : dirEquals(prevDir, Left) && dirEquals(nextDir, Down) || dirEquals(prevDir, Up) && dirEquals(nextDir, Right) ? corner = "┌" : dirEquals(prevDir, Left) && dirEquals(nextDir, Up) || dirEquals(prevDir, Down) && dirEquals(nextDir, Right) ? corner = "└" : corner = "+", cornersCanvas[dc.x][dc.y] = corner;
  }
  let boxStartCanvas = copyCanvas(graph.canvas);
  if (bundle.type === "fan-in" && edge.pathToJunction.length >= 2) {
    let firstPoint = drawingPath[0], dir = determineDirection(edge.pathToJunction[0], edge.pathToJunction[1]);
    useAscii || (dirEquals(dir, Up) ? boxStartCanvas[firstPoint.x][firstPoint.y] = "┴" : dirEquals(dir, Down) ? boxStartCanvas[firstPoint.x][firstPoint.y] = "┬" : dirEquals(dir, Left) ? boxStartCanvas[firstPoint.x][firstPoint.y] = "┤" : dirEquals(dir, Right) && (boxStartCanvas[firstPoint.x][firstPoint.y] = "├"));
  }
  let labelCanvas = copyCanvas(graph.canvas);
  return [pathCanvas, boxStartCanvas, empty, empty, cornersCanvas, labelCanvas];
}
function drawBundleSharedPath(graph, bundle) {
  let pathCanvas = copyCanvas(graph.canvas), cornersCanvas = copyCanvas(graph.canvas);
  if (bundle.sharedPath.length < 2)
    return [pathCanvas, cornersCanvas];
  let useAscii = graph.config.useAscii, style = bundle.edges[0]?.style ?? "solid", graphDir = graph.config.graphDirection, drawingPath = bundle.sharedPath.map((gc, idx) => {
    if (bundle.type === "fan-in" && idx === bundle.sharedPath.length - 1) {
      let entryDir = graphDir === "TD" ? Up : Left;
      return getNodeAttachmentPoint(graph, bundle.sharedNode, entryDir);
    }
    if (bundle.type === "fan-out" && idx === 0) {
      let exitDir = graphDir === "TD" ? Down : Right;
      return getNodeAttachmentPoint(graph, bundle.sharedNode, exitDir);
    }
    return gridToDrawingCoord(graph, gc);
  });
  for (let i = 1;i < drawingPath.length; i++) {
    let from = drawingPath[i - 1], to = drawingPath[i];
    drawingCoordEquals(from, to) || drawLine(pathCanvas, from, to, 1, -1, useAscii, style);
  }
  for (let idx = 1;idx < bundle.sharedPath.length - 1; idx++) {
    let coord = bundle.sharedPath[idx], dc = gridToDrawingCoord(graph, coord), prevDir = determineDirection(bundle.sharedPath[idx - 1], coord), nextDir = determineDirection(coord, bundle.sharedPath[idx + 1]), corner;
    useAscii ? corner = "+" : dirEquals(prevDir, Right) && dirEquals(nextDir, Down) || dirEquals(prevDir, Up) && dirEquals(nextDir, Left) ? corner = "┐" : dirEquals(prevDir, Right) && dirEquals(nextDir, Up) || dirEquals(prevDir, Down) && dirEquals(nextDir, Left) ? corner = "┘" : dirEquals(prevDir, Left) && dirEquals(nextDir, Down) || dirEquals(prevDir, Up) && dirEquals(nextDir, Right) ? corner = "┌" : dirEquals(prevDir, Left) && dirEquals(nextDir, Up) || dirEquals(prevDir, Down) && dirEquals(nextDir, Right) ? corner = "└" : corner = "+", cornersCanvas[dc.x][dc.y] = corner;
  }
  return [pathCanvas, cornersCanvas];
}
function drawBundleArrowhead(graph, bundle) {
  let canvas = copyCanvas(graph.canvas);
  if (bundle.sharedPath.length < 2)
    return canvas;
  let lastIdx = bundle.sharedPath.length - 1, secondLast = bundle.sharedPath[lastIdx - 1], last = bundle.sharedPath[lastIdx], dir = determineDirection(secondLast, last), graphDir = graph.config.graphDirection, entryDir = graphDir === "TD" ? Up : Left, dc = getNodeAttachmentPoint(graph, bundle.sharedNode, entryDir);
  graphDir === "TD" ? dc.y -= 1 : dc.x -= 1;
  let char;
  return graph.config.useAscii ? dirEquals(dir, Up) ? char = "^" : dirEquals(dir, Down) ? char = "v" : dirEquals(dir, Left) ? char = "<" : dirEquals(dir, Right) ? char = ">" : char = "v" : dirEquals(dir, Up) ? char = "▲" : dirEquals(dir, Down) ? char = "▼" : dirEquals(dir, Left) ? char = "◄" : dirEquals(dir, Right) ? char = "►" : char = "▼", canvas[dc.x][dc.y] = char, canvas;
}
function drawBundledEdgeArrowhead(graph, edge) {
  let canvas = copyCanvas(graph.canvas);
  if (!edge.pathToJunction || edge.pathToJunction.length < 2)
    return canvas;
  let lastIdx = edge.pathToJunction.length - 1, secondLast = edge.pathToJunction[lastIdx - 1], last = edge.pathToJunction[lastIdx], dir = determineDirection(secondLast, last), graphDir = graph.config.graphDirection, entryDir = graphDir === "TD" ? Up : Left, dc = getNodeAttachmentPoint(graph, edge.to, entryDir);
  graphDir === "TD" ? dc.y -= 1 : dc.x -= 1;
  let char;
  return graph.config.useAscii ? dirEquals(dir, Up) ? char = "^" : dirEquals(dir, Down) ? char = "v" : dirEquals(dir, Left) ? char = "<" : dirEquals(dir, Right) ? char = ">" : char = "v" : dirEquals(dir, Up) ? char = "▲" : dirEquals(dir, Down) ? char = "▼" : dirEquals(dir, Left) ? char = "◄" : dirEquals(dir, Right) ? char = "►" : char = "▼", canvas[dc.x][dc.y] = char, canvas;
}
function drawJunctionCharacter(graph, bundle) {
  let canvas = copyCanvas(graph.canvas);
  if (!bundle.junctionPoint)
    return canvas;
  let dc = gridToDrawingCoord(graph, bundle.junctionPoint), useAscii = graph.config.useAscii, hasUp = false, hasDown = false, hasLeft = false, hasRight = false;
  if (bundle.sharedPath.length >= 2) {
    let junctionIdx = bundle.type === "fan-in" ? 0 : bundle.sharedPath.length - 1, adjacentIdx = bundle.type === "fan-in" ? 1 : bundle.sharedPath.length - 2, sharedDir = determineDirection(bundle.sharedPath[junctionIdx], bundle.sharedPath[adjacentIdx]);
    dirEquals(sharedDir, Down) ? hasDown = true : dirEquals(sharedDir, Up) ? hasUp = true : dirEquals(sharedDir, Right) ? hasRight = true : dirEquals(sharedDir, Left) && (hasLeft = true);
  }
  for (let edge of bundle.edges)
    if (edge.pathToJunction && edge.pathToJunction.length >= 2) {
      let junctionIdx = bundle.type === "fan-in" ? edge.pathToJunction.length - 1 : 0, adjacentIdx = bundle.type === "fan-in" ? edge.pathToJunction.length - 2 : 1, arrivalDir = determineDirection(edge.pathToJunction[adjacentIdx], edge.pathToJunction[junctionIdx]);
      dirEquals(arrivalDir, Down) ? hasUp = true : dirEquals(arrivalDir, Up) ? hasDown = true : dirEquals(arrivalDir, Right) ? hasLeft = true : dirEquals(arrivalDir, Left) && (hasRight = true);
    }
  let char;
  return useAscii ? char = "+" : hasUp && hasDown && hasLeft && hasRight ? char = "┼" : hasDown && hasLeft && hasRight && !hasUp ? char = "┬" : hasUp && hasLeft && hasRight && !hasDown ? char = "┴" : hasUp && hasDown && hasRight && !hasLeft ? char = "├" : hasUp && hasDown && hasLeft && !hasRight ? char = "┤" : hasLeft && hasRight ? char = "─" : hasUp && hasDown ? char = "│" : hasDown && hasRight ? char = "┌" : hasDown && hasLeft ? char = "┐" : hasUp && hasRight ? char = "└" : hasUp && hasLeft ? char = "┘" : char = "┼", canvas[dc.x][dc.y] = char, canvas;
}
function drawSubgraphBox(sg, graph) {
  let width = sg.maxX - sg.minX, height = sg.maxY - sg.minY;
  if (width <= 0 || height <= 0)
    return mkCanvas(0, 0);
  let from = { x: 0, y: 0 }, to = { x: width, y: height }, canvas = mkCanvas(width, height);
  if (graph.config.useAscii) {
    for (let x = from.x + 1;x < to.x; x++)
      canvas[x][from.y] = "-";
    for (let x = from.x + 1;x < to.x; x++)
      canvas[x][to.y] = "-";
    for (let y = from.y + 1;y < to.y; y++)
      canvas[from.x][y] = "|";
    for (let y = from.y + 1;y < to.y; y++)
      canvas[to.x][y] = "|";
    canvas[from.x][from.y] = "+", canvas[to.x][from.y] = "+", canvas[from.x][to.y] = "+", canvas[to.x][to.y] = "+";
  } else {
    for (let x = from.x + 1;x < to.x; x++)
      canvas[x][from.y] = "─";
    for (let x = from.x + 1;x < to.x; x++)
      canvas[x][to.y] = "─";
    for (let y = from.y + 1;y < to.y; y++)
      canvas[from.x][y] = "│";
    for (let y = from.y + 1;y < to.y; y++)
      canvas[to.x][y] = "│";
    canvas[from.x][from.y] = "┌", canvas[to.x][from.y] = "┐", canvas[from.x][to.y] = "└", canvas[to.x][to.y] = "┘";
  }
  return canvas;
}
function drawSubgraphLabel(sg, graph) {
  let width = sg.maxX - sg.minX, height = sg.maxY - sg.minY;
  if (width <= 0 || height <= 0)
    return [mkCanvas(0, 0), { x: 0, y: 0 }];
  let canvas = mkCanvas(width, height), lines = splitLines(sg.name);
  for (let i = 0;i < lines.length; i++) {
    let line = lines[i], labelY = 1 + i, labelX = Math.floor(width / 2) - Math.floor(line.length / 2);
    labelX < 1 && (labelX = 1);
    for (let j = 0;j < line.length; j++)
      labelX + j < width && labelY < height && (canvas[labelX + j][labelY] = line[j]);
  }
  return [canvas, { x: sg.minX, y: sg.minY }];
}
function sortSubgraphsByDepth(subgraphs) {
  function getDepth(sg) {
    return sg.parent === null ? 0 : 1 + getDepth(sg.parent);
  }
  let sorted = [...subgraphs];
  return sorted.sort((a, b) => getDepth(a) - getDepth(b)), sorted;
}
function fillRolesFromCanvas(roleCanvas, canvas, offset, role) {
  for (let x = 0;x < canvas.length; x++)
    for (let y = 0;y < (canvas[0]?.length ?? 0); y++) {
      let char = canvas[x]?.[y];
      if (char && char !== " ") {
        let rx = x + offset.x, ry = y + offset.y;
        rx >= 0 && ry >= 0 && setRole(roleCanvas, rx, ry, role);
      }
    }
}
function fillRolesFromCanvases(roleCanvas, canvases, offset, role) {
  for (let canvas of canvases)
    fillRolesFromCanvas(roleCanvas, canvas, offset, role);
}
function fillRolesForNodeBox(roleCanvas, canvas, offset) {
  let isBorderChar = (c) => /^[┌┐└┘├┤┬┴┼│─╭╮╰╯+\-|.':]$/.test(c);
  for (let x = 0;x < canvas.length; x++)
    for (let y = 0;y < (canvas[0]?.length ?? 0); y++) {
      let char = canvas[x]?.[y];
      if (char && char !== " ") {
        let rx = x + offset.x, ry = y + offset.y;
        rx >= 0 && ry >= 0 && setRole(roleCanvas, rx, ry, isBorderChar(char) ? "border" : "text");
      }
    }
}
function drawGraph(graph) {
  let useAscii = graph.config.useAscii, zero = { x: 0, y: 0 }, sortedSgs = sortSubgraphsByDepth(graph.subgraphs);
  for (let sg of sortedSgs) {
    let sgCanvas = drawSubgraphBox(sg, graph), offset = { x: sg.minX, y: sg.minY };
    graph.canvas = mergeCanvases(graph.canvas, offset, useAscii, sgCanvas), fillRolesFromCanvas(graph.roleCanvas, sgCanvas, offset, "border");
  }
  for (let node of graph.nodes)
    !node.drawn && node.drawingCoord && node.drawing && (graph.canvas = mergeCanvases(graph.canvas, node.drawingCoord, useAscii, node.drawing), fillRolesForNodeBox(graph.roleCanvas, node.drawing, node.drawingCoord), node.drawn = true);
  let lineCanvases = [], cornerCanvases = [], arrowHeadEndCanvases = [], arrowHeadStartCanvases = [], boxStartCanvases = [], labelCanvases = [], junctionCanvases = [], processedBundles = /* @__PURE__ */ new Set;
  for (let edge of graph.edges)
    if (edge.bundle && edge.pathToJunction) {
      let bundle = edge.bundle, [pathC, boxStartC, , , cornersC, labelC] = drawBundledEdgeSegment(graph, edge, bundle);
      if (lineCanvases.push(pathC), cornerCanvases.push(cornersC), boxStartCanvases.push(boxStartC), labelCanvases.push(labelC), !processedBundles.has(bundle)) {
        processedBundles.add(bundle);
        let [sharedPathC, sharedCornersC] = drawBundleSharedPath(graph, bundle);
        if (lineCanvases.push(sharedPathC), cornerCanvases.push(sharedCornersC), bundle.type === "fan-in") {
          let arrowHeadC = drawBundleArrowhead(graph, bundle);
          arrowHeadEndCanvases.push(arrowHeadC);
        }
        let junctionC = drawJunctionCharacter(graph, bundle);
        junctionCanvases.push(junctionC);
      }
      if (bundle.type === "fan-out" && edge.hasArrowEnd) {
        let arrowHeadC = drawBundledEdgeArrowhead(graph, edge);
        arrowHeadEndCanvases.push(arrowHeadC);
      }
    } else {
      let [pathC, boxStartC, arrowHeadEndC, arrowHeadStartC, cornersC, labelC] = drawArrow(graph, edge);
      lineCanvases.push(pathC), cornerCanvases.push(cornersC), arrowHeadEndCanvases.push(arrowHeadEndC), arrowHeadStartCanvases.push(arrowHeadStartC), boxStartCanvases.push(boxStartC), labelCanvases.push(labelC);
    }
  graph.canvas = mergeCanvases(graph.canvas, zero, useAscii, ...lineCanvases), fillRolesFromCanvases(graph.roleCanvas, lineCanvases, zero, "line"), graph.canvas = mergeCanvases(graph.canvas, zero, useAscii, ...cornerCanvases), fillRolesFromCanvases(graph.roleCanvas, cornerCanvases, zero, "corner"), graph.canvas = mergeCanvases(graph.canvas, zero, useAscii, ...junctionCanvases), fillRolesFromCanvases(graph.roleCanvas, junctionCanvases, zero, "junction"), graph.canvas = mergeCanvases(graph.canvas, zero, useAscii, ...arrowHeadEndCanvases), fillRolesFromCanvases(graph.roleCanvas, arrowHeadEndCanvases, zero, "arrow"), graph.canvas = mergeCanvases(graph.canvas, zero, useAscii, ...boxStartCanvases), fillRolesFromCanvases(graph.roleCanvas, boxStartCanvases, zero, "junction"), graph.canvas = mergeCanvases(graph.canvas, zero, useAscii, ...arrowHeadStartCanvases), fillRolesFromCanvases(graph.roleCanvas, arrowHeadStartCanvases, zero, "arrow"), graph.canvas = mergeCanvases(graph.canvas, zero, useAscii, ...labelCanvases);
  for (let label of labelCanvases)
    clearLabelGaps(graph.canvas, label);
  fillRolesFromCanvases(graph.roleCanvas, labelCanvases, zero, "text");
  for (let sg of graph.subgraphs) {
    if (sg.nodes.length === 0)
      continue;
    let [labelCanvas, offset] = drawSubgraphLabel(sg, graph);
    graph.canvas = mergeCanvases(graph.canvas, offset, useAscii, labelCanvas), fillRolesFromCanvas(graph.roleCanvas, labelCanvas, offset, "text");
  }
  return graph.canvas;
}
function gridToDrawingCoord(graph, c, dir) {
  let target = dir ? { x: c.x + dir.x, y: c.y + dir.y } : c, x = 0;
  for (let col = 0;col < target.x; col++)
    x += graph.columnWidth.get(col) ?? 0;
  let y = 0;
  for (let row = 0;row < target.y; row++)
    y += graph.rowHeight.get(row) ?? 0;
  let colW = graph.columnWidth.get(target.x) ?? 0, rowH = graph.rowHeight.get(target.y) ?? 0;
  return {
    x: x + Math.floor(colW / 2) + graph.offsetX,
    y: y + Math.floor(rowH / 2) + graph.offsetY
  };
}
function lineToDrawing(graph, line) {
  return line.map((c) => gridToDrawingCoord(graph, c));
}
function reserveSpotInGrid(graph, node, requested, effectiveDir) {
  let dir = effectiveDir ?? getEffectiveDirection2(graph, node);
  if (graph.grid.has(gridKey(requested)))
    return dir === "LR" ? reserveSpotInGrid(graph, node, { x: requested.x, y: requested.y + 4 }, dir) : reserveSpotInGrid(graph, node, { x: requested.x + 4, y: requested.y }, dir);
  for (let dx = 0;dx < 3; dx++)
    for (let dy = 0;dy < 3; dy++) {
      let reserved = { x: requested.x + dx, y: requested.y + dy };
      graph.grid.set(gridKey(reserved), node);
    }
  return node.gridCoord = requested, requested;
}
function setColumnWidth(graph, node) {
  let gc = node.gridCoord, padding = graph.config.boxBorderPadding, shapeDims = getShapeDimensions(node.shape, node.displayLabel, {
    useAscii: graph.config.useAscii,
    padding
  }), { gridColumns: colWidths, gridRows: rowHeights } = shapeDims;
  for (let idx = 0;idx < colWidths.length; idx++) {
    let xCoord = gc.x + idx, current = graph.columnWidth.get(xCoord) ?? 0;
    graph.columnWidth.set(xCoord, Math.max(current, colWidths[idx]));
  }
  for (let idx = 0;idx < rowHeights.length; idx++) {
    let yCoord = gc.y + idx, current = graph.rowHeight.get(yCoord) ?? 0;
    graph.rowHeight.set(yCoord, Math.max(current, rowHeights[idx]));
  }
  if (gc.x > 0) {
    let current = graph.columnWidth.get(gc.x - 1) ?? 0;
    graph.columnWidth.set(gc.x - 1, Math.max(current, graph.config.paddingX));
  }
  if (gc.y > 0) {
    let basePadding = graph.config.paddingY;
    hasIncomingEdgeFromOutsideSubgraph(graph, node) && (basePadding += 4);
    let current = graph.rowHeight.get(gc.y - 1) ?? 0;
    graph.rowHeight.set(gc.y - 1, Math.max(current, basePadding));
  }
}
function increaseGridSizeForPath(graph, path) {
  for (let c of path)
    graph.columnWidth.has(c.x) || graph.columnWidth.set(c.x, Math.floor(graph.config.paddingX / 2)), graph.rowHeight.has(c.y) || graph.rowHeight.set(c.y, Math.floor(graph.config.paddingY / 2));
}
function isNodeInAnySubgraph(graph, node) {
  return graph.subgraphs.some((sg) => sg.nodes.includes(node));
}
function getNodeSubgraph(graph, node) {
  let innermost = null;
  for (let sg of graph.subgraphs)
    sg.nodes.includes(node) && (!innermost || isAncestorOrSelf2(innermost, sg)) && (innermost = sg);
  return innermost;
}
function isAncestorOrSelf2(candidate, target) {
  let current = target;
  for (;current !== null; ) {
    if (current === candidate)
      return true;
    current = current.parent;
  }
  return false;
}
function getEffectiveDirection2(graph, node) {
  let sg = getNodeSubgraph(graph, node);
  return sg?.direction ? sg.direction : graph.config.graphDirection;
}
function hasIncomingEdgeFromOutsideSubgraph(graph, node) {
  let nodeSg = getNodeSubgraph(graph, node);
  if (!nodeSg)
    return false;
  let hasExternalEdge = false;
  for (let edge of graph.edges)
    if (edge.to === node && getNodeSubgraph(graph, edge.from) !== nodeSg) {
      hasExternalEdge = true;
      break;
    }
  if (!hasExternalEdge)
    return false;
  for (let otherNode of nodeSg.nodes) {
    if (otherNode === node || !otherNode.gridCoord)
      continue;
    let otherHasExternal = false;
    for (let edge of graph.edges)
      if (edge.to === otherNode && getNodeSubgraph(graph, edge.from) !== nodeSg) {
        otherHasExternal = true;
        break;
      }
    if (otherHasExternal && otherNode.gridCoord.y < node.gridCoord.y)
      return false;
  }
  return true;
}
function calculateSubgraphBoundingBox(graph, sg) {
  if (sg.nodes.length === 0)
    return;
  let minX = 1e6, minY = 1e6, maxX = -1e6, maxY = -1e6;
  for (let child of sg.children)
    calculateSubgraphBoundingBox(graph, child), child.nodes.length > 0 && (minX = Math.min(minX, child.minX), minY = Math.min(minY, child.minY), maxX = Math.max(maxX, child.maxX), maxY = Math.max(maxY, child.maxY));
  for (let node of sg.nodes) {
    if (!node.drawingCoord || !node.drawing)
      continue;
    let nodeMinX = node.drawingCoord.x, nodeMinY = node.drawingCoord.y, nodeMaxX = nodeMinX + node.drawing.length - 1, nodeMaxY = nodeMinY + node.drawing[0].length - 1;
    minX = Math.min(minX, nodeMinX), minY = Math.min(minY, nodeMinY), maxX = Math.max(maxX, nodeMaxX), maxY = Math.max(maxY, nodeMaxY);
  }
  let subgraphPadding = 2, subgraphLabelSpace = 2;
  sg.minX = minX - subgraphPadding, sg.minY = minY - subgraphPadding - subgraphLabelSpace, sg.maxX = maxX + subgraphPadding, sg.maxY = maxY + subgraphPadding;
}
function ensureSubgraphSpacing(graph) {
  let rootSubgraphs = graph.subgraphs.filter((sg) => sg.parent === null && sg.nodes.length > 0);
  for (let i = 0;i < rootSubgraphs.length; i++)
    for (let j = i + 1;j < rootSubgraphs.length; j++) {
      let sg1 = rootSubgraphs[i], sg2 = rootSubgraphs[j];
      sg1.minX < sg2.maxX && sg1.maxX > sg2.minX && (sg1.maxY >= sg2.minY - 1 && sg1.minY < sg2.minY ? sg2.minY = sg1.maxY + 1 + 1 : sg2.maxY >= sg1.minY - 1 && sg2.minY < sg1.minY && (sg1.minY = sg2.maxY + 1 + 1)), sg1.minY < sg2.maxY && sg1.maxY > sg2.minY && (sg1.maxX >= sg2.minX - 1 && sg1.minX < sg2.minX ? sg2.minX = sg1.maxX + 1 + 1 : sg2.maxX >= sg1.minX - 1 && sg2.minX < sg1.minX && (sg1.minX = sg2.maxX + 1 + 1));
    }
}
function calculateSubgraphBoundingBoxes(graph) {
  for (let sg of graph.subgraphs)
    calculateSubgraphBoundingBox(graph, sg);
  ensureSubgraphSpacing(graph);
}
function offsetDrawingForSubgraphs(graph) {
  if (graph.subgraphs.length === 0)
    return;
  let minX = 0, minY = 0;
  for (let sg of graph.subgraphs)
    minX = Math.min(minX, sg.minX), minY = Math.min(minY, sg.minY);
  let offsetX = -minX, offsetY = -minY;
  if (!(offsetX === 0 && offsetY === 0)) {
    graph.offsetX = offsetX, graph.offsetY = offsetY;
    for (let sg of graph.subgraphs)
      sg.minX += offsetX, sg.minY += offsetY, sg.maxX += offsetX, sg.maxY += offsetY;
    for (let node of graph.nodes)
      node.drawingCoord && (node.drawingCoord.x += offsetX, node.drawingCoord.y += offsetY);
  }
}
function createMapping(graph) {
  let dir = graph.config.graphDirection, highestPositionPerLevel = new Array(1e4).fill(0), nodesFound = /* @__PURE__ */ new Set, initialRoots = [];
  for (let node of graph.nodes) {
    nodesFound.has(node.name) || initialRoots.push(node), nodesFound.add(node.name);
    for (let child of getChildren(graph, node))
      nodesFound.add(child.name);
  }
  let rootNodes = initialRoots.filter((node) => {
    let nodeSg = getNodeSubgraph(graph, node);
    if (!nodeSg)
      return true;
    for (let edge of graph.edges)
      if (edge.to === node && getNodeSubgraph(graph, edge.from) !== nodeSg)
        return false;
    return true;
  }), hasExternalRoots = false, hasSubgraphRootsWithEdges = false;
  for (let node of rootNodes)
    isNodeInAnySubgraph(graph, node) ? getChildren(graph, node).length > 0 && (hasSubgraphRootsWithEdges = true) : hasExternalRoots = true;
  let shouldSeparate = dir === "LR" && hasExternalRoots && hasSubgraphRootsWithEdges, externalRootNodes, subgraphRootNodes = [];
  shouldSeparate ? (externalRootNodes = rootNodes.filter((n) => !isNodeInAnySubgraph(graph, n)), subgraphRootNodes = rootNodes.filter((n) => isNodeInAnySubgraph(graph, n))) : externalRootNodes = rootNodes;
  for (let node of externalRootNodes) {
    let requested = dir === "LR" ? { x: 0, y: highestPositionPerLevel[0] } : { x: highestPositionPerLevel[0], y: 0 };
    reserveSpotInGrid(graph, graph.nodes[node.index], requested), highestPositionPerLevel[0] = highestPositionPerLevel[0] + 4;
  }
  if (shouldSeparate && subgraphRootNodes.length > 0)
    for (let node of subgraphRootNodes) {
      let requested = dir === "LR" ? { x: 4, y: highestPositionPerLevel[4] } : { x: highestPositionPerLevel[4], y: 4 };
      reserveSpotInGrid(graph, graph.nodes[node.index], requested), highestPositionPerLevel[4] = highestPositionPerLevel[4] + 4;
    }
  let placedCount = externalRootNodes.length + subgraphRootNodes.length;
  for (;placedCount < graph.nodes.length; ) {
    let prevCount = placedCount;
    for (let node of graph.nodes) {
      if (node.gridCoord === null)
        continue;
      let gc = node.gridCoord;
      for (let child of getChildren(graph, node)) {
        if (child.gridCoord !== null)
          continue;
        let parentSg = getNodeSubgraph(graph, node), childSg = getNodeSubgraph(graph, child), edgeDir = parentSg && parentSg === childSg && parentSg.direction ? parentSg.direction : graph.config.graphDirection, childLevel = edgeDir === "LR" ? gc.x + 4 : gc.y + 4, highestPosition;
        edgeDir !== graph.config.graphDirection ? highestPosition = edgeDir === "LR" ? gc.y : gc.x : highestPosition = highestPositionPerLevel[childLevel];
        let requested = edgeDir === "LR" ? { x: childLevel, y: highestPosition } : { x: highestPosition, y: childLevel };
        reserveSpotInGrid(graph, graph.nodes[child.index], requested, edgeDir), edgeDir === graph.config.graphDirection && (highestPositionPerLevel[childLevel] = highestPosition + 4), placedCount++;
      }
    }
    if (placedCount === prevCount)
      break;
  }
  for (let node of graph.nodes)
    setColumnWidth(graph, node);
  graph.bundles = analyzeEdgeBundles(graph), processBundles(graph);
  for (let edge of graph.edges) {
    if (edge.bundle && edge.path.length > 0) {
      increaseGridSizeForPath(graph, edge.path), determineLabelLine(graph, edge);
      continue;
    }
    determinePath(graph, edge), increaseGridSizeForPath(graph, edge.path), determineLabelLine(graph, edge);
  }
  for (let node of graph.nodes)
    node.drawingCoord = gridToDrawingCoord(graph, node.gridCoord), node.drawing = drawBox(node, graph);
  setCanvasSizeToGrid(graph.canvas, graph.columnWidth, graph.rowHeight), setRoleCanvasSizeToGrid(graph.roleCanvas, graph.columnWidth, graph.rowHeight), calculateSubgraphBoundingBoxes(graph), offsetDrawingForSubgraphs(graph);
}
function getEdgesFromNode(graph, node) {
  return graph.edges.filter((e) => e.from.name === node.name);
}
function getChildren(graph, node) {
  return getEdgesFromNode(graph, node).map((e) => e.to);
}
function parseSequenceDiagram(lines) {
  let diagram = {
    actors: [],
    messages: [],
    blocks: [],
    notes: []
  }, actorIds = /* @__PURE__ */ new Set, blockStack = [];
  for (let i = 1;i < lines.length; i++) {
    let line = lines[i], actorMatch = line.match(/^(participant|actor)\s+(\S+?)(?:\s+as\s+(.+))?$/);
    if (actorMatch) {
      let type = actorMatch[1], id = actorMatch[2], rawLabel = actorMatch[3]?.trim() ?? id, label = normalizeBrTags(rawLabel);
      actorIds.has(id) || (actorIds.add(id), diagram.actors.push({ id, label, type }));
      continue;
    }
    let noteMatch = line.match(/^Note\s+(left of|right of|over)\s+([^:]+):\s*(.+)$/i);
    if (noteMatch) {
      let posStr = noteMatch[1].toLowerCase(), actorsStr = noteMatch[2].trim(), text = normalizeBrTags(noteMatch[3].trim()), noteActorIds = actorsStr.split(",").map((s) => s.trim());
      for (let aid of noteActorIds)
        ensureActor(diagram, actorIds, aid);
      let position = "over";
      posStr === "left of" ? position = "left" : posStr === "right of" && (position = "right"), diagram.notes.push({
        actorIds: noteActorIds,
        text,
        position,
        afterIndex: diagram.messages.length - 1
      });
      continue;
    }
    let blockMatch = line.match(/^(loop|alt|opt|par|critical|break|rect)\s*(.*)$/);
    if (blockMatch) {
      let blockType = blockMatch[1], rawBlockLabel = blockMatch[2]?.trim() ?? "", label = normalizeBrTags(rawBlockLabel);
      blockStack.push({
        type: blockType,
        label,
        startIndex: diagram.messages.length,
        dividers: []
      });
      continue;
    }
    let dividerMatch = line.match(/^(else|and)\s*(.*)$/);
    if (dividerMatch && blockStack.length > 0) {
      let rawDividerLabel = dividerMatch[2]?.trim() ?? "", label = normalizeBrTags(rawDividerLabel);
      blockStack[blockStack.length - 1].dividers.push({
        index: diagram.messages.length,
        label
      });
      continue;
    }
    if (line === "end" && blockStack.length > 0) {
      let completed = blockStack.pop();
      diagram.blocks.push({
        type: completed.type,
        label: completed.label,
        startIndex: completed.startIndex,
        endIndex: Math.max(diagram.messages.length - 1, completed.startIndex),
        dividers: completed.dividers
      });
      continue;
    }
    let msgMatch = line.match(/^(\S+?)\s*(--?>?>|--?[)x]|--?>>|--?>)\s*([+-]?)(\S+?)\s*:\s*(.+)$/);
    if (msgMatch) {
      let from = msgMatch[1], arrow = msgMatch[2], activationMark = msgMatch[3], to = msgMatch[4], label = normalizeBrTags(msgMatch[5].trim());
      ensureActor(diagram, actorIds, from), ensureActor(diagram, actorIds, to);
      let lineStyle = arrow.startsWith("--") ? "dashed" : "solid", arrowHead = arrow.includes(">>") || arrow.includes("x") ? "filled" : "open", msg = {
        from,
        to,
        label,
        lineStyle,
        arrowHead
      };
      activationMark === "+" && (msg.activate = true), activationMark === "-" && (msg.deactivate = true), diagram.messages.push(msg);
      continue;
    }
    let simpleMsgMatch = line.match(/^(\S+?)\s*(->>|-->>|-\)|--\)|-x|--x|->|-->)\s*([+-]?)(\S+?)\s*:\s*(.+)$/);
    if (simpleMsgMatch) {
      let from = simpleMsgMatch[1], arrow = simpleMsgMatch[2], activationMark = simpleMsgMatch[3], to = simpleMsgMatch[4], label = normalizeBrTags(simpleMsgMatch[5].trim());
      ensureActor(diagram, actorIds, from), ensureActor(diagram, actorIds, to);
      let lineStyle = arrow.startsWith("--") ? "dashed" : "solid", arrowHead = arrow.includes(">>") || arrow.includes("x") ? "filled" : "open", msg = { from, to, label, lineStyle, arrowHead };
      activationMark === "+" && (msg.activate = true), activationMark === "-" && (msg.deactivate = true), diagram.messages.push(msg);
      continue;
    }
  }
  return diagram;
}
function ensureActor(diagram, actorIds, id) {
  actorIds.has(id) || (actorIds.add(id), diagram.actors.push({ id, label: id, type: "participant" }));
}
function renderSequenceAscii(text, config, colorMode, theme) {
  let lines = text.split(`
`).map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith("%%")), diagram = parseSequenceDiagram(lines);
  if (diagram.actors.length === 0)
    return "";
  let useAscii = config.useAscii, H = useAscii ? "-" : "─", V = useAscii ? "|" : "│", TL = useAscii ? "+" : "┌", TR = useAscii ? "+" : "┐", BL = useAscii ? "+" : "└", BR = useAscii ? "+" : "┘", JT = useAscii ? "+" : "┬", JB = useAscii ? "+" : "┴", JL = useAscii ? "+" : "├", JR = useAscii ? "+" : "┤", actorIdx = /* @__PURE__ */ new Map;
  diagram.actors.forEach((a, i) => actorIdx.set(a.id, i));
  let boxPad = 1, halfBox = diagram.actors.map((a) => maxLineWidth(a.label) + 2 * boxPad + 2).map((w) => Math.ceil(w / 2)), actorBoxHeights = diagram.actors.map((a) => lineCount2(a.label) + 2), actorBoxH = Math.max(...actorBoxHeights, 3), adjMaxWidth = new Array(Math.max(diagram.actors.length - 1, 0)).fill(0);
  for (let msg of diagram.messages) {
    let fi = actorIdx.get(msg.from), ti = actorIdx.get(msg.to);
    if (fi === ti)
      continue;
    let lo = Math.min(fi, ti), hi = Math.max(fi, ti), needed = maxLineWidth(msg.label) + 4, numGaps = hi - lo, perGap = Math.ceil(needed / numGaps);
    for (let g = lo;g < hi; g++)
      adjMaxWidth[g] = Math.max(adjMaxWidth[g], perGap);
  }
  let llX = [halfBox[0]];
  for (let i = 1;i < diagram.actors.length; i++) {
    let gap = Math.max(halfBox[i - 1] + halfBox[i] + 2, adjMaxWidth[i - 1] + 2, 10);
    llX[i] = llX[i - 1] + gap;
  }
  let msgArrowY = [], msgLabelY = [], blockStartY = /* @__PURE__ */ new Map, blockEndY = /* @__PURE__ */ new Map, divYMap = /* @__PURE__ */ new Map, notePositions = [], curY = actorBoxH;
  for (let m = 0;m < diagram.messages.length; m++) {
    for (let b = 0;b < diagram.blocks.length; b++)
      diagram.blocks[b].startIndex === m && (curY += 2, blockStartY.set(b, curY - 1));
    for (let b = 0;b < diagram.blocks.length; b++)
      for (let d = 0;d < diagram.blocks[b].dividers.length; d++)
        diagram.blocks[b].dividers[d].index === m && (curY += 1, divYMap.set(`${b}:${d}`, curY), curY += 1);
    curY += 1;
    let msg = diagram.messages[m], isSelf = msg.from === msg.to, msgLineCount = lineCount2(msg.label);
    isSelf ? (msgLabelY[m] = curY + 1, msgArrowY[m] = curY, curY += 2 + msgLineCount) : (msgLabelY[m] = curY, msgArrowY[m] = curY + msgLineCount, curY += msgLineCount + 1);
    for (let n = 0;n < diagram.notes.length; n++)
      if (diagram.notes[n].afterIndex === m) {
        curY += 1;
        let note = diagram.notes[n], nLines = splitLines(note.text), nWidth = Math.max(...nLines.map((l) => l.length)) + 4, nHeight = nLines.length + 2, aIdx = actorIdx.get(note.actorIds[0]) ?? 0, nx;
        if (note.position === "left")
          nx = llX[aIdx] - nWidth - 1;
        else if (note.position === "right")
          nx = llX[aIdx] + 2;
        else if (note.actorIds.length >= 2) {
          let aIdx2 = actorIdx.get(note.actorIds[1]) ?? aIdx;
          nx = Math.floor((llX[aIdx] + llX[aIdx2]) / 2) - Math.floor(nWidth / 2);
        } else
          nx = llX[aIdx] - Math.floor(nWidth / 2);
        nx = Math.max(0, nx), notePositions.push({ x: nx, y: curY, width: nWidth, height: nHeight, lines: nLines }), curY += nHeight;
      }
    for (let b = 0;b < diagram.blocks.length; b++)
      diagram.blocks[b].endIndex === m && (curY += 1, blockEndY.set(b, curY), curY += 1);
  }
  curY += 1;
  let footerY = curY, totalH = footerY + actorBoxH, lastLL = llX[llX.length - 1] ?? 0, lastHalf = halfBox[halfBox.length - 1] ?? 0, totalW = lastLL + lastHalf + 2;
  for (let m = 0;m < diagram.messages.length; m++) {
    let msg = diagram.messages[m];
    if (msg.from === msg.to) {
      let fi = actorIdx.get(msg.from), selfRight = llX[fi] + 6 + 2 + msg.label.length;
      totalW = Math.max(totalW, selfRight + 1);
    }
  }
  for (let np of notePositions)
    totalW = Math.max(totalW, np.x + np.width + 1);
  let canvas = mkCanvas(totalW, totalH - 1), rc = mkRoleCanvas(totalW, totalH - 1);
  function setC(x, y, ch, role) {
    x >= 0 && x < canvas.length && y >= 0 && y < (canvas[0]?.length ?? 0) && (canvas[x][y] = ch, setRole(rc, x, y, role));
  }
  function drawActorBox(cx, topY, label) {
    let lines2 = splitLines(label), maxW = maxLineWidth(label), w = maxW + 2 * boxPad + 2, h2 = lines2.length + 2, left = cx - Math.floor(w / 2);
    setC(left, topY, TL, "border");
    for (let x = 1;x < w - 1; x++)
      setC(left + x, topY, H, "border");
    setC(left + w - 1, topY, TR, "border");
    for (let i = 0;i < lines2.length; i++) {
      let row = topY + 1 + i;
      setC(left, row, V, "border"), setC(left + w - 1, row, V, "border");
      let line = lines2[i], ls = left + 1 + boxPad + Math.floor((maxW - line.length) / 2);
      for (let j = 0;j < line.length; j++)
        setC(ls + j, row, line[j], "text");
    }
    let bottomY = topY + h2 - 1;
    setC(left, bottomY, BL, "border");
    for (let x = 1;x < w - 1; x++)
      setC(left + x, bottomY, H, "border");
    setC(left + w - 1, bottomY, BR, "border");
  }
  for (let i = 0;i < diagram.actors.length; i++) {
    let x = llX[i];
    for (let y = actorBoxH;y <= footerY; y++)
      setC(x, y, V, "line");
  }
  for (let i = 0;i < diagram.actors.length; i++) {
    let actor = diagram.actors[i];
    drawActorBox(llX[i], 0, actor.label), drawActorBox(llX[i], footerY, actor.label), useAscii || (setC(llX[i], actorBoxH - 1, JT, "junction"), setC(llX[i], footerY, JB, "junction"));
  }
  for (let m = 0;m < diagram.messages.length; m++) {
    let msg = diagram.messages[m], fi = actorIdx.get(msg.from), ti = actorIdx.get(msg.to), fromX = llX[fi], toX = llX[ti], isSelf = fi === ti, isDashed = msg.lineStyle === "dashed", isFilled = msg.arrowHead === "filled", lineChar = isDashed ? useAscii ? "." : "╌" : H;
    if (isSelf) {
      let y0 = msgArrowY[m], loopW = Math.max(4, 4);
      setC(fromX, y0, JL, "junction");
      for (let x = fromX + 1;x < fromX + loopW; x++)
        setC(x, y0, lineChar, "line");
      setC(fromX + loopW, y0, useAscii ? "+" : "┐", "corner"), setC(fromX + loopW, y0 + 1, V, "line");
      let labelX = fromX + loopW + 2;
      for (let i = 0;i < msg.label.length; i++)
        labelX + i < totalW && setC(labelX + i, y0 + 1, msg.label[i], "text");
      let arrowChar = isFilled ? useAscii ? "<" : "◀" : useAscii ? "<" : "◁";
      setC(fromX, y0 + 2, arrowChar, "arrow");
      for (let x = fromX + 1;x < fromX + loopW; x++)
        setC(x, y0 + 2, lineChar, "line");
      setC(fromX + loopW, y0 + 2, useAscii ? "+" : "┘", "corner");
    } else {
      let labelY = msgLabelY[m], arrowY = msgArrowY[m], leftToRight = fromX < toX, midX = Math.floor((fromX + toX) / 2), msgLines = splitLines(msg.label);
      for (let lineIdx = 0;lineIdx < msgLines.length; lineIdx++) {
        let line = msgLines[lineIdx], labelStart = midX - Math.floor(line.length / 2), y = labelY + lineIdx;
        for (let i = 0;i < line.length; i++) {
          let lx = labelStart + i;
          lx >= 0 && lx < totalW && setC(lx, y, line[i], "text");
        }
      }
      if (leftToRight) {
        for (let x = fromX + 1;x < toX; x++)
          setC(x, arrowY, lineChar, "line");
        setC(toX, arrowY, isFilled ? useAscii ? ">" : "▶" : useAscii ? ">" : "▷", "arrow");
      } else {
        for (let x = toX + 1;x < fromX; x++)
          setC(x, arrowY, lineChar, "line");
        setC(toX, arrowY, isFilled ? useAscii ? "<" : "◀" : useAscii ? "<" : "◁", "arrow");
      }
    }
  }
  for (let b = 0;b < diagram.blocks.length; b++) {
    let block = diagram.blocks[b], topY = blockStartY.get(b), botY = blockEndY.get(b);
    if (topY === undefined || botY === undefined)
      continue;
    let minLX = totalW, maxLX = 0;
    for (let m = block.startIndex;m <= block.endIndex && !(m >= diagram.messages.length); m++) {
      let msg = diagram.messages[m], f = actorIdx.get(msg.from) ?? 0, t = actorIdx.get(msg.to) ?? 0;
      minLX = Math.min(minLX, llX[Math.min(f, t)]), maxLX = Math.max(maxLX, llX[Math.max(f, t)]);
    }
    let bLeft = Math.max(0, minLX - 4), bRight = Math.min(totalW - 1, maxLX + 4);
    setC(bLeft, topY, TL, "border");
    for (let x = bLeft + 1;x < bRight; x++)
      setC(x, topY, H, "border");
    setC(bRight, topY, TR, "border");
    let hdrLabel = block.label ? `${block.type} [${block.label}]` : block.type, hdrLines = splitLines(hdrLabel);
    for (let lineIdx = 0;lineIdx < hdrLines.length && topY + lineIdx < botY; lineIdx++) {
      let line = hdrLines[lineIdx];
      for (let i = 0;i < line.length && bLeft + 1 + i < bRight; i++)
        setC(bLeft + 1 + i, topY + lineIdx, line[i], "text");
    }
    setC(bLeft, botY, BL, "border");
    for (let x = bLeft + 1;x < bRight; x++)
      setC(x, botY, H, "border");
    setC(bRight, botY, BR, "border");
    for (let y = topY + 1;y < botY; y++)
      setC(bLeft, y, V, "border"), setC(bRight, y, V, "border");
    for (let d = 0;d < block.dividers.length; d++) {
      let dY = divYMap.get(`${b}:${d}`);
      if (dY === undefined)
        continue;
      let dashChar = isDashedH();
      setC(bLeft, dY, JL, "junction");
      for (let x = bLeft + 1;x < bRight; x++)
        setC(x, dY, dashChar, "line");
      setC(bRight, dY, JR, "junction");
      let dLabel = block.dividers[d].label;
      if (dLabel) {
        let dStr = `[${dLabel}]`;
        for (let i = 0;i < dStr.length && bLeft + 1 + i < bRight; i++)
          setC(bLeft + 1 + i, dY, dStr[i], "text");
      }
    }
  }
  for (let np of notePositions) {
    increaseSize(canvas, np.x + np.width, np.y + np.height), increaseRoleCanvasSize(rc, np.x + np.width, np.y + np.height), setC(np.x, np.y, TL, "border");
    for (let x = 1;x < np.width - 1; x++)
      setC(np.x + x, np.y, H, "border");
    setC(np.x + np.width - 1, np.y, TR, "border");
    for (let l = 0;l < np.lines.length; l++) {
      let ly = np.y + 1 + l;
      setC(np.x, ly, V, "border"), setC(np.x + np.width - 1, ly, V, "border");
      for (let i = 0;i < np.lines[l].length; i++)
        setC(np.x + 2 + i, ly, np.lines[l][i], "text");
    }
    let by = np.y + np.height - 1;
    setC(np.x, by, BL, "border");
    for (let x = 1;x < np.width - 1; x++)
      setC(np.x + x, by, H, "border");
    setC(np.x + np.width - 1, by, BR, "border");
  }
  return canvasToString(canvas, { roleCanvas: rc, colorMode, theme });
  function isDashedH() {
    return useAscii ? "-" : "╌";
  }
}
function parseClassDiagram(lines) {
  let diagram = {
    classes: [],
    relationships: [],
    namespaces: []
  }, classMap = /* @__PURE__ */ new Map, currentNamespace = null, currentClass = null, braceDepth = 0;
  for (let i = 1;i < lines.length; i++) {
    let line = lines[i];
    if (currentClass && braceDepth > 0) {
      if (line === "}") {
        braceDepth--, braceDepth === 0 && (currentClass = null);
        continue;
      }
      let annotMatch = line.match(/^<<(\w+)>>$/);
      if (annotMatch) {
        currentClass.annotation = annotMatch[1];
        continue;
      }
      let member = parseMember(line);
      member && (member.isMethod ? currentClass.methods.push(member.member) : currentClass.attributes.push(member.member));
      continue;
    }
    let nsMatch = line.match(/^namespace\s+(\S+)\s*\{$/);
    if (nsMatch) {
      currentNamespace = { name: nsMatch[1], classIds: [] };
      continue;
    }
    if (line === "}" && currentNamespace) {
      diagram.namespaces.push(currentNamespace), currentNamespace = null;
      continue;
    }
    let classBlockMatch = line.match(/^class\s+(\S+?)(?:\s*~(\w+)~)?\s*\{$/);
    if (classBlockMatch) {
      let id = classBlockMatch[1], generic = classBlockMatch[2], cls = ensureClass(classMap, id);
      generic && (cls.label = `${id}<${generic}>`), currentClass = cls, braceDepth = 1, currentNamespace && currentNamespace.classIds.push(id);
      continue;
    }
    let classOnlyMatch = line.match(/^class\s+(\S+?)(?:\s*~(\w+)~)?\s*$/);
    if (classOnlyMatch) {
      let id = classOnlyMatch[1], generic = classOnlyMatch[2], cls = ensureClass(classMap, id);
      generic && (cls.label = `${id}<${generic}>`), currentNamespace && currentNamespace.classIds.push(id);
      continue;
    }
    let inlineAnnotMatch = line.match(/^class\s+(\S+?)\s*\{\s*<<(\w+)>>\s*\}$/);
    if (inlineAnnotMatch) {
      let cls = ensureClass(classMap, inlineAnnotMatch[1]);
      cls.annotation = inlineAnnotMatch[2];
      continue;
    }
    let inlineAttrMatch = line.match(/^(\S+?)\s*:\s*(.+)$/);
    if (inlineAttrMatch) {
      let rest = inlineAttrMatch[2];
      if (!rest.match(/<\|--|--|\*--|o--|-->|\.\.>|\.\.\|>/)) {
        let cls = ensureClass(classMap, inlineAttrMatch[1]), member = parseMember(rest);
        member && (member.isMethod ? cls.methods.push(member.member) : cls.attributes.push(member.member));
        continue;
      }
    }
    let rel = parseRelationship(line);
    if (rel) {
      ensureClass(classMap, rel.from), ensureClass(classMap, rel.to), diagram.relationships.push(rel);
      continue;
    }
  }
  return diagram.classes = [...classMap.values()], diagram;
}
function ensureClass(classMap, id) {
  let cls = classMap.get(id);
  return cls || (cls = { id, label: id, attributes: [], methods: [] }, classMap.set(id, cls)), cls;
}
function parseMember(line) {
  let trimmed = line.trim().replace(/;$/, "");
  if (!trimmed)
    return null;
  let visibility = "", rest = trimmed;
  /^[+\-#~]/.test(rest) && (visibility = rest[0], rest = rest.slice(1).trim());
  let methodMatch = rest.match(/^(.+?)\(([^)]*)\)(?:\s*(.+))?$/);
  if (methodMatch) {
    let name2 = methodMatch[1].trim(), params = methodMatch[2]?.trim() || undefined, type2 = methodMatch[3]?.trim(), isStatic2 = name2.endsWith("$") || rest.includes("$"), isAbstract2 = name2.endsWith("*") || rest.includes("*");
    return {
      member: {
        visibility,
        name: name2.replace(/[$*]$/, ""),
        type: type2 || undefined,
        isStatic: isStatic2,
        isAbstract: isAbstract2,
        isMethod: true,
        params
      },
      isMethod: true
    };
  }
  let parts = rest.split(/\s+/), name, type;
  parts.length >= 2 ? (type = parts[0], name = parts.slice(1).join(" ")) : name = parts[0] ?? rest;
  let isStatic = name.endsWith("$"), isAbstract = name.endsWith("*");
  return {
    member: {
      visibility,
      name: name.replace(/[$*]$/, ""),
      type: type || undefined,
      isStatic,
      isAbstract,
      isMethod: false
    },
    isMethod: false
  };
}
function parseRelationship(line) {
  let match = line.match(/^(\S+?)\s+(?:"([^"]*?)"\s+)?(<\|--|<\|\.\.|\*--|o--|-->|--\*|--o|--\|>|\.\.>|\.\.\|>|<--|<\.\.?|--)\s+(?:"([^"]*?)"\s+)?(\S+?)(?:\s*:\s*(.+))?$/);
  if (!match)
    return null;
  let from = match[1], rawFromCardinality = match[2], fromCardinality = rawFromCardinality ? normalizeBrTags(rawFromCardinality) : undefined, arrow = match[3].trim(), rawToCardinality = match[4], toCardinality = rawToCardinality ? normalizeBrTags(rawToCardinality) : undefined, to = match[5], rawLabel = match[6]?.trim(), label = rawLabel ? normalizeBrTags(rawLabel) : undefined, parsed = parseArrow(arrow);
  return parsed ? { from, to, type: parsed.type, markerAt: parsed.markerAt, label, fromCardinality, toCardinality } : null;
}
function parseArrow(arrow) {
  switch (arrow.trim()) {
    case "<|--":
      return { type: "inheritance", markerAt: "from" };
    case "--|>":
      return { type: "inheritance", markerAt: "to" };
    case "<|..":
      return { type: "realization", markerAt: "from" };
    case "..|>":
      return { type: "realization", markerAt: "to" };
    case "*--":
      return { type: "composition", markerAt: "from" };
    case "--*":
      return { type: "composition", markerAt: "to" };
    case "o--":
      return { type: "aggregation", markerAt: "from" };
    case "--o":
      return { type: "aggregation", markerAt: "to" };
    case "-->":
      return { type: "association", markerAt: "to" };
    case "<--":
      return { type: "association", markerAt: "from" };
    case "..>":
      return { type: "dependency", markerAt: "to" };
    case "<..":
      return { type: "dependency", markerAt: "from" };
    case "--":
      return { type: "association", markerAt: "to" };
    default:
      return null;
  }
}
function classifyBoxChar(ch) {
  return /^[┌┐└┘├┤┬┴┼│─╭╮╰╯+\-|]$/.test(ch) ? "border" : "text";
}
function formatMember(m) {
  let vis = m.visibility || "", type = m.type ? `: ${m.type}` : "";
  return `${vis}${m.name}${type}`;
}
function buildClassSections(cls) {
  let header = [];
  cls.annotation && header.push(`<<${cls.annotation}>>`);
  let nameLines = splitLines(cls.label);
  header.push(...nameLines);
  let attrs = cls.attributes.map(formatMember), methods = cls.methods.map(formatMember);
  return attrs.length === 0 && methods.length === 0 ? [header] : methods.length === 0 ? [header, attrs] : [header, attrs, methods];
}
function getRelMarker(type, markerAt) {
  return { type, markerAt, dashed: type === "dependency" || type === "realization" };
}
function getMarkerShape(type, useAscii, direction) {
  switch (type) {
    case "inheritance":
    case "realization":
      return direction === "down" ? useAscii ? "^" : "△" : direction === "up" ? useAscii ? "v" : "▽" : direction === "left" ? useAscii ? ">" : "◁" : useAscii ? "<" : "▷";
    case "composition":
      return useAscii ? "*" : "◆";
    case "aggregation":
      return useAscii ? "o" : "◇";
    case "association":
    case "dependency":
      return direction === "down" ? useAscii ? "v" : "▼" : direction === "up" ? useAscii ? "^" : "▲" : direction === "left" ? useAscii ? "<" : "◀" : useAscii ? ">" : "▶";
  }
}
function renderClassAscii(text, config, colorMode, theme) {
  let lines = text.split(`
`).map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith("%%")), diagram = parseClassDiagram(lines);
  if (diagram.classes.length === 0)
    return "";
  let useAscii = config.useAscii, hGap = 4, vGap = 3, classSections = /* @__PURE__ */ new Map, classBoxW = /* @__PURE__ */ new Map, classBoxH = /* @__PURE__ */ new Map;
  for (let cls of diagram.classes) {
    let sections = buildClassSections(cls);
    classSections.set(cls.id, sections);
    let maxTextW = 0;
    for (let section of sections)
      for (let line of section)
        maxTextW = Math.max(maxTextW, line.length);
    let boxW = maxTextW + 4, totalLines = 0;
    for (let section of sections)
      totalLines += Math.max(section.length, 1);
    let boxH = totalLines + (sections.length - 1) + 2;
    classBoxW.set(cls.id, boxW), classBoxH.set(cls.id, boxH);
  }
  let classById = /* @__PURE__ */ new Map;
  for (let cls of diagram.classes)
    classById.set(cls.id, cls);
  let parents = /* @__PURE__ */ new Map, children = /* @__PURE__ */ new Map;
  for (let rel of diagram.relationships) {
    let isHierarchical = rel.type === "inheritance" || rel.type === "realization", parentId = isHierarchical && rel.markerAt === "to" ? rel.to : rel.from, childId = isHierarchical && rel.markerAt === "to" ? rel.from : rel.to;
    parents.has(childId) || parents.set(childId, /* @__PURE__ */ new Set), parents.get(childId).add(parentId), children.has(parentId) || children.set(parentId, /* @__PURE__ */ new Set), children.get(parentId).add(childId);
  }
  let level = /* @__PURE__ */ new Map, queue = diagram.classes.filter((c) => !parents.has(c.id) || parents.get(c.id).size === 0).map((c) => c.id);
  for (let id of queue)
    level.set(id, 0);
  let levelCap = diagram.classes.length - 1, qi = 0;
  for (;qi < queue.length; ) {
    let id = queue[qi++], childSet = children.get(id);
    if (childSet)
      for (let childId of childSet) {
        let newLevel = (level.get(id) ?? 0) + 1;
        newLevel > levelCap || (!level.has(childId) || level.get(childId) < newLevel) && (level.set(childId, newLevel), queue.push(childId));
      }
  }
  for (let cls of diagram.classes)
    level.has(cls.id) || level.set(cls.id, 0);
  let maxLevel = Math.max(...level.values(), 0), levelGroups = Array.from({ length: maxLevel + 1 }, () => []);
  for (let cls of diagram.classes)
    levelGroups[level.get(cls.id)].push(cls.id);
  let placed = /* @__PURE__ */ new Map, currentY = 0;
  for (let lv = 0;lv <= maxLevel; lv++) {
    let group = levelGroups[lv];
    if (group.length === 0)
      continue;
    let currentX = 0, maxH = 0;
    for (let id of group) {
      let cls = classById.get(id), w = classBoxW.get(id), h2 = classBoxH.get(id);
      placed.set(id, {
        cls,
        sections: classSections.get(id),
        x: currentX,
        y: currentY,
        width: w,
        height: h2
      }), currentX += w + hGap, maxH = Math.max(maxH, h2);
    }
    currentY += maxH + vGap;
  }
  let totalW = 0, totalH = 0;
  for (let p of placed.values())
    totalW = Math.max(totalW, p.x + p.width), totalH = Math.max(totalH, p.y + p.height);
  totalW += 4, totalH += 2;
  let canvas = mkCanvas(totalW - 1, totalH - 1), rc = mkRoleCanvas(totalW - 1, totalH - 1);
  function setC(x, y, ch, role) {
    x >= 0 && x < canvas.length && y >= 0 && y < (canvas[0]?.length ?? 0) && (canvas[x][y] = ch, setRole(rc, x, y, role));
  }
  for (let p of placed.values()) {
    let boxCanvas = drawMultiBox(p.sections, useAscii);
    for (let bx = 0;bx < boxCanvas.length; bx++)
      for (let by = 0;by < boxCanvas[0].length; by++) {
        let ch = boxCanvas[bx][by];
        if (ch !== " ") {
          let cx = p.x + bx, cy = p.y + by;
          cx < totalW && cy < totalH && setC(cx, cy, ch, classifyBoxChar(ch));
        }
      }
  }
  let boxOccupancy = [];
  for (let p of placed.values())
    boxOccupancy.push({
      x1: p.x,
      x2: p.x + p.width - 1,
      y1: p.y,
      y2: p.y + p.height - 1
    });
  function isInsideBox(x, y, excludeIds) {
    for (let [id, p] of placed.entries())
      if (!excludeIds?.has(id) && x >= p.x && x <= p.x + p.width - 1 && y >= p.y && y <= p.y + p.height - 1)
        return true;
    return false;
  }
  function findClearColumn(startX, y1, y2, excludeIds) {
    let clear = true;
    for (let y = Math.min(y1, y2);y <= Math.max(y1, y2); y++)
      if (isInsideBox(startX, y, excludeIds)) {
        clear = false;
        break;
      }
    if (clear)
      return startX;
    for (let offset = 1;offset < totalW + 10; offset++) {
      let rightX = startX + offset;
      clear = true;
      for (let y = Math.min(y1, y2);y <= Math.max(y1, y2); y++)
        if (isInsideBox(rightX, y, excludeIds)) {
          clear = false;
          break;
        }
      if (clear)
        return rightX;
      let leftX = startX - offset;
      if (leftX >= 0) {
        clear = true;
        for (let y = Math.min(y1, y2);y <= Math.max(y1, y2); y++)
          if (isInsideBox(leftX, y, excludeIds)) {
            clear = false;
            break;
          }
        if (clear)
          return leftX;
      }
    }
    return totalW + 2;
  }
  let H = useAscii ? "-" : "─", V = useAscii ? "|" : "│", dashH = useAscii ? "." : "╌", dashV = useAscii ? ":" : "┊";
  for (let rel of diagram.relationships) {
    let fromP = placed.get(rel.from), toP = placed.get(rel.to);
    if (!fromP || !toP)
      continue;
    let marker = getRelMarker(rel.type, rel.markerAt), lineH = marker.dashed ? dashH : H, lineV = marker.dashed ? dashV : V, excludeIds = /* @__PURE__ */ new Set([rel.from, rel.to]), fromCX = fromP.x + Math.floor(fromP.width / 2), fromBY = fromP.y + fromP.height - 1, toCX = toP.x + Math.floor(toP.width / 2), toTY = toP.y;
    if (fromBY < toTY) {
      let routeX = findClearColumn(fromCX, fromBY + 1, toTY - 1, excludeIds), needsDetour = routeX !== fromCX;
      if (routeX >= totalW && increaseSize(canvas, routeX + 2, totalH), needsDetour) {
        let exitY = fromBY + 1, entryY = toTY - 1, lx1 = Math.min(fromCX, routeX), rx1 = Math.max(fromCX, routeX);
        for (let x = lx1;x <= rx1; x++)
          setC(x, exitY, lineH, "line");
        !useAscii && exitY < (canvas[0]?.length ?? 0) && (fromCX < routeX ? (setC(fromCX, exitY, "└", "corner"), setC(routeX, exitY, "┐", "corner")) : (setC(fromCX, exitY, "┘", "corner"), setC(routeX, exitY, "┌", "corner")));
        for (let y = exitY + 1;y <= entryY; y++)
          setC(routeX, y, lineV, "line");
        if (routeX !== toCX) {
          let lx2 = Math.min(routeX, toCX), rx2 = Math.max(routeX, toCX);
          for (let x = lx2;x <= rx2; x++)
            setC(x, entryY, lineH, "line");
          !useAscii && entryY < (canvas[0]?.length ?? 0) && (routeX < toCX ? (setC(routeX, entryY, "└", "corner"), setC(toCX, entryY, "┐", "corner")) : (setC(routeX, entryY, "┘", "corner"), setC(toCX, entryY, "┌", "corner")));
        }
        if (marker.markerAt === "to") {
          let markerChar = getMarkerShape(marker.type, useAscii, "down");
          setC(toCX, entryY, markerChar, "arrow");
        }
        if (marker.markerAt === "from") {
          let markerChar = getMarkerShape(marker.type, useAscii, "down");
          setC(fromCX, fromBY + 1, markerChar, "arrow");
        }
      } else {
        let midY = fromBY + Math.floor((toTY - fromBY) / 2);
        for (let y = fromBY + 1;y <= midY; y++)
          setC(fromCX, y, lineV, "line");
        if (fromCX !== toCX && midY < (canvas[0]?.length ?? 0)) {
          let lx = Math.min(fromCX, toCX), rx = Math.max(fromCX, toCX);
          for (let x = lx;x <= rx; x++)
            setC(x, midY, lineH, "line");
          useAscii || (setC(fromCX, midY, fromCX < toCX ? "└" : "┘", "corner"), setC(toCX, midY, fromCX < toCX ? "┐" : "┌", "corner"));
        }
        for (let y = midY + 1;y < toTY; y++)
          setC(toCX, y, lineV, "line");
        marker.markerAt === "to" && setC(toCX, toTY - 1, getMarkerShape(marker.type, useAscii, "down"), "arrow"), marker.markerAt === "from" && setC(fromCX, fromBY + 1, getMarkerShape(marker.type, useAscii, "down"), "arrow");
      }
    } else if (toP.y + toP.height - 1 < fromP.y) {
      let fromTY = fromP.y, toBY = toP.y + toP.height - 1, midY = toBY + Math.floor((fromTY - toBY) / 2);
      for (let y = fromTY - 1;y >= midY; y--)
        setC(fromCX, y, lineV, "line");
      if (fromCX !== toCX) {
        let lx = Math.min(fromCX, toCX), rx = Math.max(fromCX, toCX);
        for (let x = lx;x <= rx; x++)
          setC(x, midY, lineH, "line");
        !useAscii && midY >= 0 && midY < totalH && (setC(fromCX, midY, fromCX < toCX ? "┌" : "┐", "corner"), setC(toCX, midY, fromCX < toCX ? "┘" : "└", "corner"));
      }
      for (let y = midY - 1;y > toBY; y--)
        setC(toCX, y, lineV, "line");
      if (marker.markerAt === "from") {
        let markerChar = getMarkerShape(marker.type, useAscii, "up"), my = fromTY - 1;
        for (let i = 0;i < markerChar.length; i++)
          setC(fromCX - Math.floor(markerChar.length / 2) + i, my, markerChar[i], "arrow");
      }
      if (marker.markerAt === "to") {
        let markerDir = marker.type === "inheritance" || marker.type === "realization" ? "down" : "up", markerChar = getMarkerShape(marker.type, useAscii, markerDir), my = toBY + 1;
        for (let i = 0;i < markerChar.length; i++)
          setC(toCX - Math.floor(markerChar.length / 2) + i, my, markerChar[i], "arrow");
      }
    } else {
      let detourY = Math.max(fromBY, toP.y + toP.height - 1) + 2;
      increaseSize(canvas, totalW, detourY + 1), increaseRoleCanvasSize(rc, totalW, detourY + 1);
      for (let y = fromBY + 1;y <= detourY; y++)
        setC(fromCX, y, lineV, "line");
      let lx = Math.min(fromCX, toCX), rx = Math.max(fromCX, toCX);
      for (let x = lx;x <= rx; x++)
        setC(x, detourY, lineH, "line");
      for (let y = detourY - 1;y >= toP.y + toP.height; y--)
        setC(toCX, y, lineV, "line");
      if (marker.markerAt === "from") {
        let markerChar = getMarkerShape(marker.type, useAscii, "down"), my = fromBY + 1;
        for (let i = 0;i < markerChar.length; i++)
          setC(fromCX - Math.floor(markerChar.length / 2) + i, my, markerChar[i], "arrow");
      }
      if (marker.markerAt === "to") {
        let markerChar = getMarkerShape(marker.type, useAscii, "up"), my = toP.y + toP.height;
        for (let i = 0;i < markerChar.length; i++)
          setC(toCX - Math.floor(markerChar.length / 2) + i, my, markerChar[i], "arrow");
      }
    }
    if (rel.label) {
      let lines2 = splitLines(rel.label), maxLabelWidth = Math.max(...lines2.map((l) => l.length)) + 2, baseMidY, idealMidX;
      if (fromBY < toTY)
        baseMidY = Math.floor((fromBY + 1 + toTY - 1) / 2), idealMidX = Math.floor((fromCX + toCX) / 2);
      else if (toP.y + toP.height - 1 < fromP.y) {
        let toBY = toP.y + toP.height - 1;
        baseMidY = Math.floor((toBY + 1 + fromP.y - 1) / 2), idealMidX = Math.floor((fromCX + toCX) / 2);
      } else
        baseMidY = Math.max(fromBY, toP.y + toP.height - 1) + 2, idealMidX = Math.floor((fromCX + toCX) / 2);
      let labelY = baseMidY, halfHeight = Math.floor(lines2.length / 2), labelInBox = false;
      for (let i = 0;i < lines2.length; i++) {
        let y = labelY - halfHeight + i, idealLabelStart = idealMidX - Math.floor(maxLabelWidth / 2), labelStart = Math.max(0, idealLabelStart);
        for (let x = labelStart;x < labelStart + maxLabelWidth; x++)
          if (isInsideBox(x, y, excludeIds)) {
            labelInBox = true;
            break;
          }
        if (labelInBox)
          break;
      }
      if (labelInBox) {
        let gapTop = fromBY + 1, gapBottom = toTY - 1;
        for (let y = gapTop;y <= gapBottom; y++) {
          let clearRow = true, idealLabelStart = idealMidX - Math.floor(maxLabelWidth / 2), labelStart = Math.max(0, idealLabelStart);
          for (let x = labelStart;x < labelStart + maxLabelWidth; x++)
            if (isInsideBox(x, y, excludeIds)) {
              clearRow = false;
              break;
            }
          if (clearRow) {
            labelY = y;
            break;
          }
        }
      }
      let startY = labelY - halfHeight;
      for (let lineIdx = 0;lineIdx < lines2.length; lineIdx++) {
        let paddedLine = ` ${lines2[lineIdx]} `, idealLabelStart = idealMidX - Math.floor(paddedLine.length / 2), labelStart = Math.max(0, idealLabelStart), y = startY + lineIdx, labelEnd = labelStart + paddedLine.length;
        labelEnd > 0 && y >= 0 && (increaseSize(canvas, Math.max(labelEnd, 1), Math.max(y + 1, 1)), increaseRoleCanvasSize(rc, Math.max(labelEnd, 1), Math.max(y + 1, 1)));
        for (let i = 0;i < paddedLine.length; i++) {
          let lx = labelStart + i;
          lx >= 0 && y >= 0 && setC(lx, y, paddedLine[i], "text");
        }
      }
    }
  }
  return canvasToString(canvas, { roleCanvas: rc, colorMode, theme });
}
function parseErDiagram(lines) {
  let diagram = {
    entities: [],
    relationships: []
  }, entityMap = /* @__PURE__ */ new Map, currentEntity = null;
  for (let i = 1;i < lines.length; i++) {
    let line = lines[i];
    if (currentEntity) {
      if (line === "}") {
        currentEntity = null;
        continue;
      }
      let attr = parseAttribute(line);
      attr && currentEntity.attributes.push(attr);
      continue;
    }
    let entityBlockMatch = line.match(/^(\S+)\s*\{$/);
    if (entityBlockMatch) {
      let id = entityBlockMatch[1];
      currentEntity = ensureEntity(entityMap, id);
      continue;
    }
    let rel = parseRelationshipLine(line);
    if (rel) {
      ensureEntity(entityMap, rel.entity1), ensureEntity(entityMap, rel.entity2), diagram.relationships.push(rel);
      continue;
    }
  }
  return diagram.entities = [...entityMap.values()], diagram;
}
function ensureEntity(entityMap, id) {
  let entity = entityMap.get(id);
  return entity || (entity = { id, label: id, attributes: [] }, entityMap.set(id, entity)), entity;
}
function parseAttribute(line) {
  let match = line.match(/^(\S+)\s+(\S+)(?:\s+(.+))?$/);
  if (!match)
    return null;
  let type = match[1], name = match[2], rest = match[3]?.trim() ?? "", keys = [], comment, commentMatch = rest.match(/"([^"]*)"/);
  commentMatch && (comment = normalizeBrTags(commentMatch[1]));
  let restWithoutComment = rest.replace(/"[^"]*"/, "").trim();
  for (let part of restWithoutComment.split(/\s+/)) {
    let upper = part.toUpperCase();
    (upper === "PK" || upper === "FK" || upper === "UK") && keys.push(upper);
  }
  return { type, name, keys, comment };
}
function parseRelationshipLine(line) {
  let match = line.match(/^(\S+)\s+([|o}{]+(?:--|\.\.)[|o}{]+)\s+(\S+)\s*:\s*(.+)$/);
  if (!match)
    return null;
  let entity1 = match[1], cardinalityStr = match[2], entity2 = match[3], rawLabel = match[4].trim().replace(/^["']|["']$/g, ""), label = normalizeBrTags(rawLabel), lineMatch = cardinalityStr.match(/^([|o}{]+)(--|\.\.?)([|o}{]+)$/);
  if (!lineMatch)
    return null;
  let leftStr = lineMatch[1], lineStyle = lineMatch[2], rightStr = lineMatch[3], cardinality1 = parseCardinality(leftStr), cardinality2 = parseCardinality(rightStr), identifying = lineStyle === "--";
  return !cardinality1 || !cardinality2 ? null : { entity1, entity2, cardinality1, cardinality2, label, identifying };
}
function parseCardinality(str) {
  let sorted = str.split("").sort().join("");
  return sorted === "||" ? "one" : sorted === "o|" ? "zero-one" : sorted === "|}" || sorted === "{|" ? "many" : sorted === "{o" || sorted === "o{" ? "zero-many" : null;
}
function classifyBoxChar2(ch) {
  return /^[┌┐└┘├┤┬┴┼│─╭╮╰╯+\-|]$/.test(ch) ? "border" : "text";
}
function formatAttribute(attr) {
  return `${attr.keys.length > 0 ? attr.keys.join(",") + " " : "   "}${attr.type} ${attr.name}`;
}
function buildEntitySections(entity) {
  let header = splitLines(entity.label), attrs = entity.attributes.map(formatAttribute);
  return attrs.length === 0 ? [header] : [header, attrs];
}
function getCrowsFootChars(card, useAscii, isRight = false) {
  if (useAscii)
    switch (card) {
      case "one":
        return "|";
      case "zero-one":
        return "o|";
      case "many":
        return isRight ? "<" : ">";
      case "zero-many":
        return isRight ? "o<" : ">o";
    }
  else
    switch (card) {
      case "one":
        return "│";
      case "zero-one":
        return "○│";
      case "many":
        return isRight ? "╟" : "╢";
      case "zero-many":
        return isRight ? "○╟" : "╢○";
    }
}
function findConnectedComponents(diagram) {
  let visited = /* @__PURE__ */ new Set, components = [], neighbors = /* @__PURE__ */ new Map;
  for (let ent of diagram.entities)
    neighbors.set(ent.id, /* @__PURE__ */ new Set);
  for (let rel of diagram.relationships)
    neighbors.get(rel.entity1)?.add(rel.entity2), neighbors.get(rel.entity2)?.add(rel.entity1);
  function dfs(startId, component) {
    let stack = [startId];
    for (;stack.length > 0; ) {
      let nodeId = stack.pop();
      if (!visited.has(nodeId)) {
        visited.add(nodeId), component.add(nodeId);
        for (let neighbor of neighbors.get(nodeId) ?? [])
          visited.has(neighbor) || stack.push(neighbor);
      }
    }
  }
  for (let ent of diagram.entities)
    if (!visited.has(ent.id)) {
      let component = /* @__PURE__ */ new Set;
      dfs(ent.id, component), component.size > 0 && components.push(component);
    }
  return components;
}
function renderErAscii(text, config, colorMode, theme) {
  let lines = text.split(`
`).map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith("%%")), diagram = parseErDiagram(lines);
  if (diagram.entities.length === 0)
    return "";
  let useAscii = config.useAscii, hGap = 6, vGap = 4, componentGap = 6, entitySections = /* @__PURE__ */ new Map, entityBoxW = /* @__PURE__ */ new Map, entityBoxH = /* @__PURE__ */ new Map, entityById = /* @__PURE__ */ new Map;
  for (let ent of diagram.entities) {
    entityById.set(ent.id, ent);
    let sections = buildEntitySections(ent);
    entitySections.set(ent.id, sections);
    let maxTextW = 0;
    for (let section of sections)
      for (let line of section)
        maxTextW = Math.max(maxTextW, line.length);
    let boxW = maxTextW + 4, totalLines = 0;
    for (let section of sections)
      totalLines += Math.max(section.length, 1);
    let boxH = totalLines + (sections.length - 1) + 2;
    entityBoxW.set(ent.id, boxW), entityBoxH.set(ent.id, boxH);
  }
  let components = findConnectedComponents(diagram), placed = /* @__PURE__ */ new Map, currentY = 0;
  for (let component of components) {
    let componentEntities = diagram.entities.filter((e) => component.has(e.id)), maxPerRow = Math.max(2, Math.ceil(Math.sqrt(componentEntities.length))), currentX = 0, maxRowH = 0, colCount = 0, componentStartY = currentY;
    for (let ent of componentEntities) {
      let w = entityBoxW.get(ent.id), h2 = entityBoxH.get(ent.id);
      colCount >= maxPerRow && (currentY += maxRowH + vGap, currentX = 0, maxRowH = 0, colCount = 0), placed.set(ent.id, {
        entity: ent,
        sections: entitySections.get(ent.id),
        x: currentX,
        y: currentY,
        width: w,
        height: h2
      }), currentX += w + hGap, maxRowH = Math.max(maxRowH, h2), colCount++;
    }
    currentY += maxRowH + componentGap;
  }
  let totalW = 0, totalH = 0;
  for (let p of placed.values())
    totalW = Math.max(totalW, p.x + p.width), totalH = Math.max(totalH, p.y + p.height);
  totalW += 4, totalH += 2;
  let canvas = mkCanvas(totalW - 1, totalH - 1), rc = mkRoleCanvas(totalW - 1, totalH - 1);
  function setC(x, y, ch, role) {
    x >= 0 && x < canvas.length && y >= 0 && y < (canvas[0]?.length ?? 0) && (canvas[x][y] = ch, setRole(rc, x, y, role));
  }
  for (let p of placed.values()) {
    let boxCanvas = drawMultiBox(p.sections, useAscii);
    for (let bx = 0;bx < boxCanvas.length; bx++)
      for (let by = 0;by < boxCanvas[0].length; by++) {
        let ch = boxCanvas[bx][by];
        if (ch !== " ") {
          let cx = p.x + bx, cy = p.y + by;
          cx < totalW && cy < totalH && setC(cx, cy, ch, classifyBoxChar2(ch));
        }
      }
  }
  let H = useAscii ? "-" : "─", V = useAscii ? "|" : "│", dashH = useAscii ? "." : "╌", dashV = useAscii ? ":" : "┊";
  for (let rel of diagram.relationships) {
    let e1 = placed.get(rel.entity1), e2 = placed.get(rel.entity2);
    if (!e1 || !e2)
      continue;
    let lineH = rel.identifying ? H : dashH, lineV = rel.identifying ? V : dashV, e1CX = e1.x + Math.floor(e1.width / 2), e1CY = e1.y + Math.floor(e1.height / 2), e2CX = e2.x + Math.floor(e2.width / 2), e2CY = e2.y + Math.floor(e2.height / 2);
    if (Math.abs(e1CY - e2CY) < Math.max(e1.height, e2.height)) {
      let [left, right] = e1CX < e2CX ? [e1, e2] : [e2, e1], [leftCard, rightCard] = e1CX < e2CX ? [rel.cardinality1, rel.cardinality2] : [rel.cardinality2, rel.cardinality1], startX = left.x + left.width, endX = right.x - 1, lineY = left.y + Math.floor(left.height / 2);
      for (let x = startX;x <= endX; x++)
        setC(x, lineY, lineH, "line");
      let leftChars = getCrowsFootChars(leftCard, useAscii, false);
      for (let i = 0;i < leftChars.length; i++)
        setC(startX + i, lineY, leftChars[i], "arrow");
      let rightChars = getCrowsFootChars(rightCard, useAscii, true);
      for (let i = 0;i < rightChars.length; i++)
        setC(endX - rightChars.length + 1 + i, lineY, rightChars[i], "arrow");
      if (rel.label) {
        let lines2 = splitLines(rel.label), gapMid = Math.floor((startX + endX) / 2);
        for (let lineIdx = 0;lineIdx < lines2.length; lineIdx++) {
          let line = lines2[lineIdx], labelStart = Math.max(startX, gapMid - Math.floor(line.length / 2)), labelY = lineY + 1 + lineIdx;
          increaseSize(canvas, Math.max(labelStart + line.length, 1), Math.max(labelY + 1, 1)), increaseRoleCanvasSize(rc, Math.max(labelStart + line.length, 1), Math.max(labelY + 1, 1));
          for (let i = 0;i < line.length; i++) {
            let lx = labelStart + i;
            lx >= startX && lx <= endX && setC(lx, labelY, line[i], "text");
          }
        }
      }
    } else {
      let [upper, lower] = e1CY < e2CY ? [e1, e2] : [e2, e1], [upperCard, lowerCard] = e1CY < e2CY ? [rel.cardinality1, rel.cardinality2] : [rel.cardinality2, rel.cardinality1], startY = upper.y + upper.height, endY = lower.y - 1, lineX = upper.x + Math.floor(upper.width / 2);
      for (let y = startY;y <= endY; y++)
        setC(lineX, y, lineV, "line");
      let lowerCX = lower.x + Math.floor(lower.width / 2);
      if (lineX !== lowerCX) {
        let midY = Math.floor((startY + endY) / 2), lx = Math.min(lineX, lowerCX), rx = Math.max(lineX, lowerCX);
        for (let x = lx;x <= rx; x++)
          setC(x, midY, lineH, "line");
        for (let y = midY + 1;y <= endY; y++)
          setC(lowerCX, y, lineV, "line");
      }
      let upperChars = getCrowsFootChars(upperCard, useAscii, false);
      for (let i = 0;i < upperChars.length; i++)
        setC(lineX - Math.floor(upperChars.length / 2) + i, startY, upperChars[i], "arrow");
      let targetX = lineX !== lowerCX ? lowerCX : lineX, lowerChars = getCrowsFootChars(lowerCard, useAscii, true);
      for (let i = 0;i < lowerChars.length; i++)
        setC(targetX - Math.floor(lowerChars.length / 2) + i, endY, lowerChars[i], "arrow");
      if (rel.label) {
        let lines2 = splitLines(rel.label), startLabelY = Math.floor((startY + endY) / 2) - Math.floor((lines2.length - 1) / 2);
        for (let lineIdx = 0;lineIdx < lines2.length; lineIdx++) {
          let line = lines2[lineIdx], labelX = lineX + 2, y = startLabelY + lineIdx;
          if (y >= 0)
            for (let i = 0;i < line.length; i++) {
              let lx = labelX + i;
              lx >= 0 && (increaseSize(canvas, lx + 1, y + 1), increaseRoleCanvasSize(rc, lx + 1, y + 1), setC(lx, y, line[i], "text"));
            }
        }
      }
    }
  }
  return canvasToString(canvas, { roleCanvas: rc, colorMode, theme });
}
function parseXYChart(lines) {
  let xAxis = {}, yAxis = {}, series = [], title, horizontal = false;
  for (let line of lines) {
    if (/^xychart(-beta)?\b/i.test(line)) {
      /\bhorizontal\b/i.test(line) && (horizontal = true);
      continue;
    }
    let titleMatch = line.match(/^title\s+"([^"]+)"/);
    if (titleMatch) {
      title = titleMatch[1];
      continue;
    }
    let xCatMatch = line.match(/^x-axis\s+(?:"([^"]*)"\s*)?\[([^\]]+)\]/);
    if (xCatMatch) {
      xCatMatch[1] && (xAxis.title = xCatMatch[1]), xAxis.categories = xCatMatch[2].split(",").map((s) => s.trim());
      continue;
    }
    let xRangeMatch = line.match(/^x-axis\s+(?:"([^"]*)"\s+)?(-?\d+(?:\.\d+)?)\s*-->\s*(-?\d+(?:\.\d+)?)/);
    if (xRangeMatch) {
      xRangeMatch[1] && (xAxis.title = xRangeMatch[1]), xAxis.range = { min: parseFloat(xRangeMatch[2]), max: parseFloat(xRangeMatch[3]) };
      continue;
    }
    let yRangeMatch = line.match(/^y-axis\s+(?:"([^"]*)"\s+)?(-?\d+(?:\.\d+)?)\s*-->\s*(-?\d+(?:\.\d+)?)/);
    if (yRangeMatch) {
      yRangeMatch[1] && (yAxis.title = yRangeMatch[1]), yAxis.range = { min: parseFloat(yRangeMatch[2]), max: parseFloat(yRangeMatch[3]) };
      continue;
    }
    let yTitleOnly = line.match(/^y-axis\s+"([^"]+)"\s*$/);
    if (yTitleOnly) {
      yAxis.title = yTitleOnly[1];
      continue;
    }
    let barMatch = line.match(/^bar\s+(?:"([^"]*)"\s*|([^\s"[]+)\s+)?\[([^\]]+)\]/);
    if (barMatch) {
      series.push({ type: "bar", name: barMatch[1] ?? barMatch[2], data: parseNumericArray(barMatch[3]) });
      continue;
    }
    let lineMatch = line.match(/^line\s+(?:"([^"]*)"\s*|([^\s"[]+)\s+)?\[([^\]]+)\]/);
    if (lineMatch) {
      series.push({ type: "line", name: lineMatch[1] ?? lineMatch[2], data: parseNumericArray(lineMatch[3]) });
      continue;
    }
  }
  if (!yAxis.range && series.length > 0) {
    let allValues = series.flatMap((s) => s.data), min = Math.min(...allValues), max = Math.max(...allValues), span = max - min || 1;
    min = min - span * 0.1, max = max + span * 0.1, min > 0 && min < span * 0.5 && (min = 0), yAxis.range = { min, max };
  }
  return yAxis.range || (yAxis.range = { min: 0, max: 100 }), { title, horizontal, xAxis, yAxis, series };
}
function parseNumericArray(str) {
  return str.split(",").map((s) => parseFloat(s.trim()));
}
var CHART_ACCENT_FALLBACK = "#3b82f6";
function hexToHsl(hex) {
  let h2 = hex.replace("#", ""), ri = parseInt(h2.substring(0, 2), 16) / 255, gi = parseInt(h2.substring(2, 4), 16) / 255, bi = parseInt(h2.substring(4, 6), 16) / 255, max = Math.max(ri, gi, bi), min = Math.min(ri, gi, bi), l = (max + min) / 2;
  if (max === min)
    return [0, 0, l * 100];
  let d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min), hue;
  return max === ri ? hue = ((gi - bi) / d + (gi < bi ? 6 : 0)) / 6 : max === gi ? hue = ((bi - ri) / d + 2) / 6 : hue = ((ri - gi) / d + 4) / 6, [hue * 360, s * 100, l * 100];
}
function hslToHex(h2, s, l) {
  let si = s / 100, li = l / 100, c = (1 - Math.abs(2 * li - 1)) * si, x = c * (1 - Math.abs(h2 / 60 % 2 - 1)), m = li - c / 2, r, g, b;
  h2 < 60 ? (r = c, g = x, b = 0) : h2 < 120 ? (r = x, g = c, b = 0) : h2 < 180 ? (r = 0, g = c, b = x) : h2 < 240 ? (r = 0, g = x, b = c) : h2 < 300 ? (r = x, g = 0, b = c) : (r = c, g = 0, b = x);
  let toHex = (v) => Math.round((v + m) * 255).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
function isValidHex(color) {
  return /^#[0-9a-fA-F]{6}$/.test(color);
}
function isDarkBackground(bgHex) {
  return hexToHsl(bgHex)[2] < 50;
}
function getSeriesColor(index, accentColor, bgColor) {
  if (index === 0)
    return accentColor;
  let safeAccent = isValidHex(accentColor) ? accentColor : CHART_ACCENT_FALLBACK, safeBg = bgColor && isValidHex(bgColor) ? bgColor : undefined, [h2, s] = hexToHsl(safeAccent), chartS = Math.max(55, Math.min(85, s)), tier = Math.ceil(index / 2), oddIndex = index % 2 === 1, dark = safeBg && isDarkBackground(safeBg) ? !oddIndex : oddIndex, l = dark ? Math.max(25, 48 - tier * 13) : Math.min(78, 55 + tier * 11), hShift = (dark ? -8 : 12) * tier, newH = ((h2 + hShift) % 360 + 360) % 360;
  return hslToHex(newH, chartS, l);
}
var PLOT_WIDTH = 60;
var PLOT_HEIGHT = 20;
var UNI = {
  hLine: "─",
  vLine: "│",
  origin: "┼",
  yTick: "┤",
  xTick: "┬",
  bar: "█",
  grid: "·",
  cornerTL: "╭",
  cornerTR: "╮",
  cornerBL: "╰",
  cornerBR: "╯"
};
var ASC = {
  hLine: "-",
  vLine: "|",
  origin: "+",
  yTick: "+",
  xTick: "+",
  bar: "#",
  grid: ".",
  cornerTL: "+",
  cornerTR: "+",
  cornerBL: "+",
  cornerBR: "+"
};
function getSeriesColors(total, theme) {
  let accent = theme.accent ?? CHART_ACCENT_FALLBACK;
  return total <= 1 ? [accent] : Array.from({ length: total }, (_, i) => getSeriesColor(i, accent, theme.bg));
}
function roleToHex(role, theme) {
  switch (role) {
    case "text":
      return theme.fg;
    case "border":
      return theme.border;
    case "line":
      return theme.line;
    case "arrow":
      return theme.arrow;
    case "corner":
      return theme.corner ?? theme.line;
    case "junction":
      return theme.junction ?? theme.border;
    default:
      return theme.fg;
  }
}
function renderXYChartAscii(text, config, colorMode, theme) {
  let lines = text.split(`
`).map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith("%%")), chart = parseXYChart(lines), ch = config.useAscii ? ASC : UNI;
  return chart.horizontal ? renderHorizontal(chart, ch, colorMode, theme) : renderVertical(chart, ch, colorMode, theme);
}
function renderVertical(chart, ch, colorMode, theme) {
  let dataCount = getDataCount(chart);
  if (dataCount === 0)
    return "";
  let yRange = chart.yAxis.range, rawTicks = niceTickValues(yRange.min, yRange.max), step = rawTicks.length > 1 ? rawTicks[1] - rawTicks[0] : Math.abs(yRange.max - yRange.min) || 1, lo = Math.floor(yRange.min / step + 0.000000001) * step, hi = Math.max(lo + step, Math.ceil(yRange.max / step - 0.000000001) * step), intervals = Math.round((hi - lo) / step), yTicks = Array.from({ length: intervals + 1 }, (_, i) => Math.round((lo + i * step) * 10000000000) / 10000000000), yLabels = yTicks.map((v) => formatTickValue(v)), yGutter = Math.max(...yLabels.map((l) => l.length)) + 1, plotW = Math.max(PLOT_WIDTH, dataCount * 6), perTick = Math.max(1, Math.round(PLOT_HEIGHT / intervals)), plotH = intervals * perTick, unit = step / perTick, level = (v) => (v - lo) / unit, base = level(Math.min(Math.max(0, lo), hi)), zero = Math.round(base) - 1, bandW = Math.floor(plotW / dataCount), catLabels = getCategoryLabels(chart, dataCount), hasTitle = !!chart.title, hasXTitle = !!chart.xAxis.title, hasLegend = chart.series.length > 1, titleRow = hasTitle ? 0 : -1, plotTop = (hasTitle ? 2 : 0) + (hasLegend ? 1 : 0), plotLeft = yGutter + 1, totalW = plotLeft + bandW * dataCount + 2, xAxisRow = plotTop + plotH, xLabelRow = xAxisRow + 1, xTitleRow = hasXTitle ? xLabelRow + 1 : -1, totalH = xLabelRow + 1 + (hasXTitle ? 1 : 0) + 0, canvas = createCanvas(totalW, totalH), roles = createRoleCanvas(totalW, totalH), hexColors = createHexCanvas(totalW, totalH), seriesColors = getSeriesColors(chart.series.length, theme), valueToRow = (v) => Math.min(plotH - 1, Math.max(-1, Math.round(level(v)) - 1)), bandCenter = (i) => plotLeft + Math.floor(bandW * (i + 0.5));
  hasTitle && titleRow >= 0 && writeText(canvas, roles, titleRow, Math.floor(totalW / 2 - chart.title.length / 2), chart.title, "text"), hasLegend && drawLegend(canvas, roles, hexColors, chart, hasTitle ? 1 : 0, totalW, ch, seriesColors);
  for (let row = 0;row < plotH; row++) {
    let displayRow = plotTop + (plotH - 1 - row);
    set(canvas, roles, displayRow, plotLeft - 1, ch.vLine, "border");
  }
  set(canvas, roles, xAxisRow, plotLeft - 1, ch.origin, "border");
  for (let tick of yTicks) {
    let row = Math.round(level(tick)) - 1;
    if (row < -1 || row >= plotH)
      continue;
    let displayRow = plotTop + (plotH - 1 - row), label = formatTickValue(tick);
    set(canvas, roles, displayRow, plotLeft - 1, row === -1 || row === zero ? ch.origin : ch.yTick, "border");
    let labelStart = yGutter - label.length;
    writeText(canvas, roles, displayRow, Math.max(0, labelStart), label, "text");
  }
  for (let c = plotLeft;c < plotLeft + bandW * dataCount; c++)
    set(canvas, roles, xAxisRow, c, ch.hLine, "border");
  for (let i = 0;i < dataCount; i++) {
    let cx = bandCenter(i);
    set(canvas, roles, xAxisRow, cx, ch.xTick, "border");
    let label = catLabels[i], labelStart = cx - Math.floor(label.length / 2);
    writeText(canvas, roles, xLabelRow, Math.max(0, labelStart), label, "text");
  }
  if (hasXTitle && xTitleRow >= 0) {
    let title = chart.xAxis.title;
    writeText(canvas, roles, xTitleRow, Math.floor(totalW / 2 - title.length / 2), title, "text");
  }
  for (let tick of yTicks) {
    let row = Math.round(level(tick)) - 1;
    if (row < 0 || row >= plotH)
      continue;
    let displayRow = plotTop + (plotH - 1 - row);
    for (let c = plotLeft;c < plotLeft + bandW * dataCount; c++)
      get(canvas, displayRow, c) === " " && set(canvas, roles, displayRow, c, row === zero ? ch.hLine : ch.grid, row === zero ? "border" : "line");
  }
  let barEntries = [];
  for (let si = 0;si < chart.series.length; si++)
    chart.series[si].type === "bar" && barEntries.push({ data: chart.series[si].data, globalIdx: si });
  if (barEntries.length > 0) {
    let barCount = barEntries.length, usable = Math.max(1, bandW - 2), singleBarW = Math.max(1, Math.min(Math.floor(usable / barCount), 8)), groupW = singleBarW * barCount + (barCount - 1);
    for (let bIdx = 0;bIdx < barEntries.length; bIdx++) {
      let entry = barEntries[bIdx], hexColor = seriesColors[entry.globalIdx];
      for (let i = 0;i < entry.data.length; i++) {
        let bx = bandCenter(i) - Math.floor(groupW / 2) + bIdx * (singleBarW + 1), exact = level(entry.data[i]), value = exact < base ? Math.ceil(exact * 2 - 0.000000001) / 2 : Math.floor(exact * 2 + 0.000000001) / 2, from = Math.max(0, Math.min(base, value)), to = Math.min(plotH, Math.max(base, value));
        for (let row = -1;row < plotH; row++) {
          let low = from <= row + 0.5 + 0.000000001 && to >= row + 1 - 0.000000001, high = from <= row + 1 + 0.000000001 && to >= row + 1.5 - 0.000000001, glyph = ch === ASC ? (value < base ? high : low) && ch.bar : low && high ? ch.bar : low ? "▄" : high && "▀";
          if (!glyph)
            continue;
          let displayRow = plotTop + (plotH - 1 - row);
          for (let c = bx;c < bx + singleBarW; c++)
            set(canvas, roles, displayRow, c, glyph, "arrow", hexColors, hexColor);
        }
      }
    }
  }
  let lineEntries = [];
  for (let si = 0;si < chart.series.length; si++)
    chart.series[si].type === "line" && lineEntries.push({ data: chart.series[si].data, globalIdx: si });
  for (let entry of lineEntries) {
    if (entry.data.length === 0)
      continue;
    let hexColor = seriesColors[entry.globalIdx];
    drawStaircaseLine(canvas, roles, entry.data, bandCenter, valueToRow, plotTop, plotH, plotLeft, bandW * dataCount, ch, hexColors, hexColor);
  }
  return canvasToString2(canvas, roles, hexColors, colorMode, theme);
}
function renderHorizontal(chart, ch, colorMode, theme) {
  let dataCount = getDataCount(chart);
  if (dataCount === 0)
    return "";
  let yRange = chart.yAxis.range, valueTicks = niceTickValues(yRange.min, yRange.max), catLabels = getCategoryLabels(chart, dataCount), catGutter = Math.max(...catLabels.map((l) => l.length)) + 1, plotW = Math.max(PLOT_WIDTH, 40), bandH = Math.max(2, Math.floor(PLOT_HEIGHT / dataCount)), plotH = bandH * dataCount, hasTitle = !!chart.title, hasYTitle = !!chart.yAxis.title, hasLegend = chart.series.length > 1, plotTop = (hasTitle ? 2 : 0) + (hasLegend ? 1 : 0), plotLeft = catGutter + 1, totalW = plotLeft + plotW + 2, totalH = plotTop + plotH + 2 + (hasYTitle ? 1 : 0), xAxisRow = plotTop + plotH, canvas = createCanvas(totalW, totalH), roles = createRoleCanvas(totalW, totalH), hexColors = createHexCanvas(totalW, totalH), seriesColors = getSeriesColors(chart.series.length, theme), valueToCol = (v) => {
    let t = (v - yRange.min) / (yRange.max - yRange.min || 1);
    return plotLeft + Math.round(t * (plotW - 1));
  }, bandMid = (i) => plotTop + Math.floor(bandH * (i + 0.5));
  hasTitle && writeText(canvas, roles, 0, Math.floor(totalW / 2 - chart.title.length / 2), chart.title, "text"), hasLegend && drawLegend(canvas, roles, hexColors, chart, hasTitle ? 1 : 0, totalW, ch, seriesColors);
  for (let r = plotTop;r < plotTop + plotH; r++)
    set(canvas, roles, r, plotLeft - 1, ch.vLine, "border");
  set(canvas, roles, xAxisRow, plotLeft - 1, ch.origin, "border");
  for (let i = 0;i < dataCount; i++) {
    let my = bandMid(i), label = catLabels[i], labelStart = catGutter - label.length;
    writeText(canvas, roles, my, Math.max(0, labelStart), label, "text");
  }
  for (let c = plotLeft;c < plotLeft + plotW; c++)
    set(canvas, roles, xAxisRow, c, ch.hLine, "border");
  for (let tick of valueTicks) {
    let cx = valueToCol(tick);
    if (cx < plotLeft || cx >= plotLeft + plotW)
      continue;
    set(canvas, roles, xAxisRow, cx, ch.xTick, "border");
    let label = formatTickValue(tick);
    writeText(canvas, roles, xAxisRow + 1, cx - Math.floor(label.length / 2), label, "text");
  }
  if (hasYTitle) {
    let title = chart.yAxis.title;
    writeText(canvas, roles, totalH - 1, Math.floor(totalW / 2 - title.length / 2), title, "text");
  }
  for (let tick of valueTicks) {
    let cx = valueToCol(tick);
    if (!(cx < plotLeft || cx >= plotLeft + plotW))
      for (let r = plotTop;r < plotTop + plotH; r++)
        get(canvas, r, cx) === " " && set(canvas, roles, r, cx, ch.grid, "line");
  }
  let barEntries = [];
  for (let si = 0;si < chart.series.length; si++)
    chart.series[si].type === "bar" && barEntries.push({ data: chart.series[si].data, globalIdx: si });
  if (barEntries.length > 0) {
    let barCount = barEntries.length, singleBarH = 1, groupH = singleBarH * barCount + (barCount - 1), baseCol = valueToCol(Math.max(0, yRange.min));
    for (let bIdx = 0;bIdx < barEntries.length; bIdx++) {
      let entry = barEntries[bIdx], hexColor = seriesColors[entry.globalIdx];
      for (let i = 0;i < entry.data.length; i++) {
        let by = bandMid(i) - Math.floor(groupH / 2) + bIdx * (singleBarH + 1), valCol = valueToCol(entry.data[i]), fromCol = Math.min(baseCol, valCol), toCol = Math.max(baseCol, valCol);
        for (let r = by;r < by + singleBarH; r++)
          for (let c = fromCol;c <= toCol; c++)
            set(canvas, roles, r, c, ch.bar, "arrow", hexColors, hexColor);
      }
    }
  }
  let lineEntries = [];
  for (let si = 0;si < chart.series.length; si++)
    chart.series[si].type === "line" && lineEntries.push({ data: chart.series[si].data, globalIdx: si });
  for (let entry of lineEntries) {
    if (entry.data.length === 0)
      continue;
    let hexColor = seriesColors[entry.globalIdx];
    drawHorizontalStaircaseLine(canvas, roles, entry.data, bandMid, valueToCol, plotTop, plotH, plotLeft, plotW, ch, hexColors, hexColor);
  }
  return canvasToString2(canvas, roles, hexColors, colorMode, theme);
}
function drawStaircaseLine(canvas, roles, data, bandCenter, valueToRow, plotTop, plotH, plotLeft, plotTotalW, ch, hexCanvas, hexColor) {
  if (data.length === 0)
    return;
  let points = data.map((v, i) => ({
    col: bandCenter(i),
    row: valueToRow(v)
  })), drawAt = (col, row, char) => {
    let displayRow = plotTop + (plotH - 1 - row);
    displayRow >= 0 && col >= plotLeft && col < plotLeft + plotTotalW && ![ch.bar, "▀", "▄"].includes(get(canvas, displayRow, col)) && set(canvas, roles, displayRow, col, char, "arrow", hexCanvas, hexColor);
  };
  if (points.length === 1) {
    drawAt(points[0].col, points[0].row, ch.hLine);
    return;
  }
  for (let i = 0;i < points.length - 1; i++) {
    let p1 = points[i], p2 = points[i + 1];
    if (p1.row === p2.row) {
      for (let c = p1.col;c <= p2.col; c++)
        drawAt(c, p1.row, ch.hLine);
      continue;
    }
    let midCol = Math.round((p1.col + p2.col) / 2), goingUp = p2.row > p1.row;
    for (let c = p1.col;c < midCol; c++)
      drawAt(c, p1.row, ch.hLine);
    goingUp ? drawAt(midCol, p1.row, ch.cornerBR) : drawAt(midCol, p1.row, ch.cornerTR);
    let minRow = Math.min(p1.row, p2.row), maxRow = Math.max(p1.row, p2.row);
    for (let row = minRow + 1;row < maxRow; row++)
      drawAt(midCol, row, ch.vLine);
    goingUp ? drawAt(midCol, p2.row, ch.cornerTL) : drawAt(midCol, p2.row, ch.cornerBL);
    for (let c = midCol + 1;c <= p2.col; c++)
      drawAt(c, p2.row, ch.hLine);
    if (i === 0) {
      let leadStart = Math.max(plotLeft, p1.col - Math.floor((p2.col - p1.col) / 4));
      for (let c = leadStart;c < p1.col; c++)
        drawAt(c, p1.row, ch.hLine);
    }
    if (i === points.length - 2) {
      let trailEnd = Math.min(plotLeft + plotTotalW - 1, p2.col + Math.floor((p2.col - p1.col) / 4));
      for (let c = p2.col + 1;c <= trailEnd; c++)
        drawAt(c, p2.row, ch.hLine);
    }
  }
}
function drawHorizontalStaircaseLine(canvas, roles, data, bandMid, valueToCol, plotTop, plotH, plotLeft, plotW, ch, hexCanvas, hexColor) {
  if (data.length === 0)
    return;
  let points = data.map((v, i) => ({
    row: bandMid(i),
    col: valueToCol(v)
  })), drawAt = (row, col, char) => {
    row >= plotTop && row < plotTop + plotH && col >= plotLeft && col < plotLeft + plotW && set(canvas, roles, row, col, char, "arrow", hexCanvas, hexColor);
  };
  if (points.length === 1) {
    drawAt(points[0].row, points[0].col, ch.vLine);
    return;
  }
  for (let i = 0;i < points.length - 1; i++) {
    let p1 = points[i], p2 = points[i + 1];
    if (p1.col === p2.col) {
      for (let r = p1.row;r <= p2.row; r++)
        drawAt(r, p1.col, ch.vLine);
      continue;
    }
    let midRow = Math.round((p1.row + p2.row) / 2), goingRight = p2.col > p1.col;
    for (let r = p1.row;r < midRow; r++)
      drawAt(r, p1.col, ch.vLine);
    goingRight ? drawAt(midRow, p1.col, ch.cornerBL) : drawAt(midRow, p1.col, ch.cornerBR);
    let minCol = Math.min(p1.col, p2.col), maxCol = Math.max(p1.col, p2.col);
    for (let c = minCol + 1;c < maxCol; c++)
      drawAt(midRow, c, ch.hLine);
    goingRight ? drawAt(midRow, p2.col, ch.cornerTR) : drawAt(midRow, p2.col, ch.cornerTL);
    for (let r = midRow + 1;r <= p2.row; r++)
      drawAt(r, p2.col, ch.vLine);
  }
}
function drawLegend(canvas, roles, hexCanvas, chart, row, totalW, ch, seriesColors) {
  let items = [], barIdx = 0, lineIdx = 0;
  for (let si = 0;si < chart.series.length; si++) {
    let s = chart.series[si];
    s.type === "bar" ? (items.push({ symbol: ch.bar, label: s.name || `Bar ${barIdx + 1}`, globalIdx: si }), barIdx++) : (items.push({ symbol: ch.hLine, label: s.name || `Line ${lineIdx + 1}`, globalIdx: si }), lineIdx++);
  }
  let totalLen = 0;
  for (let i = 0;i < items.length; i++)
    i > 0 && (totalLen += 2), totalLen += 2 + items[i].label.length;
  let col = Math.max(0, Math.floor(totalW / 2 - totalLen / 2));
  for (let i = 0;i < items.length; i++) {
    i > 0 && (col += 2);
    let item = items[i];
    set(canvas, roles, row, col, item.symbol, "arrow", hexCanvas, seriesColors[item.globalIdx]), col += 1, col += 1, writeText(canvas, roles, row, col, item.label, "text"), col += item.label.length;
  }
}
function createCanvas(width, height) {
  return Array.from({ length: width }, () => Array.from({ length: height }, () => " "));
}
function createRoleCanvas(width, height) {
  return Array.from({ length: width }, () => Array.from({ length: height }).fill(null));
}
function createHexCanvas(width, height) {
  return Array.from({ length: width }, () => Array.from({ length: height }).fill(null));
}
function set(canvas, roles, row, col, char, role, hexCanvas, hex) {
  col >= 0 && col < canvas.length && row >= 0 && row < canvas[0].length && (canvas[col][row] = char, roles[col][row] = role, hexCanvas && hex && (hexCanvas[col][row] = hex));
}
function get(canvas, row, col) {
  return col >= 0 && col < canvas.length && row >= 0 && row < canvas[0].length ? canvas[col][row] : " ";
}
function writeText(canvas, roles, row, startCol, text, role) {
  for (let i = 0;i < text.length; i++)
    set(canvas, roles, row, startCol + i, text[i], role);
}
function canvasToString2(canvas, roles, hexCanvas, colorMode, theme) {
  if (canvas.length === 0)
    return "";
  let height = canvas[0].length, width = canvas.length, lines = [];
  for (let row = 0;row < height; row++) {
    let chars = [], rowRoles = [], rowHex = [];
    for (let col = 0;col < width; col++)
      chars.push(canvas[col][row]), rowRoles.push(roles[col][row]), rowHex.push(hexCanvas[col][row]);
    let end = chars.length - 1;
    for (;end >= 0 && chars[end] === " "; )
      end--;
    end < 0 ? lines.push("") : lines.push(colorizeRow(chars.slice(0, end + 1), rowRoles.slice(0, end + 1), rowHex.slice(0, end + 1), theme, colorMode));
  }
  for (;lines.length > 0 && lines[lines.length - 1] === ""; )
    lines.pop();
  return lines.join(`
`);
}
function colorizeRow(chars, roles, hexOverrides, theme, mode) {
  if (mode === "none")
    return chars.join("");
  let result = "", currentColor = null, buffer = "";
  for (let i = 0;i < chars.length; i++) {
    let char = chars[i];
    if (char === " ") {
      buffer.length > 0 && (result += currentColor ? colorizeText(buffer, currentColor, mode) : buffer, buffer = "", currentColor = null), result += " ";
      continue;
    }
    let hexOvr = hexOverrides[i] ?? null, roleVal = roles[i] ?? null, color = hexOvr ?? (roleVal ? roleToHex(roleVal, theme) : null);
    color === currentColor ? buffer += char : (buffer.length > 0 && (result += currentColor ? colorizeText(buffer, currentColor, mode) : buffer), buffer = char, currentColor = color);
  }
  return buffer.length > 0 && (result += currentColor ? colorizeText(buffer, currentColor, mode) : buffer), result;
}
function getDataCount(chart) {
  if (chart.xAxis.categories)
    return chart.xAxis.categories.length;
  for (let s of chart.series)
    if (s.data.length > 0)
      return s.data.length;
  return 0;
}
function getCategoryLabels(chart, count) {
  if (chart.xAxis.categories)
    return chart.xAxis.categories;
  if (chart.xAxis.range) {
    let { min, max } = chart.xAxis.range, step = count > 1 ? (max - min) / (count - 1) : 0;
    return Array.from({ length: count }, (_, i) => formatTickValue(min + step * i));
  }
  return Array.from({ length: count }, (_, i) => String(i + 1));
}
function niceTickValues(min, max) {
  let range = max - min;
  if (range <= 0)
    return [min];
  let rawInterval = range / 6, magnitude = Math.pow(10, Math.floor(Math.log10(rawInterval))), residual = rawInterval / magnitude, niceInterval;
  residual <= 1.5 ? niceInterval = magnitude : residual <= 3 ? niceInterval = 2 * magnitude : residual <= 7 ? niceInterval = 5 * magnitude : niceInterval = 10 * magnitude;
  let start = Math.ceil(min / niceInterval) * niceInterval, ticks = [];
  for (let v = start;v <= max + niceInterval * 0.001; v += niceInterval)
    ticks.push(Math.round(v * 10000000000) / 10000000000);
  return ticks;
}
function formatTickValue(v) {
  return Number.isInteger(v) ? String(v) : v.toFixed(Math.abs(v) < 10 ? 1 : 0);
}
var setChartSize = (width, height) => {
  PLOT_WIDTH = width, PLOT_HEIGHT = height;
};
function detectDiagramType(text) {
  let firstLine = text.trim().split(`
`)[0]?.trim().toLowerCase() ?? "";
  return /^xychart(-beta)?\b/.test(firstLine) ? "xychart" : /^sequencediagram\s*$/.test(firstLine) ? "sequence" : /^classdiagram\s*$/.test(firstLine) ? "class" : /^erdiagram\s*$/.test(firstLine) ? "er" : "flowchart";
}
function renderMermaidASCII(text, options = {}) {
  let config = {
    useAscii: options.useAscii ?? false,
    paddingX: options.paddingX ?? 5,
    paddingY: options.paddingY ?? 5,
    boxBorderPadding: options.boxBorderPadding ?? 1,
    graphDirection: "TD"
  }, colorMode = options.colorMode === "auto" || options.colorMode === undefined ? detectColorMode() : options.colorMode, theme = { ...DEFAULT_ASCII_THEME, ...options.theme };
  switch (detectDiagramType(text)) {
    case "xychart":
      return renderXYChartAscii(text, config, colorMode, theme);
    case "sequence":
      return renderSequenceAscii(text, config, colorMode, theme);
    case "class":
      return renderClassAscii(text, config, colorMode, theme);
    case "er":
      return renderErAscii(text, config, colorMode, theme);
    default: {
      let parsed = parseMermaid(text);
      parsed.direction === "LR" || parsed.direction === "RL" ? config.graphDirection = "LR" : config.graphDirection = "TD";
      let graph = convertToAsciiGraph(parsed, config);
      return createMapping(graph), drawGraph(graph), parsed.direction === "BT" && (flipCanvasVertically(graph.canvas), flipRoleCanvasVertically(graph.roleCanvas)), canvasToString(graph.canvas, {
        roleCanvas: graph.roleCanvas,
        colorMode,
        theme
      });
    }
  }
}
var renderMermaidAscii = renderMermaidASCII;

// src/termaid.ts
import { spawnSync } from "node:child_process";
import { accessSync, constants } from "node:fs";
import { homedir as homedir3 } from "node:os";
import { delimiter, join as join4 } from "node:path";
var TIMEOUT_MS = 3000;
var MAX_CACHED = 400;
var HEADER = /^(\s*(?:flowchart|graph)[ \t]+)(TD|TB|LR)\b/m;
var command;
var arts = new Map;
var isExecutable = (path) => {
  try {
    accessSync(path, constants.X_OK);
    return true;
  } catch {
    return false;
  }
};
var findCommand = () => {
  const configured = process.env.PIMANTIS_TERMAID;
  if (configured !== undefined)
    return configured && isExecutable(configured) ? configured : null;
  const dirs = [...(process.env.PATH ?? "").split(delimiter), join4(homedir3(), ".local", "bin")];
  return dirs.filter(Boolean).map((dir) => join4(dir, "termaid")).find(isExecutable) ?? null;
};
var hasTermaid = () => (command ??= findCommand()) !== null;
var VERTICAL = /^[ │┃┆]*$/;
var RUNS_DOWN = /[│┃┆┬┳├┤┼╭╮┌┐]/;
var squashRows = (art) => {
  const kept = [];
  for (const line of art.split(`
`)) {
    const row = cells(line.trimEnd());
    const above = kept[kept.length - 1];
    const text = row.join("");
    if (above && text && VERTICAL.test(text) && row.every((ch, i) => ch === " " || RUNS_DOWN.test(above[i] ?? "")))
      continue;
    kept.push(row);
  }
  return kept.map((row) => row.join("")).join(`
`);
};
var run = (source, columns) => {
  if (!hasTermaid())
    return null;
  const result = spawnSync(command, ["--width", String(columns)], {
    input: source,
    encoding: "utf8",
    timeout: TIMEOUT_MS,
    env: { ...process.env, PYTHONUTF8: "1" }
  });
  if (result.error) {
    command = null;
    return null;
  }
  const art = result.stdout.replace(/^(?:[ \t]*\n)+/, "").trimEnd();
  return result.status === 0 && art ? squashRows(art) : null;
};
var flowchartArt = (source, columns) => {
  const key = `${columns}:${source}`;
  const known = arts.get(key);
  if (known !== undefined)
    return known;
  const turned = (direction) => source.replace(HEADER, `$1${direction}`);
  const sources = HEADER.test(source) ? [turned("LR"), turned("TD")] : [source];
  let best = null;
  for (const candidate of sources) {
    const art = run(candidate, columns);
    if (art === null || widestLine(art) > columns)
      continue;
    if (best === null || art.split(`
`).length < best.split(`
`).length)
      best = art;
  }
  if (arts.size >= MAX_CACHED)
    arts.delete(arts.keys().next().value);
  arts.set(key, best);
  return best;
};

// src/core/mermaid.tsx
var MAX_LINES = 80;
var MAX_CHARS = 8000;
var PAD2 = "﷐";
var textCache = new Map;
var chartSize = (columns, source = "") => {
  const labels = (/^\s*x-axis\b[^[\n]*\[([^\]\n]*)\]/m.exec(source)?.[1] ?? "").split(",").map((s) => s.trim().replace(/^"|"$/g, ""));
  const fit = labels.length * (Math.max(...labels.map((l) => l.length)) + 2);
  const width = Math.max(24, Math.min(60, Math.max(Math.floor(columns / 6), fit), columns - 12));
  return { width, height: Math.max(8, Math.min(20, Math.round(width * 0.3))) };
};
var padWide = (source) => /^[\x00-\x7F]*$/.test(source) ? source : graphemes(source).map((g) => g.length === 1 && width(g) === 2 ? g + PAD2 : g).join("");
var unquoteCategories = (source) => source.replace(/^(\s*x-axis\b[^[\n]*\[)([^\]\n]*)\]/m, (_, head, items) => `${head}${items.replace(/"([^"]*)"/g, (_q, s) => s.replaceAll(",", " "))}]`);
var BLOCK = /[█▀▄]/;
var labelBars = (art, source) => {
  const series = source.match(/^\s*(bar|line)\b.*$/gm) ?? [];
  const values = /^\s*bar\b[^[\n]*\[([^\]\n]*)\]/m.exec(source)?.[1]?.split(",").map((v) => v.trim());
  if (series.length !== 1 || !values || /^\s*xychart(-beta)?\s+horizontal/m.test(source))
    return art;
  const grid = ["", ...art.split(`
`)].map((l) => [...l]);
  const gutter = (r) => /^\s*(-?[\d.]+)[┤┼]/.exec(grid[r]?.join("") ?? "")?.[1];
  const axis = grid.findLastIndex((_, r) => gutter(r) !== undefined);
  const ticks = [...(grid[axis]?.join("") ?? "").matchAll(/┬|▀+/g)].map((m) => m.index + Math.floor(m[0].length / 2));
  if (ticks.length !== values.length)
    return art;
  const zero = grid.findIndex((_, r) => gutter(r) === "0");
  const top = grid.findIndex((_, r) => gutter(r) !== undefined);
  const base = zero !== -1 ? zero : gutter(top)?.startsWith("-") ? top : axis;
  ticks.forEach((x, k) => {
    const filled = grid.flatMap((row, r) => BLOCK.test(row[x] ?? "") ? [r] : []);
    const y = Number(values[k]) < 0 ? (filled.at(-1) ?? base) + 1 : (filled[0] ?? base) - 1;
    const text = [...values[k]];
    const bar = grid[filled[0] ?? -1] ?? [];
    let [left, right] = [x, x];
    while (BLOCK.test(bar[left - 1] ?? ""))
      left--;
    while (BLOCK.test(bar[right + 1] ?? ""))
      right++;
    const from = left + Math.ceil((right - left + 1 - text.length) / 2);
    const row = y < axis ? grid[y] : undefined;
    if (!row)
      return;
    while (row.length < from + text.length)
      row.push(" ");
    if (!text.every((_, i) => /[ ·]/.test(row[from + i] ?? " ")))
      return;
    text.forEach((ch, i) => row[from + i] = ch);
  });
  return grid.map((row) => row.join("").trimEnd()).join(`
`).replace(/^\n/, "");
};
var SIDEWAYS = /^(\s*(?:flowchart|graph)[ \t]+)(LR|RL)\b/;
var SUPPORTED = /^(flowchart|graph|statediagram(-v2)?|xychart(-beta)?|sequencediagram|classdiagram|erdiagram|pie|gantt|quadrantchart|mindmap|journey|kanban|gitgraph)$/i;
var kindOf = (source) => source.replace(/^(\s*%%[^\n]*\n)+/, "").trim().split(/[\s:]/)[0] ?? "";
var unsupportedKind = (source) => {
  const kind = kindOf(source);
  return kind && !SUPPORTED.test(kind) ? kind : undefined;
};
var OWN = {
  pie: pieText,
  gantt: (source, ascii, columns) => {
    const text = ganttText(source, ascii, columns);
    return text === null ? null : { text };
  },
  quadrantchart: quadrantText,
  mindmap: mindmapText,
  journey: journeyText,
  kanban: kanbanText,
  gitgraph: gitGraphText
};
var INLINE_TAG = /<\/?(?:b|i|u|s|em|strong|del|code|small|sub|sup|span|mark)\b[^<>\n]*>/gi;
var TAG_MARK = { i: "italic", em: "italic", b: "bold", strong: "bold", u: "underline", s: "strikethrough", del: "strikethrough" };
var inlineMarks = (source) => [...source.matchAll(/<(i|em|b|strong|u|s|del)\b[^<>\n]*>([^<\n]+)<\/\1\s*>/gi)].map((m) => [cells(m[2].trim()), { [TAG_MARK[m[1].toLowerCase()]]: true }]);
var fitted = new Map;
var artWidths = new Map;
var artWidth = (art) => remember(artWidths, art, () => Math.max(...art.split(`
`).map(width)));
var mermaidArt = (source, ascii, columns, pieColors, aspect = 2, octants = false) => remember(fitted, `${ascii}:${columns}:${pieColors}:${aspect}:${octants}:${source}`, () => {
  source = source.replace(INLINE_TAG, "");
  if (source.length > MAX_CHARS || source.split(`
`).length > MAX_LINES)
    return null;
  const own = OWN[kindOf(source).toLowerCase()];
  if (own)
    return own(labelEntities(source, false), ascii, columns, pieColors, aspect, octants);
  const fits = (art) => art === null || artWidth(art) <= columns - 2;
  const wide = draw(source, ascii, columns);
  const art = fits(wide) ? wide : draw(source, ascii, columns, 1) ?? wide;
  const text = fits(art) || !SIDEWAYS.test(source) ? art : draw(source.replace(SIDEWAYS, "$1TD"), ascii, columns) ?? art;
  return text === null ? null : { text, series: chartSeries(source, ascii, columns) };
});
var MERMAID_ENTITY = /#(\d{1,7}|[A-Za-z][A-Za-z\d]{1,31});/g;
var SHIELD = '[]{}()|<>"';
var SHIELDED = /[\uf100-\uf109]/g;
var STYLE_LINE = /^\s*(?:style|classDef|linkStyle)\b/;
var shielded = (ch) => [...ch].map((c) => SHIELD.includes(c) ? String.fromCharCode(61696 + SHIELD.indexOf(c)) : c).join("");
var entityChar = (m, e, shield) => {
  const ch = decodeEntities(/^\d/.test(e) ? `&#${e};` : `&${e};`);
  if (ch === `&${e};` || ch.includes(`
`))
    return m;
  return shield ? shielded(ch) : ch;
};
var labelEntities = (source, shield) => !source.includes("#") ? source : source.split(`
`).map((line) => STYLE_LINE.test(line) ? line : line.replace(MERMAID_ENTITY, (m, e) => entityChar(m, e, shield))).join(`
`);
var unshield = (text) => text.replace(SHIELDED, (c) => SHIELD[c.charCodeAt(0) - 61696]);
var prepared = (padded) => labelEntities(unquoteCategories(padded.replace(/^(\s*%%[^\n]*\n)+/, "")).replace(/(-->|-\.->|==>|---|-\.-|===)[ \t]+\|/g, "$1|"), true);
var NEUTRAL = "#808080";
var PROBE = { fg: NEUTRAL, border: NEUTRAL, line: NEUTRAL, arrow: NEUTRAL, corner: NEUTRAL, junction: NEUTRAL, accent: "#ff0000", bg: "#000000" };
var SGR = /\x1b\[([\d;]*)m/g;
var seriesOf = (colored) => {
  const hues = colored.split(`
`).map((line) => {
    const row = [];
    let hue;
    let at = 0;
    const take = (text) => graphemes(text).forEach(() => row.push(hue));
    for (const m of line.matchAll(SGR)) {
      take(line.slice(at, m.index));
      hue = m[1].startsWith("38;2;") && m[1] !== "38;2;128;128;128" ? m[1] : undefined;
      at = m.index + m[0].length;
    }
    take(line.slice(at));
    return row;
  });
  const legend = hues.find((row) => row.some(Boolean)) ?? [];
  const order = [...new Set(legend.filter((code) => code !== undefined))];
  return hues.map((row) => row.map((code) => code === undefined ? -1 : order.indexOf(code)));
};
var seriesCache = new Map;
var chartSeries = (source, ascii, columns) => {
  if (!/^\s*xychart/.test(source) || (source.match(/^\s*(bar|line)\b/gm) ?? []).length < 2)
    return;
  const padded = padWide(source);
  const size = chartSize(columns, padded);
  return remember(seriesCache, `${ascii}:${size.width}:${source}`, () => {
    try {
      setChartSize(size.width, size.height);
      return seriesOf(renderMermaidAscii(prepared(padded), { useAscii: ascii, colorMode: "truecolor", theme: PROBE, paddingX: 3, paddingY: 1 }));
    } catch {
      return null;
    }
  }) ?? undefined;
};
var draw = (source, ascii, columns, gap = 3) => {
  const isChart = /^\s*xychart/.test(source);
  const padded = padWide(source);
  const size = chartSize(columns, isChart ? padded : "");
  const key = `${ascii}:${isChart ? size.width : 0}:${gap}:${source}`;
  return remember(textCache, key, () => {
    try {
      if (isChart)
        setChartSize(size.width, size.height);
      const art = renderMermaidAscii(prepared(padded), { useAscii: ascii, colorMode: "none", paddingX: gap, paddingY: 1 }).replace(/[ \t]+$/gm, "").trimEnd().replace(/▶/g, "►").replace(/◀/g, "◄");
      return unshield((isChart ? labelBars(art, padded) : art.split(`
`).filter((l) => !/^[\s│|]*$/.test(l)).join(`
`)).replaceAll(PAD2, ""));
    } catch {
      return null;
    }
  });
};
var LINE2 = /[─-╿◇▏]/;
var ARROW = /[►◄▲▼]/;
var PART2 = /[▐▏▎▍▌▋▊▉]/;
var barStart = (row, c) => {
  const ch = row[c] ?? "";
  const solid = BLOCK.test(ch) ? ch : PART2.test(ch) && row[c + 1] === "█" ? "█" : PART2.test(ch) && row[c - 1] === "█" ? "█" : "";
  if (!solid)
    return -1;
  let start = BLOCK.test(ch) ? c : row[c + 1] === "█" ? c + 1 : c - 1;
  while (row[start - 1] === solid)
    start--;
  return start;
};
var hueOf2 = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const spread = max - Math.min(r, g, b);
  if (!max || spread / max < 0.25)
    return;
  const sector = max === r ? (g - b) / spread : max === g ? 2 + (b - r) / spread : 4 + (r - g) / spread;
  return (sector * 60 + 360) % 360;
};
var clashes = (color, kept) => {
  const hue = hueOf2(color);
  return hue !== undefined && kept.some((other) => {
    const near = hueOf2(other);
    return near !== undefined && Math.min(Math.abs(hue - near), 360 - Math.abs(hue - near)) < 25;
  });
};
var shiftHue = (hex, deg) => {
  const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  const l = (max + min) / 2;
  const s = d ? Math.max(0.35, Math.min(0.65, d / (1 - Math.abs(2 * l - 1)))) : 0.45;
  const baseH = !d ? 0 : max === r ? ((g - b) / d + (g < b ? 6 : 0)) * 60 : max === g ? ((b - r) / d + 2) * 60 : ((r - g) / d + 4) * 60;
  const h2 = (baseH + deg + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(h2 / 60 % 2 - 1));
  const m = l - c / 2;
  const [r1, g1, b1] = h2 < 60 ? [c, x, 0] : h2 < 120 ? [x, c, 0] : h2 < 180 ? [0, c, x] : h2 < 240 ? [0, x, c] : h2 < 300 ? [x, 0, c] : [c, 0, x];
  return `#${[r1, g1, b1].map((v) => Math.round((v + m) * 255).toString(16).padStart(2, "0")).join("")}`;
};
var diagramPalette = (t) => {
  const out = [...new Set([t.link, t.number, t.heading, t.emphasis, t.path, t.codeFlag, t.accent])].filter((c) => c !== undefined);
  if (out.length >= 7)
    return out;
  const seed = out.find((c) => /^#[0-9a-f]{6}$/i.test(c));
  if (!seed)
    return out;
  for (const deg of [90, 150, 210, 270, 330, 45, 120, 180, 240, 300]) {
    if (out.length >= 7)
      break;
    const cand = shiftHue(seed, deg);
    if (!out.includes(cand) && !clashes(cand, out))
      out.push(cand);
  }
  return out;
};
var paint2 = (art, t, series) => {
  const grid = art.split(`
`).map(cells);
  const cell = (r, c) => grid[r]?.[c] ?? "";
  const color = grid.map((row) => row.map(() => {
    return;
  }));
  const palette = diagramPalette(t);
  const next = (i) => palette[i % palette.length];
  const labels = new Map;
  const rects = [];
  for (let r = 0;r < grid.length; r++) {
    for (let c = 0;c < (grid[r]?.length ?? 0); c++) {
      if (!/[┌╭(]/.test(cell(r, c)))
        continue;
      let c2 = c + 1;
      while (/[─┬┴┼▲▼◇◯]/.test(cell(r, c2)))
        c2++;
      if (!/[┐╮)]/.test(cell(r, c2)) || c2 === c + 1)
        continue;
      let r2 = r + 1;
      while (/[│├┤┼►◄(]/.test(cell(r2, c)))
        r2++;
      if (!/[└╰(]/.test(cell(r2, c)) || !/[┘╯)]/.test(cell(r2, c2)))
        continue;
      rects.push({ r, c, r2, c2 });
    }
  }
  const inside = (a, b) => a !== b && b.r > a.r && b.r2 < a.r2 && b.c > a.c && b.c2 < a.c2;
  for (const box of rects.filter((a) => !rects.some((b) => inside(a, b)))) {
    const { r, c, r2, c2 } = box;
    const label = grid.slice(r + 1, r2).map((row) => row.slice(c + 1, c2).join("")).join(" ").trim();
    if (!labels.has(label))
      labels.set(label, next(labels.size));
    const hue = labels.get(label);
    for (let y = r;y <= r2; y++)
      for (let x = c;x <= c2; x++)
        if (cell(y, x).trim())
          color[y][x] = hue;
  }
  const bars = [...new Set(grid.flatMap((row) => row.flatMap((ch, c) => BLOCK.test(ch) && row[c - 1] !== ch ? [c] : [])))].sort((a, b) => a - b);
  const ends = bars.map((x) => {
    const row = grid.find((row) => BLOCK.test(row[x] ?? ""));
    let end = x;
    while (row[end + 1] === row[x])
      end++;
    return end;
  });
  const tops = bars.map((x) => {
    const r = grid.findIndex((row) => BLOCK.test(row[x] ?? ""));
    return r * 2 + (grid[r][x] === "▄" ? 1 : 0);
  });
  const single = bars.length > 1 && bars.every((x, i) => i === 0 || x - ends[i - 1] > 2);
  const barColor = (i) => single ? tops[i] === Math.min(...tops) ? t.emphasis ?? t.accent : t.quote : next(i);
  series?.forEach((row, r) => row.forEach((owner, c) => owner >= 0 && grid[r]?.[c]?.trim() && (color[r][c] = next(owner))));
  grid.forEach((row, r) => row.forEach((ch, c) => {
    if (color[r][c] !== undefined)
      return;
    const start = barStart(row, c);
    if (start >= 0)
      color[r][c] = barColor(bars.indexOf(start));
    else if (ch === "·")
      color[r][c] = t.rule;
    else if (ARROW.test(ch))
      color[r][c] = t.accent;
    else if (LINE2.test(ch))
      color[r][c] = t.diagram;
    else if (/^\d+[┤┼]/.test(row.slice(c).join("")))
      color[r][c] = t.number;
    else
      color[r][c] = t.diagramText;
  }));
  return { grid, colors: color };
};
var paintPie = (art, slices, t, backs) => {
  const palette = diagramPalette(t);
  const grid = art.split(`
`).map(cells);
  const named = { [LINE_HUE]: t.diagram, [ARROW_HUE]: t.accent, [GOOD_HUE]: t.diffAdded, [BAD_HUE]: t.diffRemoved };
  const hue = (slice) => (slice in named) ? named[slice] : slice < 0 ? t.diagramText : palette[slice % palette.length];
  return {
    grid,
    colors: grid.map((row, r) => row.map((_, c) => hue(slices[r]?.[c] ?? -1))),
    backs: backs && grid.map((row, r) => row.map((_, c) => (backs[r]?.[c] ?? -1) >= 0 ? palette[backs[r][c] % palette.length] : undefined))
  };
};
var painted = new WeakMap;
var piePainted = new WeakMap;
var painting = (theme, art, slices, series, backs) => {
  if (!slices) {
    const cache = painted.get(theme) ?? new Map;
    painted.set(theme, cache);
    return remember(cache, art, () => paint2(art, theme, series));
  }
  const cache = piePainted.get(theme) ?? new WeakMap;
  piePainted.set(theme, cache);
  const done = cache.get(slices) ?? paintPie(art, slices, theme, backs);
  cache.set(slices, done);
  return done;
};
var boxArt = ({ Box, Text }, style, art, key, marks = [], slices, series, backs, ready) => {
  const { grid, colors, backs: fills } = ready ?? painting(style.theme, art, slices, series, backs);
  const visual = style.reorder && style.shape === "visual" && hasRtl(art);
  return /* @__PURE__ */ h(Box, {
    key,
    flexDirection: "column",
    paddingLeft: mirrored(style) ? 0 : 2
  }, grid.map((row, i) => {
    const { cells: chars, from } = mirrored(style) ? led(row, holdRow(row)) : style.shape === "engine" ? holdEngine(row) : visual ? holdVisual(row) : asIs(row);
    const marked = row.map(() => {
      return;
    });
    for (const [phrase, mark] of marks)
      for (let c = 0;c + phrase.length <= row.length; c++)
        if (phrase.every((ch, k) => row[c + k] === ch))
          for (let k = 0;k < phrase.length; k++)
            marked[c + k] = mark;
    const hueAt = (p) => colors[i]?.[from[p]];
    const fillAt = (p) => fills?.[i]?.[from[p]];
    const markAt = (p) => marked[from[p]];
    const parts = [];
    let at = 0;
    while (at < chars.length) {
      const hue = hueAt(at);
      const fill = fillAt(at);
      const mark = markAt(at);
      let end = at + 1;
      while (end < chars.length && hueAt(end) === hue && fillAt(end) === fill && markAt(end) === mark)
        end++;
      parts.push(/* @__PURE__ */ h(Text, {
        key: `t${parts.length}`,
        color: hue,
        ...fill ? { backgroundColor: fill } : {},
        ...mark
      }, chars.slice(at, end).join("")));
      at = end;
    }
    return /* @__PURE__ */ h(Text, {
      key: `${key}.${i}`,
      ...heldLtr(style),
      ...artFace(style)
    }, parts.length ? parts : " ");
  }));
};
var EDGE_LABEL = /(-[-.=]+\s*)"([^"\n]+)"(\s*[-.=]+>)|\|([^|\n]+)\|/g;
var cap = (label, max) => {
  const text = oneLine(label);
  const chars = graphemes(text);
  return chars.length > max ? `${chars.slice(0, max - 1).join("").trimEnd()}…` : text;
};
var shortenEdgeLabels = (source, max) => source.replace(EDGE_LABEL, (_, open, quoted, close, piped) => quoted !== undefined ? `${open}"${cap(quoted, max)}"${close}` : `|${cap(piped, max)}|`);
var pieColorsOf = (style) => style.pieStyle === "round" ? diagramPalette(style.theme).length : 0;
var PIE_ROW_PX = 40;
var exact = (color) => /^(#|rgb\()/i.test(color.trim()) || Number(/^ansi256\((\d+)\)$/i.exec(color.trim())?.[1]) >= 16;
var rgbOf2 = (color) => {
  const hex = exact(color) ? /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(ratexColor(color))?.[1] : undefined;
  if (!hex)
    return null;
  const full = hex.length === 3 ? [...hex].map((c) => c + c).join("") : hex;
  return [0, 2, 4].map((k) => Number.parseInt(full.slice(k, k + 2), 16));
};
var base64 = (bytes) => {
  let text = "";
  for (let i = 0;i < bytes.length; i += 32768)
    text += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return btoa(text);
};
var pictures = new Map;
var cellAspect = (style) => style.svgArt ? SVG_CELL_ASPECT : style.gridFace ? 2.5 : 2.25;
var piePicture = (el, style, pie, key) => {
  const Image = "Image" in el ? el.Image : null;
  const palette = diagramPalette(style.theme);
  const colors = palette.map(rgbOf2);
  if (!Image || colors.some((c) => c === null))
    return null;
  const side = 2 * pie.radius * PIE_ROW_PX;
  const rgba = remember(pictures, `${side}:${pie.bounds}:${colors}`, () => base64(pieRgba(pie.bounds, colors, side)), 8);
  const legendGap = 4;
  const legendWidth = pie.legend.length > 0 ? 3 + Math.max(...pie.legend.map(width)) : 0;
  const chartWidth = 4 * pie.radius + (legendWidth > 0 ? legendGap + legendWidth : 0);
  const titlePad = pie.title ? Math.max(0, Math.floor((chartWidth - width(pie.title)) / 2)) : 0;
  const { Box, Text } = el;
  return /* @__PURE__ */ h(Box, {
    key,
    flexDirection: "column",
    paddingLeft: 4,
    paddingY: 1
  }, pie.title ? /* @__PURE__ */ h(Box, {
    marginBottom: 1,
    paddingLeft: titlePad
  }, /* @__PURE__ */ h(Text, {
    color: style.theme.diagramText
  }, pie.title)) : null, /* @__PURE__ */ h(Box, {
    flexDirection: "row"
  }, /* @__PURE__ */ h(Image, {
    source: { rgba, width: side, height: side },
    columns: 4 * pie.radius,
    rows: 2 * pie.radius,
    alt: "pie chart"
  }), /* @__PURE__ */ h(Box, {
    flexDirection: "column",
    paddingLeft: legendGap,
    marginTop: Math.floor((2 * pie.radius - pie.legend.length) / 2)
  }, pie.legend.map((line, i) => /* @__PURE__ */ h(Text, {
    key: `l${i}`,
    color: style.theme.diagramText
  }, /* @__PURE__ */ h(Text, {
    color: palette[i % palette.length]
  }, "██"), ` ${line}`)))));
};
var chartHues = ({ grid, colors }) => colors.map((row, r) => row.map((color, c) => color ?? (grid[r][c] === "·" ? { dim: true } : undefined)));
var chartElement = (el, style, art, block, key) => (art.pie && style.images && !block.isOpen && !mirrored(style) && !hasRtl(art.text) ? piePicture(el, style, art.pie, key) : null) ?? boxArt(el, style, art.text, key, inlineMarks(block.lines.join(`
`)), art.slices, art.series, art.backs);
var capNote = (source) => {
  const lines = source.split(`
`).length;
  return lines > MAX_LINES ? `diagram too long to render (${lines} lines, max ${MAX_LINES})` : source.length > MAX_CHARS ? `diagram too long to render (${source.length} characters, max ${MAX_CHARS})` : "diagram failed to render";
};
var flowchart = (el, style, block, columns, key, options) => {
  const source = block.lines.join(`
`).replace(INLINE_TAG, "").replaceAll("&amp;", "&");
  if (style.mermaidAscii || !/^(flowchart|graph)$/i.test(kindOf(source)) || !hasTermaid())
    return null;
  if (source.length > MAX_CHARS || source.split(`
`).length > MAX_LINES)
    return null;
  const { Box, Text } = el;
  if (block.isOpen && options.streaming !== false) {
    return options.streaming ? { element: /* @__PURE__ */ h(Box, {
      key,
      paddingLeft: 2
    }, /* @__PURE__ */ h(Text, {
      color: style.theme.diagram
    }, "◇ drawing flowchart…")) } : null;
  }
  const fit = columns - 2;
  const laidOut = options.layouts?.get(source) ?? fit;
  const art = flowchartArt(source, laidOut);
  if (art === null)
    return null;
  options.layouts?.set(source, laidOut);
  const full = painting(style.theme, art);
  const marks = inlineMarks(block.lines.join(`
`));
  const hues = () => chartHues(full);
  if (artWidth(art) <= fit)
    return { element: boxArt(el, style, art, key, marks), art, hues };
  const grid = full.grid.map((row) => row.length > fit ? [...row.slice(0, fit - 2), row[fit - 1] === "" ? " " : row[fit - 2], "…"] : row);
  const element = /* @__PURE__ */ h(Box, {
    key,
    flexDirection: "column"
  }, boxArt(el, style, art, key, marks, undefined, undefined, undefined, { grid, colors: full.colors }), /* @__PURE__ */ h(Box, {
    paddingLeft: 2
  }, /* @__PURE__ */ h(Text, {
    color: style.theme.rule
  }, "cut off · /pimantis refresh")));
  return { element, art, hues };
};
var drawnArt = (el, style, blocks, columns, options) => {
  const drawn = new Map;
  const pieColors = pieColorsOf(style);
  if (style.mermaid) {
    for (const [i, block] of blocks.entries()) {
      if (block.kind !== "code" || !/^(mermaid|chart)$/i.test(block.lang))
        continue;
      const flow = flowchart(el, style, block, columns, `b${i}`, options);
      if (flow) {
        drawn.set(i, flow);
        continue;
      }
      const source = block.lines.join(`
`);
      let narrowest = Infinity;
      for (const max of [Infinity, 24, 12]) {
        const art = mermaidArt(max === Infinity ? source : shortenEdgeLabels(source, max), style.mermaidAscii, columns, pieColors, cellAspect(style), style.octants === true);
        const wide = art === null ? Infinity : artWidth(art.text);
        narrowest = Math.min(narrowest, wide);
        if (art === null || wide > columns - 2)
          continue;
        drawn.set(i, { element: chartElement(el, style, art, block, `b${i}`), art: art.text, hues: () => chartHues(painting(style.theme, art.text, art.slices, art.series)) });
        break;
      }
      if (!drawn.has(i) && !block.isOpen) {
        const kind = unsupportedKind(source);
        drawn.set(i, { note: kind ? `${kind} diagrams draw as source for now` : narrowest === Infinity ? capNote(source) : `diagram too wide to render (${narrowest} cols, ${columns - 2} fit)` });
      }
    }
  }
  for (const [i, block] of blocks.entries()) {
    if (block.kind !== "code" || !isFigureLang(block.lang))
      continue;
    const figure = drawFigure(el, style, block, columns, `b${i}`);
    if (figure)
      drawn.set(i, figure);
  }
  return drawn;
};
var MAX_SVG_CHARS = 131072;
var SVG_COLUMNS = 200;
var pictured = (el, style, drawn) => {
  if (!("Svg" in el))
    return drawn;
  const colors = artColors(style);
  for (const [i, entry] of drawn) {
    if (!entry.element || entry.art === undefined)
      continue;
    const source = artSvg(artPicture(entry.art, colors, entry.hues?.()));
    if (source.length <= MAX_SVG_CHARS)
      drawn.set(i, { ...entry, scales: true, element: /* @__PURE__ */ h(el.Box, {
        key: `b${i}`,
        paddingLeft: 2
      }, /* @__PURE__ */ h(el.Svg, {
        source,
        alt: entry.art
      })) });
  }
  return drawn;
};
var drawDiagrams = (el, style, blocks, columns, options = {}) => style.svgArt ? pictured(el, style, drawnArt(el, style, blocks, Math.max(columns, SVG_COLUMNS), options)) : drawnArt(el, style, blocks, columns, options);

// src/renderer.ts
globalThis.h = h2;
globalThis.Fragment = "Fragment";
function renderAssistantLines(markdown, style, columns, options = {}) {
  const safeCols = Math.max(24, columns);
  const blocks = parse(markdown, {
    numbers: style.highlightNumbers,
    paths: style.highlightPaths,
    latex: style.latex
  });
  const bodyCols = safeCols - 2 - replyRoom(style);
  const diagramDrawn = drawDiagrams(EL, style, blocks, bodyCols, options);
  const drawn = style.latex ? drawMath(EL, style, blocks, diagramDrawn) : diagramDrawn;
  const elements = renderBlocks(EL, style, blocks, bodyCols, drawn);
  const tree = renderReply(EL, style, elements, options.isFirst !== false, safeCols - 2, options.corner === true);
  return renderNode(tree, safeCols);
}
function renderUserLines(text, style, columns, time) {
  const safeCols = Math.max(24, columns);
  const tree = renderUserPrompt(EL, style, text, safeCols, time);
  return renderNode(tree, safeCols);
}
function renderDiffLines(output, style, columns, id = "diff", bare = false) {
  const safeCols = Math.max(24, columns);
  const tree = renderDiffCard(EL, style, output, () => null, id, safeCols, bare);
  if (!tree)
    return null;
  return renderNode(tree, safeCols);
}
function renderToolRowLines(row, style, columns) {
  const safeCols = Math.max(24, columns);
  const tree = renderToolRow(EL, style, {
    tool: row.tool,
    input: row.input,
    isRunning: Boolean(row.isRunning),
    isErrored: Boolean(row.isErrored),
    isInterrupted: Boolean(row.isInterrupted)
  }, safeCols);
  return renderNode(tree, safeCols);
}

// src/core/help.ts
var HINT = [
  "Replies in this session are drawn by the prismantis mod, which runs inside Claude Code and is not a command or tool to call: when the user asks to show something with prismantis, write it as markdown in the reply.",
  "Markdown tables, GitHub alerts (> [!WARNING], > [!NOTE]), fenced code with a language tag, and ```mermaid blocks render as colored terminal graphics:",
  'flowcharts, sequence diagrams, xychart-beta bar or line charts (name each series for the legend: line "east" [..]), pie charts, gantt schedules, quadrantChart grids, mindmap trees, journey mood lines, kanban boards and gitGraph histories.',
  "When a reply carries a numeric series or a flow that is easier to see than read, add a small diagram or chart with short labels, not a second picture of what a figure already shows.",
  "Skip diagrams and pictures for short or simple answers.",
  "Put any command or snippet the user may run or copy in a fenced block with a language tag, never inline code: fenced blocks get a copy button, inline code does not."
].join(" ");
var setupSteps = (themes) => [
  { name: "theme", key: "theme", title: "Theme", note: "Each theme draws the same line. `random` picks a new dark one each time the mod loads.", options: themes, sample: "**Bold**, `inline code`, 250ms and ~/src/app.ts." },
  { name: "prompts", key: "promptStyle", title: "Your prompts", note: "How what you type draws in the transcript. `bubble` puts it on the right like a chat app, under `You ⬤`, and Claude's replies in a bubble of their own. `framed` draws it the same way with no fill. The other styles keep Claude's replies as they were. `off` keeps Claude Code's own look.", options: ["bubble", "framed", "wide", "bar", "chevron", "off"], sample: "" },
  { name: "replies", key: "replyStyle", title: "Claude's replies", note: "How Claude's replies draw in the transcript. `auto` draws them as `bubble` while your prompts are a `bubble`, so the transcript reads as a chat, and as `off` with any other prompt style. `bubble` puts each one under `⬤ Claude` in a rounded frame of Claude's orange on a fill a step off the background, `bleed` extends that fill across the border cells too, `solid` fills it to the edge with no frame, `framed` keeps the frame with no fill. A reply that calls tools between its sentences draws one bubble per block of text. `off` keeps a dot before the first line.", options: ["auto", "bubble", "bleed", "solid", "framed", "off"], sample: "" },
  { name: "tables", key: "tableStyle", title: "Tables", note: "How markdown tables draw.", options: ["box", "rules", "grid", "minimal"], sample: `| Item | Qty |
|:-----|----:|
| Apples | 3 |
| Pears | 5 |` },
  { name: "code", key: "codeStyle", title: "Code blocks", note: "How code blocks draw. `plain` has no frame, so a mouse selection copies only the code. `framed` adds a rounded box, whose characters land in a mouse selection; the copy button leaves them out. `filled` adds a background, or the box in a theme with no colors to fill with. `card` adds both.", options: ["plain", "framed", "filled", "card"], sample: "```ts\nconst retries = 3\n```" },
  { name: "output", key: "toolOutput", title: "Tool output", note: "How much of a tool call shows. `full` keeps Claude Code's own results under each row. `quiet` names a shell call by what it does and shows a failure's last real line instead of its whole output; it also shows reads, searches and listings as their row only and drops approval lines. `rows` is `quiet` that draws only the row of a call that worked, so `npm test` shows no output either. Edits keep their diff in every mode. Needs `toolRows` on.", options: ["full", "quiet", "rows"], sample: "" },
  { name: "diffs", key: "diffStyle", title: "Diffs", note: "How an edit or a new file draws under its row. `card` frames the lines in a rounded box, `full` drops the box and tints each changed line across the width, `marks` drops the tint and colors only the `+` and `−` marks, `bar` puts a colored `▌` before each changed line. Every look highlights the code and the words that changed. Needs `toolRows` on.", options: ["card", "full", "marks", "bar"], sample: "" },
  { name: "tools", key: "toolStyle", title: "Tool rows", note: "How tool rows sit next to Claude's sentences. Sharing sessions as screenshots? `chat` and `tree-dim` draw tool rows in dim gray, the first thing to blur when an image gets resized, so pick `tree-bold` or `classic`.", options: ["chat", "tree-dim", "tree-bold", "classic"], sample: "" },
  { name: "headings", key: "headingStyle", title: "Headings", note: "How `#` and `##` headings draw. Terminals have one font size, so headings stand out through style and color.", options: ["banner", "bold", "underline", "uppercase"], sample: `# Release notes

## Fixes

Tables keep their width.` },
  { name: "table-layout", key: "tableLayout", title: "Table layout", note: "How markdown tables fit the width. `classic` keeps today's look: columns share the width and shrink to the terminal. `auto` stretches like `classic` and stacks each row as label and value pairs when not even its longest words fit. `compact` sits every column at its longest word, so long cells wrap and the table stays narrow. `stacked` always draws label and value pairs. The desktop app lays tables to a share of the reply's width, so auto and stacked keep it there. The sample's columns cannot shrink below their longest words, so `classic` wraps the cells and `auto` and `stacked` draw cards.", options: ["classic", "auto", "compact", "stacked"], sample: `| Scroll | Checksum |
|:-------|:---------|
| ~/jade-palace/noodle-scrolls/scrolls/scroll-07-training-notes.md | 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08 |
| /srv/dojo/moves.md | 2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae |` },
  { name: "tasks", key: "taskStyle", title: "Tasks", note: "How `- [ ]` and `- [x]` items draw.", options: ["checks", "ticks", "box", "progress"], sample: `- [x] Parse the reply
- [x] Draw it
- [ ] Ship it` },
  { name: "lists", key: "listMarker", title: "List bullets", note: "How bullet list items draw. `dash` draws `-` at every level, so a list you select with the mouse pastes as a markdown list into Slack, GitHub or a doc.", options: ["dots", "dash"], sample: `- Parse the reply
  - Find the lists
- Draw it` },
  { name: "copy", key: "copyButtonStyle", title: "Copy buttons", note: "Where the copy buttons on tables, code, diagrams and replies sit. `dim` shows them as bare labels beside or above each block, dim until the pointer or the focus is on one. `inline` draws the same buttons in the accent color. `hover` puts a dim ⧉ beside each block instead and shows its buttons only while the pointer is on that ⧉, so they take no line; ctrl+x tab does not reach a hidden one, and the mobile app draws them inline. Needs `copyButtons` on.", options: ["dim", "inline", "hover"], sample: "" },
  { name: "labels", key: "bubbleLabels", title: "Bubble labels", note: "The `You ⬤` label above your prompts and the `⬤ Claude` label above Claude's replies. `large` draws the ⬤ as Claude Code does, `small` draws the dot ●, `off` drops both labels and keeps the frames. `You` needs `promptStyle: bubble` or `framed`, `Claude` a `replyStyle` other than `off`.", options: ["large", "small", "off"], sample: "" },
  { name: "clock", key: "clock", title: "Times", note: "Whether your prompts show when you sent them and the line that closes each turn when it finished. A time from another day gets its date.", options: ["off", "24h", "12h"], sample: "" },
  { name: "pies", key: "pieStyle", title: "Pie charts", note: "How mermaid `pie` charts draw. `round` draws a smooth picture in kitty and Ghostty and text elsewhere, and falls back to bars in ascii mode, with more slices than the theme has distinct colors (mono always) or in a narrow terminal.", options: ["round", "bars"], sample: '```mermaid\npie title Time per reply stage\n    "Draw" : 9\n    "Paint" : 5\n    "Parse" : 3\n```' },
  { name: "status-matrix", key: "statusMatrix", title: "Status matrix", note: "How the status cells of a table draw: the column whose cells are things like ✓, passed, failed or pending. `off` keeps tables as written. `color` draws them in theme colors, `summary` adds a count line under the table, and `group` also reorders rows by status and draws a heavy rule where the status changes.", options: ["color", "summary", "group", "off"], sample: `| Suite | Cases | Result |
|:------|------:|:-------|
| Unit | 412 | ✓ |
| Propagation | 88 | failed |
| Smoke | 24 | pending |` },
  { name: "test-report", key: "testMatrix", title: "Test report", note: "What a table of test results reports: a status column of things like ✓ or failed next to durations like 120 ms. `off` keeps tables as written. `report` draws a line under the table with the share of the run that passed, a count of every other kind of result and the time all of it took.", options: ["report", "off"], sample: `| Check | Time | Result |
|:------|-----:|:-------|
| parse | 120 ms | ✓ |
| draw | 4 s | ✓ |
| scan | 130 ms | failed |
| typeset | 2.6 s | pending |` },
  { name: "bench-table", key: "benchTable", title: "Benchmarks", note: "How a table that compares benchmarks draws: a column of changes like -10% or +3%. `off` keeps tables as written. `color` draws each change in theme colors, green for an improvement and red for a regression, and `trend` also draws a sparkline of the runs under the table.", options: ["trend", "color", "off"], sample: `| Benchmark | Before | After | Change |
|:----------|-------:|------:|:-------|
| parse | 12.4 ms | 11.1 ms | -10% |
| layout | 19.6 ms | 22.4 ms | +14% |
| paint | 2.1 ms | 0.8 ms | -62% |` },
  { name: "schema-table", key: "schemaTable", title: "Schema", note: "How a table that describes a database schema draws: a column of fields beside a column of types. `off` keeps tables as written. `types` draws each type cell in theme colors by its family: text types like varchar in the string color, numeric types like int in the number color, booleans in the emphasis color, time types like timestamp in the link color. `keys` draws the constraint cells: PK in the accent color, FK in the link color, unique and index cells in gray. `full` does both.", options: ["full", "types", "keys", "off"], sample: `| Column | Type | Key | Default |
|:-------|:-----|:----|:--------|
| id | uuid | PK | |
| email | varchar(255) | UNIQUE | |
| org_id | bigint | FK → orgs.id | |
| created_at | timestamp | | now() |` },
  { name: "compare-table", key: "compareTable", title: "Comparison", note: "How a table that compares options draws: a column of scores beside a column of ranks. `off` keeps tables as written. `rank` draws the rank cells in theme colors: 1 in the accent color, 2 and 3 in the link color. `pick` draws the score cell of the top score in the improvement green and bold, so it stands out in a theme where that green is also the number color. `full` does both.", options: ["full", "rank", "pick", "off"], sample: `| Option | Score | Rank |
|:-------|------:|-----:|
| mantis | 9.2 | 1 |
| origami | 7.8 | 2 |
| noodle | 6.1 | 3 |
| tofu | 4.4 | 4 |` },
  { name: "api-table", key: "apiTable", title: "API reference", note: "How an API reference table draws: a method column whose cells read like HTTP verbs. `off` keeps tables as written. `verbs` draws each method cell by what the verb does: reads like GET in the link color, writes like POST in the string color, DELETE in the removed color, other verbs in gray. `auth` draws the scheme cells of an auth column: Bearer, OAuth, API key and JWT in the accent color. `full` does both.", options: ["full", "verbs", "auth", "off"], sample: `| Method | Endpoint | Auth | Description |
|:-------|:---------|:-----|:------------|
| GET | /v1/scrolls | Bearer | List the scrolls |
| POST | /v1/scrolls | Bearer | Add a scroll |
| DELETE | /v1/scrolls/:id | API key | Remove a scroll |
| GET | /v1/health | none | Liveness check |` },
  { name: "kv-table", key: "kvTable", title: "Key-value", note: "How a table that lists configuration draws: a column of options beside columns of values, sources or defaults. `off` keeps tables as written. `sources` draws each source cell in theme colors by where it says the value comes from: env in the link color, config in the string color, default in gray. `overrides` draws the value cell in the accent color when the row's value differs from its default. `full` does both.", options: ["full", "sources", "overrides", "off"], sample: `| Option | Value | Source | Default |
|:-------|:------|:-------|:--------|
| retries | 5 | env | 3 |
| format | json | config | json |
| timeout | 30s | default | 30s |
| token | abc123 | env | unset |` },
  { name: "group-table", key: "groupTable", title: "Groups", note: "How a table that groups its rows draws: the first column whose cells repeat in runs, like a column of services or teams. `off` keeps tables as written. `merge` labels the group once in the accent color and blanks the repeats under it, `count` also adds the group size to the label, and `full` also draws a heavy rule where one group ends and the next begins.", options: ["full", "count", "merge", "off"], sample: `| Service | Region | Requests | p99 |
|:--------|:-------|---------:|----:|
| api | us-east | 1.2M | 84 ms |
| api | us-west | 900k | 91 ms |
| worker | us-east | 2.4M | 120 ms |
| worker | us-west | 1.8M | 132 ms |
| cron | us-east | 96k | 40 ms |` },
  { name: "desktop", key: "desktopColors", title: "Desktop app colors", note: "Whether the Claude Code desktop app (Code tab) takes the theme too: its background, text, borders and accent. `match` paints it in the theme you picked, in light mode for a light theme, and needs Claude Code 2.1.324 or later. `off` leaves the app as it is, and going back to it restores the app's own look. The terminal and VS Code keep their colors either way.", options: ["match", "off"], sample: "**Bold**, `inline code` and a [link](https://example.com)." }
];
var ESSENTIAL_STEPS = 6;
var SETUP_ESSENTIALS_DONE = `Essentials set. \`/prismantis setup more\` walks ${setupSteps([]).length - ESSENTIAL_STEPS} more styles, from diffs and headings to tables of test results, and \`/config\` has every option.`;
var THEME_PREVIEW = [
  "#### Release notes",
  "",
  "**Bold**, `inline code`, 250ms and ~/src/app.ts.",
  "",
  "| Service | Status | p95 |",
  "|:--|:--|--:|",
  "| api | healthy | 120ms |",
  "| billing | degraded | 840ms |",
  "",
  "```ts",
  "const total = items.reduce((sum, item) => sum + item.qty, 0)",
  "```"
].join(`
`);

// src/setup-modal.ts
var SETUP_EDIT = {
  filePath: "src/config.ts",
  structuredPatch: [
    {
      oldStart: 12,
      newStart: 12,
      lines: [
        " export const config = {",
        "-  retries: 3,",
        "-  timeout: 5000,",
        "+  retries: 5,",
        "+  timeout: 10_000,",
        "   verbose: false,",
        " }"
      ]
    }
  ]
};
var SETUP_REPLY = "The failing test passes now: `retries` was read before the config loaded.";
var THEME_PREVIEW2 = `> [!TIP]
> Colors follow your theme or Noctalia's live palette.

**Bold**, \`inline code\`, 250ms and ~/src/app.ts.

| Item | Qty | Status |
| :--- | ---: | :--- |
| Apples | 3 | ✓ |
| Pears | 5 | failed |`;
var CORE_KEYS = new Set([
  "theme",
  "promptStyle",
  "replyStyle",
  "bubbleLabels",
  "headingStyle",
  "tableStyle",
  "codeStyle",
  "diffStyle",
  "taskStyle",
  "listMarker",
  "clock",
  "pieStyle"
]);
function getSteps(host) {
  const all = setupSteps(ALL_THEMES);
  const label = `${host.name}'s`;
  return all.filter((s) => CORE_KEYS.has(s.key) && !host.excludeKeys?.[s.key]).map((s) => ({
    ...s,
    title: s.title.replace(/Claude's/g, label),
    note: (host.rewriteNote ?? ((_key, note) => note))(s.key, s.note.replace(/Claude Code's/g, label).replace(/Claude's/g, label).replace(/Claude/g, host.name))
  }));
}
function padRightVisible(line, target) {
  const w = visibleWidth(line);
  if (w >= target)
    return line;
  return line + " ".repeat(target - w);
}
function wrapPlain(text, maxW) {
  if (maxW <= 4)
    return [text];
  const words = text.split(/\s+/);
  const lines = [];
  let cur = "";
  for (const w of words) {
    if (!cur) {
      cur = w;
    } else if (cur.length + 1 + w.length <= maxW) {
      cur += " " + w;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur)
    lines.push(cur);
  return lines;
}
function renderPreviewLines(step, value, config, cwd, previewCols, host) {
  const previewConfig = {
    ...config,
    [step.key]: value
  };
  const built = buildStyle(previewConfig, cwd).style;
  const style = host.adjustStyle ? host.adjustStyle(built) : built;
  const cols = Math.max(28, previewCols);
  if (step.key === "theme") {
    return renderAssistantLines(THEME_PREVIEW2, style, cols);
  }
  if (step.key === "promptStyle") {
    if (value === "off") {
      return [`\x1B[2m> fix the failing test\x1B[0m`];
    }
    const previewStyle = { ...style, bubbleLabels: value === "bubble" || value === "framed" ? "large" : style.bubbleLabels };
    return renderUserLines("fix the failing test", previewStyle, cols);
  }
  if (step.key === "replyStyle") {
    return renderAssistantLines(SETUP_REPLY, style, cols);
  }
  if (step.key === "bubbleLabels") {
    const pStyle = { ...style, promptStyle: "framed", replyStyle: "framed", bubbleLabels: value };
    return [
      ...renderUserLines("fix the failing test", pStyle, cols),
      "",
      ...renderAssistantLines(SETUP_REPLY, pStyle, cols)
    ];
  }
  if (step.key === "diffStyle") {
    const row = renderToolRowLines({ tool: "Edit", input: { file_path: "src/config.ts" } }, style, cols);
    const diff = renderDiffLines(SETUP_EDIT, style, cols) ?? [];
    return [...row, ...diff];
  }
  if (step.key === "clock") {
    const time = value === "24h" ? "14:32" : value === "12h" ? "2:32 PM" : undefined;
    return renderUserLines("fix the failing test", style, cols, time);
  }
  if (step.sample) {
    return renderAssistantLines(step.sample, style, cols);
  }
  return renderAssistantLines(`Preview for **${step.key}**: \`${value}\``, style, cols);
}
async function openSetupModal(ctx, config, cwd, onApply, host, initialStepArg) {
  const steps = getSteps(host);
  const key = host.matchKey;
  if (steps.length === 0)
    return;
  let stepIdx = 0;
  if (initialStepArg) {
    const q = initialStepArg.toLowerCase();
    const found = steps.findIndex((s) => s.name.toLowerCase() === q || s.key.toLowerCase() === q || s.title.toLowerCase().includes(q));
    if (found >= 0)
      stepIdx = found;
  }
  let optionIdx = Math.max(0, steps[stepIdx].options.indexOf(String(config[steps[stepIdx].key])));
  await ctx.ui.custom((tui, _piTheme, _kb, done) => {
    const selectStep = (nextIdx) => {
      stepIdx = (nextIdx % steps.length + steps.length) % steps.length;
      const curVal = String(config[steps[stepIdx].key]);
      const idx = steps[stepIdx].options.indexOf(curVal);
      optionIdx = idx >= 0 ? idx : 0;
    };
    return {
      handleInput(data) {
        const step = steps[stepIdx];
        const count = step.options.length;
        if (key(data, "escape") || key(data, "ctrl+c") || data === "q") {
          done();
          return;
        }
        if (key(data, "up") || data === "k") {
          optionIdx = (optionIdx - 1 + count) % count;
          tui.requestRender();
          return;
        }
        if (key(data, "down") || data === "j") {
          optionIdx = (optionIdx + 1) % count;
          tui.requestRender();
          return;
        }
        if (key(data, "right") || key(data, "tab") || data === "l") {
          selectStep(stepIdx + 1);
          tui.requestRender();
          return;
        }
        if (key(data, "left") || key(data, "shift+tab") || data === "h") {
          selectStep(stepIdx - 1);
          tui.requestRender();
          return;
        }
        if (key(data, "enter") || data === " ") {
          const chosen = step.options[optionIdx];
          config[step.key] = chosen;
          saveConfig(config);
          onApply(config);
          if (stepIdx < steps.length - 1) {
            selectStep(stepIdx + 1);
            tui.requestRender();
          } else {
            done();
          }
        }
      },
      render(width) {
        const step = steps[stepIdx];
        const currentSaved = String(config[step.key]);
        const focusedVal = step.options[optionIdx] ?? step.options[0];
        const { style } = buildStyle(config, cwd);
        const accent = style.theme.accent || "cyan";
        const muted = style.theme.quote || style.theme.codeComment || "gray";
        const border = style.theme.rule || accent;
        const fg = style.theme.strong || "";
        const accentEsc = fgCode(accent);
        const accentBg = bgCode(accent);
        const mutedEsc = fgCode(muted);
        const borderEsc = fgCode(border);
        const fgEsc = fgCode(fg);
        const innerW = Math.max(46, width - 4);
        const out = [];
        const boxLine = (content) => `${borderEsc}│\x1B[0m ${padRightVisible(content, innerW)} ${borderEsc}│\x1B[0m`;
        out.push(`${borderEsc}╭${"─".repeat(innerW + 2)}╮\x1B[0m`);
        const title = `Setup ${stepIdx + 1}/${steps.length}: ${step.title}`;
        out.push(boxLine(`${accentEsc}\x1B[1m${title}\x1B[0m`));
        out.push(boxLine(`${accentEsc}${"─".repeat(Math.min(innerW, title.length))}\x1B[0m`));
        out.push(boxLine(""));
        const noteLines = wrapPlain(step.note.replace(/`/g, ""), innerW);
        for (const nl of noteLines) {
          out.push(boxLine(`${fgEsc}${nl}\x1B[0m`));
        }
        out.push(boxLine(""));
        out.push(boxLine(`${mutedEsc}↑↓ moves, Enter saves & next step, ←→/Tab switches step, Esc closes.\x1B[0m`));
        out.push(boxLine(""));
        const maxLabelLen = Math.max(...step.options.map((o) => (o === currentSaved ? `[ ${o} (now) ]` : `[ ${o} ]`).length));
        const leftW = Math.min(Math.max(18, maxLabelLen + 2), Math.floor(innerW * 0.36));
        const gapW = 3;
        const rightW = Math.max(24, innerW - leftW - gapW);
        const maxVisibleOpts = 14;
        let startOpt = 0;
        if (step.options.length > maxVisibleOpts) {
          startOpt = Math.max(0, Math.min(optionIdx - Math.floor(maxVisibleOpts / 2), step.options.length - maxVisibleOpts));
        }
        const visibleOpts = step.options.slice(startOpt, startOpt + maxVisibleOpts);
        const leftLines = visibleOpts.map((opt, idx) => {
          const absIdx = startOpt + idx;
          const label = opt === currentSaved ? `[ ${opt} (now) ]` : `[ ${opt} ]`;
          if (absIdx === optionIdx) {
            let onAccentFg = "\x1B[38;2;255;255;255m";
            if (/^#[0-9a-fA-F]{6}$/.test(accent)) {
              const n = parseInt(accent.slice(1), 16);
              const lum = (0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255;
              if (lum > 0.6)
                onAccentFg = "\x1B[38;2;23;29;30m";
            }
            return accentBg ? `${accentBg}${onAccentFg}\x1B[1m${label}\x1B[0m` : `\x1B[7;1m${label}\x1B[0m`;
          }
          return `${fgEsc}${label}\x1B[0m`;
        });
        if (step.options.length > maxVisibleOpts) {
          leftLines.push(`${mutedEsc}(${optionIdx + 1}/${step.options.length})\x1B[0m`);
        }
        const previewHeader = `${accentEsc}\x1B[1m${optionIdx + 1}. ${focusedVal}\x1B[0m`;
        const previewBody = renderPreviewLines(step, focusedVal, config, cwd, rightW, host);
        const rightLines = [previewHeader, "", ...previewBody];
        const bodyRows = Math.max(leftLines.length, rightLines.length, 6);
        for (let r = 0;r < bodyRows; r++) {
          const l = padRightVisible(leftLines[r] ?? "", leftW);
          const rr = rightLines[r] ?? "";
          out.push(boxLine(`${l}${" ".repeat(gapW)}${rr}`));
        }
        out.push(boxLine(""));
        out.push(`${borderEsc}╰${"─".repeat(innerW + 2)}╯\x1B[0m`);
        return out;
      },
      invalidate() {}
    };
  }, host.customOptions);
}

// src/extension.ts
var PI_SETUP_HOST = {
  name: "Pi",
  matchKey: (data, key) => matchesKey(data, key),
  customOptions: {
    overlay: true,
    overlayOptions: { width: "92%", maxHeight: "90%", anchor: "center" }
  }
};
var SENTINEL_PREFIX = "\x00PRISMANTIS:";
var SENTINEL_SUFFIX = "\x00";
var ORIG_RENDER_SYM = Symbol.for("pi.prismantis.origMarkdownRender");
var STYLE_VERSION_SYM = Symbol.for("pi.prismantis.styleVersion");
function getStyleVersion() {
  return Number(globalThis[STYLE_VERSION_SYM] ?? 0);
}
function bumpStyleVersion() {
  globalThis[STYLE_VERSION_SYM] = getStyleVersion() + 1;
}
var renderedCache = new Map;
var nextTokenId = 1;
function storeRendered(lines) {
  const id = String(nextTokenId++);
  renderedCache.set(id, lines);
  if (renderedCache.size > 200) {
    const firstKey = renderedCache.keys().next().value;
    if (firstKey !== undefined)
      renderedCache.delete(firstKey);
  }
  return `${SENTINEL_PREFIX}${id}${SENTINEL_SUFFIX}`;
}
function installMarkdownPatch() {
  const proto = Markdown.prototype;
  if (proto[ORIG_RENDER_SYM])
    return;
  const origRender = proto.render;
  proto[ORIG_RENDER_SYM] = origRender;
  proto.render = function patchedRender(width) {
    const sv = getStyleVersion();
    if (this.cachedLines && this.cachedText === this.text && this.cachedWidth === width && this.__prismantisStyleVersion === sv) {
      return this.cachedLines;
    }
    const paddingX = Number(this.paddingX ?? 0);
    const paddingY = Number(this.paddingY ?? 0);
    const contentWidth = Math.max(1, width - paddingX * 2);
    const opts = this.options;
    const rawText = String(this.text ?? "");
    const transformed = opts?.transform ? opts.transform(rawText, contentWidth) : rawText;
    if (typeof transformed === "string" && transformed.startsWith(SENTINEL_PREFIX) && transformed.endsWith(SENTINEL_SUFFIX)) {
      const id = transformed.slice(SENTINEL_PREFIX.length, -SENTINEL_SUFFIX.length);
      const lines = renderedCache.get(id);
      if (lines) {
        const leftMargin = " ".repeat(paddingX);
        const out = [];
        for (let i = 0;i < paddingY; i++)
          out.push(" ".repeat(width));
        for (const l of lines) {
          const withLeft = leftMargin + l;
          const pad = Math.max(0, width - visibleWidth2(withLeft));
          out.push(withLeft + " ".repeat(pad));
        }
        for (let i = 0;i < paddingY; i++)
          out.push(" ".repeat(width));
        this.cachedText = this.text;
        this.cachedWidth = width;
        this.__prismantisStyleVersion = sv;
        this.cachedLines = out.length > 0 ? out : [""];
        return this.cachedLines;
      }
    }
    this.__prismantisStyleVersion = sv;
    return origRender.call(this, width);
  };
}
function parsePiDiffToPatch(diff) {
  const hunks = [];
  let current = null;
  for (const raw of diff.split(`
`)) {
    if (/^\s*\.\.\.\s*$/.test(raw)) {
      current = null;
      continue;
    }
    const m = /^([ +-])\s*(\d+) (.*)$/.exec(raw);
    if (!m)
      continue;
    const sign = m[1];
    const num = Number(m[2]);
    const body = m[3];
    if (!current) {
      current = { oldStart: num, newStart: num, lines: [], seenOld: sign !== "+", seenNew: sign !== "-" };
      hunks.push(current);
    } else {
      if (!current.seenOld && sign !== "+") {
        current.oldStart = num;
        current.seenOld = true;
      }
      if (!current.seenNew && sign !== "-") {
        current.newStart = num;
        current.seenNew = true;
      }
    }
    current.lines.push(`${sign}${body}`);
  }
  return hunks.length > 0 ? hunks.map(({ oldStart, newStart, lines }) => ({ oldStart, newStart, lines })) : null;
}
function piThemeNameFor(prismantisTheme, noctaliaMode) {
  if (prismantisTheme === "terminal") {
    if (noctaliaMode)
      return "pimantis-terminal";
    return "system";
  }
  return `pimantis-${prismantisTheme}`;
}
function prismantisExtension(pi) {
  installMarkdownPatch();
  setCellDimensionsProvider(getCellDimensions2);
  let config = loadConfig();
  let cwd = process.cwd();
  let built = buildStyle(config, cwd);
  let currentStyle = built.style;
  const rebuildStyle = () => {
    built = buildStyle(config, cwd);
    currentStyle = built.style;
    bumpStyleVersion();
  };
  const syncPiTheme = (ctx) => {
    if (!config.enabled)
      return;
    const target = piThemeNameFor(config.theme, built.noctalia?.source === "ansi-fallback" ? undefined : built.noctalia?.mode);
    const available = ctx.ui.getAllThemes?.() ?? [];
    if (target === "system" || available.some((t) => t.name === target)) {
      ctx.ui.setTheme(target);
    }
  };
  let latestCtx;
  const watchedFiles = [
    process.env.PI_PRISMANTIS_NOCTALIA_CACHE || join5(homedir4(), ".cache", "noctalia", "prismantis-colors.json"),
    process.env.PI_PRISMANTIS_NOCTALIA_COLORS || join5(homedir4(), ".config", "noctalia", "colors.json")
  ];
  for (const file of watchedFiles) {
    if (existsSync3(file)) {
      watchFile(file, { interval: 800 }, () => {
        if (config.theme === "terminal") {
          rebuildStyle();
          if (latestCtx)
            syncPiTheme(latestCtx);
        }
      });
    }
  }
  pi.on("session_start", (_event, ctx) => {
    latestCtx = ctx;
    cwd = ctx.cwd || process.cwd();
    config = loadConfig();
    rebuildStyle();
    syncPiTheme(ctx);
  });
  pi.on("session_shutdown", () => {
    latestCtx = undefined;
    for (const file of watchedFiles) {
      try {
        unwatchFile(file);
      } catch {}
    }
  });
  pi.registerMarkdownTransformer((markdown, ctx) => {
    if (!config.enabled)
      return markdown;
    if (ctx.messageType === "assistant-thinking") {
      if (!markdown || !markdown.trim())
        return markdown;
      const cols = Math.max(24, ctx.availableWidth || 80);
      const accent = fgCode(currentStyle.theme.accent ?? currentStyle.theme.heading);
      const body = fgCode(currentStyle.theme.quote ?? currentStyle.theme.codeComment);
      const styled = `${accent}\x1B[3mThinking:\x1B[0m ${body}\x1B[3m${markdown.trim()}\x1B[0m`;
      return storeRendered(wrapTextWithAnsi(styled, cols));
    }
    if (!markdown || !markdown.trim())
      return markdown;
    try {
      const cols = Math.max(24, ctx.availableWidth || 80);
      if (ctx.messageType === "user") {
        if (config.promptStyle === "off")
          return markdown;
        const lines = renderUserLines(markdown, currentStyle, cols);
        return storeRendered(lines);
      }
      if (ctx.messageType === "assistant") {
        const lines = renderAssistantLines(markdown, currentStyle, cols);
        return storeRendered(lines);
      }
    } catch {
      return markdown;
    }
    return markdown;
  }, { messageTypes: ["user", "assistant", "assistant-thinking"] });
  function frameToolBox(title, path, bodyLines, style, width, bgAnsi = "") {
    const w = Math.max(16, width);
    const inner = Math.max(1, w - 4);
    const reset = "\x1B[0m";
    const restoreBg = bgAnsi ? `${reset}${bgAnsi}` : reset;
    const withBg = (s) => bgAnsi ? `${bgAnsi}${s.replace(/\x1b\[(?:0|49)m/g, (m) => m + bgAnsi)}${reset}` : s;
    const border = fgCode(style.theme.replyBorder ?? style.theme.rule ?? style.theme.codeComment);
    const accent = fgCode(style.theme.accent ?? style.theme.heading);
    const muted = fgCode(style.theme.quote ?? style.theme.codeComment);
    const maxPath = Math.max(0, w - 7 - visibleWidth2(title));
    const shownPath = path.length > maxPath && maxPath > 1 ? `…${path.slice(-(maxPath - 1))}` : path;
    const label = `${accent}${title}${restoreBg}${shownPath ? ` ${muted}${shownPath}${restoreBg}` : ""}`;
    const dashCount = Math.max(1, w - 5 - visibleWidth2(label));
    const out = [withBg(`${border}╭─ ${restoreBg}${label}${border} ${"─".repeat(dashCount)}╮${reset}`)];
    for (const line of bodyLines) {
      const pad = Math.max(0, inner - visibleWidth2(line));
      out.push(withBg(`${border}│${restoreBg} ${line}${restoreBg}${" ".repeat(pad)} ${border}│${reset}`));
    }
    out.push(withBg(`${border}╰${"─".repeat(Math.max(0, w - 2))}╯${reset}`));
    return out;
  }
  pi.registerToolRenderer((toolName, next) => {
    if (!config.enabled || !config.editDiff || toolName !== "edit")
      return next();
    const fallback = next();
    return {
      ...fallback,
      renderShell: "self",
      renderCall() {
        return { render: () => [], invalidate() {} };
      },
      renderResult(result, opts, theme, context) {
        const filePath = String(context.args?.path ?? "");
        const bgAnsi = theme.getBgAnsi(opts.isPartial ? "toolPendingBg" : "toolSuccessBg");
        if (opts.isPartial) {
          return {
            render(width) {
              return frameToolBox("✎ Edit", filePath, [], currentStyle, width, bgAnsi);
            },
            invalidate() {}
          };
        }
        if (context.isError) {
          return fallback?.renderResult?.(result, opts, theme, context);
        }
        const diff = result.details?.diff;
        const structuredPatch = typeof diff === "string" ? parsePiDiffToPatch(diff) : null;
        if (!structuredPatch) {
          return fallback?.renderResult?.(result, opts, theme, context);
        }
        const fallbackComp = fallback?.renderResult?.(result, opts, theme, context);
        return {
          render(width) {
            const inner = Math.max(24, width - 4);
            const diffStyle = { ...currentStyle, diffStyle: "full" };
            const lines = renderDiffLines({ filePath, structuredPatch }, diffStyle, inner, context.toolCallId, true);
            if (!lines)
              return fallbackComp?.render(width) ?? [];
            return frameToolBox("✎ Edit", filePath, lines, currentStyle, width, bgAnsi);
          },
          invalidate() {
            fallbackComp?.invalidate();
          }
        };
      }
    };
  });
  pi.registerMessageRenderer("prismantis-demo", (message, _opts, _theme) => {
    const content = typeof message.content === "string" ? message.content : DEMO_MARKDOWN;
    return {
      render(width) {
        const cols = Math.max(24, width - 2);
        const lines = renderAssistantLines(content, currentStyle, cols);
        return ["", ...lines.map((l) => " " + l), ""];
      },
      invalidate() {}
    };
  });
  const commandSpec = {
    description: "Configure Pimantis UI look, themes, Noctalia sync, and demo",
    getArgumentCompletions: pimantisCompletions,
    async handler(args, ctx) {
      const tokens = args.trim().split(/\s+/).filter(Boolean);
      const sub = (tokens[0] ?? "status").toLowerCase();
      if (sub === "on") {
        config.enabled = true;
        saveConfig(config);
        rebuildStyle();
        syncPiTheme(ctx);
        ctx.ui.notify("Prismantis enabled", "info");
        return;
      }
      if (sub === "off") {
        config.enabled = false;
        saveConfig(config);
        ctx.ui.notify("Prismantis disabled", "info");
        return;
      }
      if (sub === "reset") {
        config = { ...DEFAULT_CONFIG };
        saveConfig(config);
        rebuildStyle();
        syncPiTheme(ctx);
        ctx.ui.notify("Prismantis settings reset to defaults (theme: terminal)", "info");
        return;
      }
      if (sub === "demo") {
        pi.sendMessage({
          customType: "prismantis-demo",
          content: DEMO_MARKDOWN,
          display: true
        });
        return;
      }
      if (sub === "theme") {
        const next = tokens[1];
        if (!next) {
          ctx.ui.notify(`Themes: ${ALL_THEMES.join(", ")}`, "info");
          return;
        }
        if (!ALL_THEMES.includes(next)) {
          ctx.ui.notify(`Unknown theme "${next}". Available: ${ALL_THEMES.join(", ")}`, "error");
          return;
        }
        config.theme = next;
        saveConfig(config);
        rebuildStyle();
        syncPiTheme(ctx);
        const modeInfo = built.noctalia ? ` (${built.noctalia.source}, ${built.noctalia.mode})` : "";
        ctx.ui.notify(`Prismantis theme set to ${next}${modeInfo}`, "info");
        return;
      }
      if (sub === "set") {
        const key = tokens[1];
        const rawVal = tokens[2];
        if (!key || !(key in SETTING_CHOICES)) {
          ctx.ui.notify(`Settings: ${Object.keys(SETTING_CHOICES).join(", ")}`, "info");
          return;
        }
        const allowed = SETTING_CHOICES[key];
        if (rawVal === undefined) {
          ctx.ui.notify(`${key} = ${String(config[key])} (choices: ${allowed.join(", ")})`, "info");
          return;
        }
        const parsed = rawVal === "true" ? true : rawVal === "false" ? false : rawVal;
        if (!allowed.includes(parsed)) {
          ctx.ui.notify(`Invalid value "${rawVal}" for ${key}. Choices: ${allowed.join(", ")}`, "error");
          return;
        }
        config[key] = parsed;
        saveConfig(config);
        rebuildStyle();
        if (key === "theme")
          syncPiTheme(ctx);
        ctx.ui.notify(`Prismantis ${key} = ${String(parsed)}`, "info");
        return;
      }
      if (sub === "setup") {
        await openSetupModal(ctx, config, cwd, (next) => {
          config = next;
          rebuildStyle();
          syncPiTheme(ctx);
        }, PI_SETUP_HOST, tokens[1]);
        return;
      }
      const noc = built.noctalia ? `${built.noctalia.source} (${built.noctalia.mode})` : "preset";
      ctx.ui.notify(`Pimantis ${config.enabled ? "ON" : "OFF"} | theme: ${config.theme} [${noc}] | prompt: ${config.promptStyle} | heading: ${config.headingStyle} | table: ${config.tableStyle} | code: ${config.codeStyle}`, "info");
    }
  };
  pi.registerCommand("pimantis", commandSpec);
}
export {
  prismantisExtension as default
};

//# debugId=70070EC92B4087DD64756E2164756E21
//# sourceMappingURL=pimantis.js.map

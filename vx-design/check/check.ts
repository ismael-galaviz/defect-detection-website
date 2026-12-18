// Conformance check (contract: specs/009-design-system/contracts/conformance-check.md).
// Written to run directly under Node (type stripping): no enums, no parameter properties, explicit .ts imports.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

export type Rule =
  | "raw-color"
  | "raw-size"
  | "inline-style"
  | "lang"
  | "english-text"
  | "missing-alt"
  | "hand-button"
  | "control-size"
  | "skip-link"
  | "theme-color"
  | "expired-exception";

export interface Finding {
  file: string;
  line: number;
  rule: Rule;
  text: string;
}

export interface Findings {
  failures: Finding[];
  excepted: Finding[];
}

export interface Exception {
  view: string;
  rule: string;
  reason: string;
  reviewBy: string;
}

export interface Options {
  /** Folder name of the view, matched against the exceptions register. */
  view: string;
  today: Date;
  exceptions?: Exception[];
}

export const formatFinding = (f: Finding): string => `${f.file}:${f.line} ${f.rule} ${f.text}`;

/** Reads the exceptions register: a markdown table of view, rule, reason, review-by. */
export function parseExceptions(markdown: string): Exception[] {
  const rows: Exception[] = [];
  for (const line of markdown.split(/\r?\n/)) {
    if (!line.trim().startsWith("|")) continue;
    const cells = line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
    if (cells.length < 4 || /^-+$/.test(cells[0]) || cells[0].toLowerCase() === "view") continue;
    rows.push({ view: cells[0], rule: cells[1], reason: cells[2], reviewBy: cells[3] });
  }
  return rows;
}

// ---- Rule data ----

const SPACING_PX = new Set([4, 8, 12, 16, 24, 32, 48]);
const SPACING_REM = new Set([0.25, 0.5, 0.75, 1, 1.5, 2, 3]);
const NAMED_COLORS = new Set([
  "red", "blue", "green", "white", "black", "gray", "grey", "yellow", "orange", "purple", "pink", "brown", "cyan", "magenta",
  "navy", "teal", "lime", "maroon", "olive", "silver", "gold", "crimson", "indigo", "violet",
]);
const COLOR_PROPS = /^(color|background|background-color|border(-[a-z]+)*|outline(-[a-z]+)*|fill|stroke|box-shadow|text-shadow)$/;
const SIZE_PROPS = /^(padding|margin|gap|row-gap|column-gap|border-radius)(-[a-z-]+)?$/;
const HEX = /(?<![\w&])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/;
const COLOR_FN = /\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\(/;
const CODE_LIKE = /[;=]|=>|\b(?:const|let|return|null|undefined|string|number|boolean)\b/;
// shortcut: English text is found by a list of common UI words, not by real language detection (spec 009, FR-022 "where it can be
// detected"); extend the list when a word slips through.
const ENGLISH = new Set(
  ("save cancel delete remove loading settings search close submit apply reset refresh retry back next previous edit add create name value " +
    "status warning sign signed upload download import export camera lens exposure frame frames results calculate comparison setup setups " +
    "bandwidth width height distance please the and with from not failed success enabled disabled select choose click enter loaded saved " +
    "invalid required unknown line rate network layout").split(" "),
);

// ---- Scanning ----

function* walk(dir: string): Generator<string> {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry !== "node_modules" && entry !== "dist") yield* walk(full);
    } else {
      yield full;
    }
  }
}

const isSource = (name: string) => /\.(css|ts|tsx|js|jsx)$/.test(name) && !/\.test\.[tj]sx?$/.test(name) && !/\.d\.ts$/.test(name) && !/^(setupTests|testSupport)\./.test(name);

const stripCssComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));

// Spec 024 FR-002: a view never sets the height or padding of a control; the design system does, for every view alike.
const CONTROL_SELECTOR = /\b(button|input|select|textarea)\b|button|\.vx-button|\.vx-field__control|\[role="tab"\]/;
const CONTROL_SIZE_PROP = /^(height|min-height|max-height|block-size|min-block-size|max-block-size|padding(-[a-z]+)*)$/;

function checkControlSize(file: string, source: string, out: Finding[]): void {
  const css = stripCssComments(source);
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!CONTROL_SELECTOR.test(m[1])) continue;
    for (const d of m[2].matchAll(/([a-z-]+)\s*:\s*([^;]+)/g)) {
      if (CONTROL_SIZE_PROP.test(d[1])) {
        const before = css.slice(0, (m.index ?? 0) + m[1].length);
        out.push({ file, line: before.split("\n").length + (m[1].match(/^\s*\n/)?.[0].split("\n").length ?? 1) - 1, rule: "control-size", text: `${m[1].trim()} { ${d[1]}: ${d[2].trim()}; }` });
      }
    }
  }
}

function checkCss(file: string, source: string, out: Finding[]): void {
  const lines = stripCssComments(source).split("\n");
  lines.forEach((line, i) => {
    for (const m of line.matchAll(/([a-z-]+)\s*:\s*([^;{}]+)/g)) {
      const [, prop, value] = m;
      const text = `${prop}: ${value.trim()};`;
      const add = (rule: Rule) => out.push({ file, line: i + 1, rule, text });
      if (COLOR_PROPS.test(prop)) {
        if (HEX.test(value) || COLOR_FN.test(value) || value.split(/[\s,()]+/).some((w) => NAMED_COLORS.has(w.toLowerCase()))) add("raw-color");
      }
      if (prop === "font-size") {
        if (/(^|\s)-?[\d.]+(px|rem|em|pt)\b/.test(value) && !value.includes("var(")) add("raw-size");
      } else if (SIZE_PROPS.test(prop) && !value.includes("var(")) {
        for (const token of value.trim().split(/\s+/)) {
          const n = token.match(/^(-?[\d.]+)(px|rem)$/);
          if (n && Math.abs(Number(n[1])) > 0 && (n[2] === "px" ? SPACING_PX : SPACING_REM).has(Math.abs(Number(n[1])))) {
            add("raw-size");
            break;
          }
        }
      }
    }
  });
}

const lineOf = (source: string, index: number) => source.slice(0, index).split("\n").length;

function englishWords(text: string): string[] {
  const plain = text.replace(/\([^)]*\)/g, " ");
  return (plain.toLowerCase().match(/[a-záéíóúñ]+/g) ?? []).filter((w) => ENGLISH.has(w));
}

function checkMarkup(file: string, source: string, out: Finding[], options: Options): void {
  const add = (index: number, rule: Rule, text: string) => out.push({ file, line: lineOf(source, index), rule, text });

  for (const m of source.matchAll(new RegExp(HEX.source, "g"))) add(m.index ?? 0, "raw-color", m[0]);
  for (const m of source.matchAll(/\b(?:fill|stroke|color|background)=(?:"([^"]+)"|\{"([^"]+)"\})/g)) {
    const v = (m[1] ?? m[2]).toLowerCase();
    if (NAMED_COLORS.has(v) || COLOR_FN.test(v)) add(m.index ?? 0, "raw-color", m[0]);
  }
  for (const m of source.matchAll(/\bstyle=(?:\{\{|")/g)) add(m.index ?? 0, "inline-style", "style=");
  for (const m of source.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) add(m.index ?? 0, "missing-alt", "<img> without alt");
  if (options.view !== "design-system") {
    for (const m of source.matchAll(/<button\b([^>]*)>/g)) {
      if (!/\brole="tab"/.test(m[1])) add(m.index ?? 0, "hand-button", "<button> written by hand: use Button or IconButton");
    }
  }
  for (const m of source.matchAll(/<button\b([^>]*)>\s*<svg\b/g)) {
    if (!/aria-label(ledby)?=/.test(m[1])) add(m.index ?? 0, "missing-alt", "icon button without an accessible name");
  }
  // Visible JSX text only in .tsx and .jsx; text between `>` and `<` that looks like code (TypeScript generics) is not text.
  if (file.endsWith(".tsx") || file.endsWith(".jsx")) {
    for (const m of source.matchAll(/>([^<>{}\n][^<>{}]*)</g)) {
      if (CODE_LIKE.test(m[1])) continue;
      if (englishWords(m[1]).length > 0) add(m.index ?? 0, "english-text", m[1].trim());
    }
  }
  for (const m of source.matchAll(/\b(?:aria-label|aria-description|title|placeholder|alt)=(?:"([^"]*)"|\{"([^"]*)"\})/g)) {
    if (englishWords(m[1] ?? m[2]).length > 0) add(m.index ?? 0, "english-text", m[0]);
  }
}

function checkStringsFile(file: string, source: string, out: Finding[]): void {
  for (const m of source.matchAll(/"([^"\\\n]+)"/g)) {
    // `id: "layout"` names something for the code; it is not text a person reads.
    if (/\bid:\s*$/.test(source.slice(0, m.index ?? 0))) continue;
    if (englishWords(m[1]).length > 0) out.push({ file, line: lineOf(source, m.index ?? 0), rule: "english-text", text: m[0] });
  }
}

function checkIndexHtml(file: string, source: string, out: Finding[]): void {
  const lang = source.match(/<html\b[^>]*\blang="([^"]*)"/i)?.[1];
  if (lang !== "es") out.push({ file, line: 1, rule: "lang", text: lang === undefined ? "<html> has no lang" : `lang="${lang}"` });
  for (const m of source.matchAll(/\bstyle=/g)) out.push({ file, line: lineOf(source, m.index ?? 0), rule: "inline-style", text: "style=" });
  // Spec 024 FR-007: the browser bar takes the page colour in both themes.
  const themed = (scheme: string) => new RegExp(`<meta\\b[^>]*name="theme-color"[^>]*prefers-color-scheme:\\s*${scheme}`, "i").test(source);
  if (!themed("light") || !themed("dark")) out.push({ file, line: 1, rule: "theme-color", text: 'two <meta name="theme-color"> tags, light and dark, are required' });
}

/** Scans a view's `src/` and `index.html` and sorts findings into failures and excepted ones. */
export function checkView(root: string, options: Options): Findings {
  const found: Finding[] = [];
  const rel = (p: string) => relative(root, p).split(sep).join("/");

  const index = join(root, "index.html");
  if (existsSync(index)) checkIndexHtml("index.html", readFileSync(index, "utf8"), found);

  const src = join(root, "src");
  if (existsSync(src)) {
    for (const path of walk(src)) {
      const name = path.split(sep).pop() ?? "";
      if (!isSource(name)) continue;
      const file = rel(path);
      const source = readFileSync(path, "utf8");
      if (name.endsWith(".css")) {
        checkCss(file, source, found);
        if (options.view !== "design-system") checkControlSize(file, source, found);
        }
      else if (/^strings\.tsx?$/.test(name)) checkStringsFile(file, source, found);
      else checkMarkup(file, source, found, options);
    }
  }

  if (options.view !== "design-system" && existsSync(src) && ![...walk(src)].some((p) => isSource(p.split(sep).pop() ?? "") && /\bSkipLink\b/.test(readFileSync(p, "utf8")))) {
    found.push({ file: "src", line: 0, rule: "skip-link", text: "no SkipLink: a keyboard user cannot jump past the header" });
  }

  const mine = (options.exceptions ?? []).filter((e) => e.view === options.view);
  const result: Findings = { failures: [], excepted: [] };
  for (const f of found) (mine.some((e) => e.rule === f.rule) ? result.excepted : result.failures).push(f);
  for (const e of mine) {
    if (new Date(e.reviewBy) < options.today) {
      result.failures.push({ file: "docs/design/exceptions.md", line: 0, rule: "expired-exception", text: `${e.view} ${e.rule} review by ${e.reviewBy}` });
    }
  }
  return result;
}

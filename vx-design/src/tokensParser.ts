export type Theme = "light" | "dark";

export interface Tokens {
  /** Colour values by name (without `--vx-color-`) per theme. */
  color: Record<Theme, Record<string, string>>;
  /** Every other value by name (without `--vx-`). */
  plain: Record<string, string>;
}

const COLOR = /--vx-color-([a-z-]+):\s*light-dark\(\s*(#[0-9a-fA-F]{6})\s*,\s*(#[0-9a-fA-F]{6})\s*\)\s*;/g;
const ALIAS = /--vx-color-([a-z-]+):\s*var\(--vx-color-([a-z-]+)\)\s*;/g;
const DECLARATION = /--vx-(?!color-)([a-z0-9-]+):\s*([^;]+);/g;

/** Reads the design values from tokens.css. Colours with an alpha channel are not contrast-checked and are skipped. */
export function parseTokens(css: string): Tokens {
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const color: Tokens["color"] = { light: {}, dark: {} };
  for (const m of stripped.matchAll(COLOR)) {
    color.light[m[1]] = m[2];
    color.dark[m[1]] = m[3];
  }
  for (const m of stripped.matchAll(ALIAS)) {
    // A colour that is another colour (the accent fill is the accent) has that colour in both themes.
    color.light[m[1]] = color.light[m[2]];
    color.dark[m[1]] = color.dark[m[2]];
  }
  const plain: Record<string, string> = {};
  for (const m of stripped.matchAll(DECLARATION)) plain[m[1]] = m[2].trim();
  return { color, plain };
}

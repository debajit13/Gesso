import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const MIN_RATIO = 4.5;

export function parseHex(hex) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) throw new Error(`Not a 6-digit hex color: ${hex}`);
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function relativeLuminance(hex) {
  const [r, g, b] = parseHex(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a, b) {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export function passes(ratio, min = MIN_RATIO) {
  return ratio >= min;
}

// Returns the --gs-* hex colors declared inside the block that starts at `selector`.
export function parseThemeColors(css, selector) {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`Selector not found: ${selector}`);
  const end = css.indexOf("}", start);
  const body = css.slice(start, end);
  const colors = {};
  for (const m of body.matchAll(/--gs-([a-z0-9-]+):\s*(#[0-9a-f]{6})\s*;/gi)) {
    colors[m[1]] = m[2];
  }
  return colors;
}

// Pairs each `on-X` color with `X`; names with no matching `X` are returned as unpaired.
export function buildPairs(colors) {
  const pairs = [];
  const unpaired = [];
  for (const name of Object.keys(colors)) {
    if (!name.startsWith("on-")) continue;
    const base = name.slice(3);
    if (colors[base]) pairs.push({ pair: `${name} on ${base}`, fg: colors[name], bg: colors[base] });
    else unpaired.push(name);
  }
  return { pairs, unpaired };
}

export function evaluate(css, min = MIN_RATIO) {
  const rows = [];
  const unpaired = [];
  for (const [theme, selector] of [["light", ":root"], ["dark", ".dark"]]) {
    const built = buildPairs(parseThemeColors(css, selector));
    unpaired.push(...built.unpaired.map((n) => `${theme}: ${n}`));
    for (const p of built.pairs) {
      const ratio = contrastRatio(p.fg, p.bg);
      rows.push({ theme, pair: p.pair, ratio, ok: passes(ratio, min) });
    }
  }
  return { rows, unpaired };
}

export function formatTable(rows) {
  const w = Math.max(...rows.map((r) => r.pair.length), 4);
  const line = (t, p, r, s) => `${t.padEnd(5)}  ${p.padEnd(w)}  ${r.padStart(6)}  ${s}`;
  return [
    line("theme", "pair", "ratio", "result"),
    ...rows.map((r) => line(r.theme, r.pair, r.ratio.toFixed(2), r.ok ? "pass" : "fail")),
  ].join("\n");
}

function main() {
  const path = fileURLToPath(new URL("../design/tokens.css", import.meta.url));
  const { rows, unpaired } = evaluate(readFileSync(path, "utf8"));
  console.log(formatTable(rows));
  for (const u of unpaired) console.log(`skipped (no matching base color): ${u}`);
  const failed = rows.filter((r) => !r.ok);
  if (failed.length) {
    console.error(`\n${failed.length} pair(s) below ${MIN_RATIO}:1`);
    process.exit(1);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();

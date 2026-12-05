/* Контраст WCAG для пар токенов темы. Значения читаются из css/styles.css :root. */
import { readFileSync } from "node:fs";

const css = readFileSync("css/styles.css", "utf8");
const start = css.indexOf(":root");
const root = css.slice(start, css.indexOf("}", start));
const vars = {};
for (const m of root.matchAll(/--([\w-]+):\s*([^;]+);/g)) vars[m[1]] = m[2].trim();

const hex = (h) => {
  const s = h.replace("#", "").trim();
  const n = s.length === 3 ? s.split("").map((c) => c + c).join("") : s;
  return [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16));
};
const lin = (c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
const L = (h) => { const [r, g, b] = hex(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

/* [текст, фон, минимум] — 4.5 для основного текста, 3 для подписей и крупных чисел */
const pairs = [
  ["ink", "bg", 4.5], ["ink", "surface", 4.5], ["ink", "surface-2", 4.5],
  ["ink-2", "bg", 4.5], ["ink-2", "surface", 4.5], ["ink-2", "surface-2", 4.5],
  ["ink-3", "bg", 3], ["ink-3", "surface", 3], ["ink-3", "surface-2", 3],
  ["accent", "bg", 3], ["accent", "surface", 3],
  ["accent-ink", "accent", 4.5], ["accent-ink", "pink-800", 4.5],
  ["pink-700", "surface", 3], ["pink-500", "surface", 3],
  ["ok", "surface", 3], ["bad", "surface", 3], ["warn", "surface", 3],
];

let bad = 0;
for (const [fg, bgk, min] of pairs) {
  const a = vars[fg], b = vars[bgk];
  if (!a || !b || a[0] !== "#" || b[0] !== "#") { console.log(`skip --${fg} on --${bgk} (не hex)`); continue; }
  const r = ratio(a, b);
  const pass = r >= min;
  if (!pass) bad++;
  console.log(`${pass ? "ok  " : "FAIL"} --${fg} (${a}) on --${bgk} (${b}): ${r.toFixed(2)} / ${min}`);
}
console.log(bad ? `\n${bad} пар не проходят` : "\nвсе пары проходят");
process.exit(bad ? 1 : 0);

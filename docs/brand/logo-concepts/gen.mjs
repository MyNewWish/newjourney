// Generates MyNewWish logo concepts as self-contained SVGs (wordmark converted to paths).
import fs from 'node:fs';
import path from 'node:path';
import opentype from 'opentype.js';

const OUT = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });

const font = opentype.parse(fs.readFileSync(
  'node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff').buffer
);

const C = {
  accent: '#2f5bd3', accentDark: '#8aa8ff', ink: '#1c1d21', inkDark: '#e9eaee',
  gold: '#f2c14e', goldInk: '#6b5310', white: '#ffffff', bgDark: '#111317',
};

// 4-point sparkle with concave sides
const sparkle = (cx, cy, r, k = 0.18) => {
  const i = r * k; // inner "waist" offset
  return `M${cx} ${cy - r} C${cx + i} ${cy - i} ${cx + i} ${cy - i} ${cx + r} ${cy} ` +
    `C${cx + i} ${cy + i} ${cx + i} ${cy + i} ${cx} ${cy + r} ` +
    `C${cx - i} ${cy + i} ${cx - i} ${cy + i} ${cx - r} ${cy} ` +
    `C${cx - i} ${cy - i} ${cx - i} ${cy - i} ${cx} ${cy - r}Z`;
};

// ---- Marks (64x64 viewBox) ----
const marks = {
  // A: dotted journey path rising to a wish star (echoes the level map)
  path: ({ tile, fg }) => `
    <rect width="64" height="64" rx="14" fill="${tile}"/>
    <circle cx="15" cy="49" r="3" fill="${fg}" opacity=".55"/>
    <circle cx="24.5" cy="44" r="3.4" fill="${fg}" opacity=".7"/>
    <circle cx="32" cy="36" r="3.8" fill="${fg}" opacity=".85"/>
    <path d="${sparkle(42, 22, 13)}" fill="${fg}"/>`,
  // B: two peaks form an M, the higher one crowned by a wish star
  peak: ({ tile, fg }) => `
    <rect width="64" height="64" rx="14" fill="${tile}"/>
    <path d="M12 50 L24 26 L32 38 L42 20 L52 50" fill="none" stroke="${fg}"
      stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${sparkle(42, 10.5, 6.5)}" fill="${fg}"/>`,
  // C: game coin with a wish sparkle (echoes the site's coin motif)
  coin: () => `
    <circle cx="32" cy="32" r="30" fill="${C.goldInk}"/>
    <circle cx="32" cy="32" r="26" fill="${C.gold}"/>
    <circle cx="32" cy="32" r="21" fill="none" stroke="${C.goldInk}" stroke-width="1.5" opacity=".35"/>
    <path d="${sparkle(32, 32, 15)}" fill="${C.goldInk}"/>
    <path d="${sparkle(44, 19, 3.5)}" fill="#fff" opacity=".9"/>`,
};

const svg = (w, h, body, bg) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
  (bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : '') + body + `</svg>\n`;

// Wordmark as outlined path
const wordmark = (text, size, x, baseline, fill) => {
  const p = font.getPath(text, x, baseline, size, { kerning: true, letterSpacing: -0.02 });
  p.fill = fill;
  return p.toSVG(2);
};

const lockup = (name, theme) => {
  const dark = theme === 'dark';
  const tile = dark ? C.accentDark : C.accent;
  const fg = dark ? C.bgDark : C.white;
  const ink = dark ? C.inkDark : C.ink;
  const size = 40;
  const tb = font.getPath('MyNewWish', 0, 0, size, { kerning: true, letterSpacing: -0.02 }).getBoundingBox();
  const capH = font.charToGlyph('M').getBoundingBox().y2 * (size / font.unitsPerEm);
  const pad = 8, gap = 16, markSize = 64;
  const w = Math.ceil(pad + markSize + gap + tb.x2 + pad);
  const h = markSize + pad * 2;
  const baseline = pad + markSize / 2 + capH / 2;
  const body =
    `<g transform="translate(${pad} ${pad})">${marks[name]({ tile, fg })}</g>` +
    wordmark('MyNewWish', size, pad + markSize + gap, baseline, ink);
  return svg(w, h, body);
};

for (const name of Object.keys(marks)) {
  fs.writeFileSync(path.join(OUT, `mynewwish-mark-${name}.svg`),
    svg(64, 64, marks[name]({ tile: C.accent, fg: C.white })));
  fs.writeFileSync(path.join(OUT, `mynewwish-logo-${name}.svg`), lockup(name, 'light'));
  fs.writeFileSync(path.join(OUT, `mynewwish-logo-${name}-dark.svg`), lockup(name, 'dark'));
}
console.log(fs.readdirSync(OUT).join('\n'));

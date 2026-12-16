// Renders a share card to a 1200x630 PNG at build time: satori lays out text as SVG paths, sharp rasterizes.
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import type { CardText } from './shareImage';
import { BRAND_MARK_SVG } from './brandMark';

// The package only exports its CSS, so locate the font files from its LICENSE.
const fontDir = join(dirname(createRequire(import.meta.url).resolve('@fontsource/space-grotesk/LICENSE')), 'files');
const font = (weight: 500 | 700) => readFile(join(fontDir, `space-grotesk-latin-${weight}-normal.woff`));
let fonts: Promise<Buffer[]> | undefined;

const MARK_SRC = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${BRAND_MARK_SVG}</svg>`
).toString('base64')}`;
const mark = { type: 'img', props: { src: MARK_SRC, width: 72, height: 72 } };

const div = (style: Record<string, unknown>, children: string) => ({ type: 'div', props: { style, children } });

export async function renderShareImage({ kicker, title, footer }: CardText, kickerColor: string): Promise<Buffer> {
  const [regular, bold] = await (fonts ??= Promise.all([font(500), font(700)]));
  const card = {
    type: 'div',
    props: {
      style: {
        width: 1200,
        height: 630,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: '#1c1d21',
        color: '#fff',
        fontFamily: 'Space Grotesk',
      },
      children: [
        // The kicker row carries the MyNewWish mark on its right.
        {
          type: 'div',
          props: {
            style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
            children: [div({ fontSize: 40, fontWeight: 700, color: kickerColor, letterSpacing: 1 }, kicker), mark],
          },
        },
        div({ fontSize: 76, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1.5 }, title),
        div({ fontSize: 34, fontWeight: 500, color: '#c4c6ce' }, footer),
      ],
    },
  };
  // satori takes React-like element objects; plain objects avoid a JSX runtime here.
  const svg = await satori(card as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Space Grotesk', data: regular, weight: 500, style: 'normal' },
      { name: 'Space Grotesk', data: bold, weight: 700, style: 'normal' },
    ],
  });
  return sharp(Buffer.from(svg)).png().toBuffer();
}

import type { APIRoute, GetStaticPaths } from 'astro';
import { journey, money } from '../../../data/built';
import { renderShareImage } from '../../../lib/renderShareImage';
import { KICKER_COLOR, levelCardText } from '../../../lib/shareImage';

// One share image per level, at /og/levels/<slug>.png (spec Section 4).
export const getStaticPaths = (() =>
  journey.levels.map((level) => ({
    params: { slug: level.slug },
    props: { text: levelCardText(level, money.spent.amount), color: KICKER_COLOR[level.type as keyof typeof KICKER_COLOR] },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await renderShareImage(props.text, props.color)), { headers: { 'Content-Type': 'image/png' } });

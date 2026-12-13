import type { APIRoute, GetStaticPaths } from 'astro';
import { income } from '../../../data/income';
import { ledger } from '../../../data/ledger';
import { levels } from '../../../data/levels';
import { site } from '../../../data/site';
import { buildJourney } from '../../../lib/journey';
import { buildMoney } from '../../../lib/money';
import { renderShareImage } from '../../../lib/renderShareImage';
import { KICKER_COLOR, levelCardText } from '../../../lib/shareImage';

// One share image per level, at /og/levels/<slug>.png (spec Section 4).
export const getStaticPaths = (() => {
  const journey = buildJourney({ site, levels }, new Date());
  const spent = buildMoney({ startDate: site.startDate, ledger, income }, journey).spent.amount;
  return journey.levels.map((level) => ({
    params: { slug: level.slug },
    props: { text: levelCardText(level, spent), color: KICKER_COLOR[level.type as keyof typeof KICKER_COLOR] },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await renderShareImage(props.text, props.color)), { headers: { 'Content-Type': 'image/png' } });

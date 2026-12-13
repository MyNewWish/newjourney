import type { APIRoute } from 'astro';
import { income } from '../../data/income';
import { ledger } from '../../data/ledger';
import { levels } from '../../data/levels';
import { site } from '../../data/site';
import { buildJourney } from '../../lib/journey';
import { buildMoney } from '../../lib/money';
import { renderShareImage } from '../../lib/renderShareImage';
import { KICKER_COLOR, homeCardText } from '../../lib/shareImage';

export const GET: APIRoute = async () => {
  const journey = buildJourney({ site, levels }, new Date());
  const spent = buildMoney({ startDate: site.startDate, ledger, income }, journey).spent.amount;
  const png = await renderShareImage(homeCardText(journey.day, spent), KICKER_COLOR.cleared);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};

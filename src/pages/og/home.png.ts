import type { APIRoute } from 'astro';
import { journey, money } from '../../data/built';
import { renderShareImage } from '../../lib/renderShareImage';
import { KICKER_COLOR, homeCardText } from '../../lib/shareImage';

export const GET: APIRoute = async () => {
  const png = await renderShareImage(homeCardText(journey.day, money.spent.amount), KICKER_COLOR.cleared);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};

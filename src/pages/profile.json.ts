import type { APIRoute } from 'astro';
import { profileDocumentNow } from '../data/profileBuilt';

export const GET: APIRoute = () =>
  new Response(JSON.stringify(profileDocumentNow, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });

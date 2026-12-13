import type { APIRoute } from 'astro';
import { profileDocumentNow } from '../data/profileBuilt';
import { profileMarkdown } from '../lib/profile';

export const GET: APIRoute = () =>
  new Response(profileMarkdown(profileDocumentNow), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });

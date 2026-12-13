import type { APIRoute } from 'astro';
import { profileDocumentNow } from '../data/profileBuilt';
import { llmsTxt } from '../lib/profile';

export const GET: APIRoute = () => new Response(llmsTxt(profileDocumentNow), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

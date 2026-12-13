// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { targetConfig } from './src/lib/seo.ts';

// DEPLOY_TARGET=production (default) | ghpages sets the site URL and base path (spec Section 2).
const { site, base } = targetConfig(process.env.DEPLOY_TARGET);

export default defineConfig({
  site,
  base,
  output: 'static',
  build: { inlineStylesheets: 'always' }, // one less render-blocking request (Lighthouse first paint)
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});

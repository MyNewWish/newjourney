import type { APIRoute, GetStaticPaths } from 'astro';
import { levels } from '../data/levels';
import { site } from '../data/site';
import { buildJourney } from '../lib/journey';
import { PRODUCTION } from '../lib/links';
import { levelPath, rssXml, sitemapXml, targetConfig, worldPath } from '../lib/seo';

// sitemap.xml, robots.txt and rss.xml exist only on production; ghpages is never indexed (spec Section 4).
export const getStaticPaths = (() => {
  if (!targetConfig(process.env.DEPLOY_TARGET).indexed) return [];
  const journey = buildJourney({ site, levels }, new Date());
  // shortcut: page list is hand-kept, add each new page route (lessons, achievements) here
  const paths = ['/', '/lessons/', ...journey.levels.map((l) => levelPath(l.slug)), ...journey.worlds.map((w) => worldPath(w.id))];
  return [
    { params: { feed: 'sitemap.xml' }, props: { type: 'application/xml', body: sitemapXml(paths) } },
    { params: { feed: 'rss.xml' }, props: { type: 'application/rss+xml', body: rssXml(journey.levels) } },
    {
      params: { feed: 'robots.txt' },
      props: { type: 'text/plain', body: `User-agent: *\nAllow: /\n\nSitemap: ${PRODUCTION}/sitemap.xml\n` },
    },
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(props.body, { headers: { 'Content-Type': `${props.type}; charset=utf-8` } });

// Pure SEO helpers: build-target settings, URLs, JSON-LD, sitemap and RSS. No I/O, no clock reads.
import type { NumberedLevel } from './journey';
import { COMPANY_EMAIL, COMPANY_FACEBOOK, COMPANY_LINKEDIN, COMPANY_X, GITHUB, HOME_SHARE_TEXT, LINKEDIN, PRODUCTION } from './links';

export interface TargetConfig {
  site: string;
  base: string;
  indexed: boolean; // only production is indexed (spec Section 4)
}

export function targetConfig(env: string | undefined): TargetConfig {
  if (!env || env === 'production') return { site: PRODUCTION, base: '/', indexed: true };
  if (env === 'ghpages') return { site: 'https://mynewwish.github.io', base: '/newjourney/', indexed: false };
  throw new Error(`Unknown DEPLOY_TARGET "${env}": use production or ghpages`);
}

const trimBase = (base: string) => base.replace(/\/$/, '');

// Internal link with the base path, for example '/levels/a/' -> '/newjourney/levels/a/' on ghpages.
export const withBase = (path: string, base: string) => trimBase(base) + path;

// Canonical URLs always point at production, on both targets.
export function canonicalUrl(pathname: string, base: string): string {
  const b = trimBase(base);
  const path = b && pathname.startsWith(b) ? pathname.slice(b.length) : pathname;
  return PRODUCTION + (path.startsWith('/') ? path : `/${path}`);
}

export const levelPath = (slug: string) => `/levels/${slug}/`;
export const worldPath = (id: string) => `/worlds/${id}/`;

export const PERSON_ID = `${PRODUCTION}/#person`;
export const ORG_ID = `${PRODUCTION}/#organization`;

export const siteJsonLd = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Canhua Li',
    jobTitle: 'AI engineer',
    url: PRODUCTION,
    sameAs: [LINKEDIN, GITHUB],
    worksFor: { '@id': ORG_ID },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'MyNewWish LLC',
    url: 'https://mynewwish.com',
    logo: `${PRODUCTION}/mynewwish-logo-512.png`,
    sameAs: [COMPANY_LINKEDIN, COMPANY_X, COMPANY_FACEBOOK],
    email: COMPANY_EMAIL,
    founder: { '@id': PERSON_ID },
  },
];

export const blogPostingJsonLd = (level: NumberedLevel) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: level.seo.title,
  description: level.seo.description,
  keywords: level.seo.keyphrase,
  datePublished: level.date,
  url: PRODUCTION + levelPath(level.slug),
  mainEntityOfPage: PRODUCTION + levelPath(level.slug),
  author: { '@id': PERSON_ID },
  publisher: { '@id': ORG_ID },
});

// JSON for a <script type="application/ld+json">: escape '<' so text can never close the tag.
export const jsonLdScript = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

const xmlEscape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const sitemapXml = (paths: string[]) =>
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${xmlEscape(PRODUCTION + p)}</loc></url>`).join('\n')}
</urlset>
`;

export const rssXml = (levels: NumberedLevel[]) =>
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>New Journey · Canhua Li</title>
  <link>${PRODUCTION}/</link>
  <description>${HOME_SHARE_TEXT}.</description>
  <language>en</language>
${levels
  .map((l) => {
    const url = xmlEscape(PRODUCTION + levelPath(l.slug));
    return `  <item>
    <title>${xmlEscape(l.title)}</title>
    <link>${url}</link>
    <guid isPermaLink="true">${url}</guid>
    <pubDate>${new Date(l.date).toUTCString()}</pubDate>
    <description>${xmlEscape(l.seo.description)}</description>
  </item>`;
  })
  .join('\n')}
</channel>
</rss>
`;

import { execSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { levels } from '../src/data/levels';

const PROD = 'https://newjourney.mynewwish.com';
const OUT = { production: 'dist', ghpages: 'dist-ghpages' } as const;
type Target = keyof typeof OUT;

const build = (target: Target) =>
  execSync(`npx astro build --outDir ${OUT[target]}`, {
    stdio: 'inherit',
    // Vitest puts BASE_URL=/ in process.env, which would override Astro's base in the child build.
    env: { ...process.env, BASE_URL: undefined, DEPLOY_TARGET: target },
  });
const read = (target: Target, file: string) => readFileSync(`${OUT[target]}/${file}`, 'utf8');
const readBuiltHtml = (path: string) => read('production', `${path}index.html`);
// Every built page as its URL path ('/', '/levels/x/', ...).
const pagePaths = (target: Target) =>
  readdirSync(OUT[target], { recursive: true, encoding: 'utf8' })
    .map((f) => f.replace(/\\/g, '/'))
    .filter((f) => f.endsWith('index.html'))
    .map((f) => `/${f.slice(0, -'index.html'.length)}`)
    .sort();
const attr = (html: string, pattern: RegExp) => html.match(pattern)?.[1];
const jsonLdTypes = (html: string) =>
  [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .flatMap((m) => [JSON.parse(m[1])].flat())
    .map((n: { '@type': string }) => n['@type']);

const numbered = levels.filter((l) => l.type !== 'goal');

beforeAll(() => {
  build('production');
  build('ghpages');
}, 360_000);

describe('built site', () => {
  let home = '';
  beforeAll(() => {
    home = readBuiltHtml('');
  });

  it.each(numbered.map((l) => [l.slug, l.title]))('has a level page and a home link for %s', (slug, title) => {
    expect(existsSync(`dist/levels/${slug}/index.html`)).toBe(true);
    expect(readBuiltHtml(`levels/${slug}/`)).toContain(title);
    expect(home).toContain(`href="/levels/${slug}"`);
  });

  it('lists levels newest first on home', () => {
    expect(home.indexOf('href="/levels/enrolled-in-claude-pro"')).toBeLessThan(
      home.indexOf('href="/levels/laid-off-from-microsoft"'),
    );
  });

  it('shows the current World open and past Worlds collapsed, with their level text still in the HTML', () => {
    expect(home).toContain('World · Dec 7–13');
    expect(home.match(/aria-expanded="false"/g)).toHaveLength(3);
    expect(home).toContain('Laid off from Microsoft');
  });

  it('shows goals, the In progress strip and the Starting inventory', () => {
    expect(home).toContain('Publish Bear Bright on Google Play');
    expect(home).toMatch(/In progress · Day \d+/);
    expect(home).toContain('Starting inventory');
  });

  it('has no emoji', () => {
    expect(home).not.toMatch(/\p{Extended_Pictographic}/u);
  });
});

describe.each(['production', 'ghpages'] as const)('SEO on %s', (target) => {
  const pages = () => pagePaths(target).map((path) => ({ path, html: read(target, `${path.slice(1)}index.html`) }));

  it('builds home, every level page and a hub page per World', () => {
    const paths = pagePaths(target);
    expect(paths).toContain('/');
    for (const l of numbered) expect(paths).toContain(`/levels/${l.slug}/`);
    expect(paths).toContain('/worlds/2026-w50/');
    expect(paths).toContain('/worlds/2026-10/');
  });

  it('gives every page a unique title and description, a production canonical URL, and OG and Twitter tags', () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const { path, html } of pages()) {
      const title = attr(html, /<title>(.*?)<\/title>/s);
      const description = attr(html, /<meta name="description" content="([^"]*)"/);
      expect(title, path).toBeTruthy();
      expect(description, path).toBeTruthy();
      titles.add(title!);
      descriptions.add(description!);
      expect(attr(html, /<link rel="canonical" href="([^"]*)"/), path).toBe(PROD + path);
      expect(attr(html, /<meta property="og:url" content="([^"]*)"/), path).toBe(PROD + path);
      expect(attr(html, /<meta property="og:title" content="([^"]*)"/), path).toBe(title);
      expect(html, path).toMatch(/<meta property="og:description" content="[^"]+"/);
      expect(html, path).toMatch(/<meta property="og:type" content="(website|article)"/);
      expect(html, path).toMatch(/<meta name="twitter:card" content="summary(_large_image)?"/);
      expect(html, path).toMatch(/<meta name="twitter:title" content="[^"]+"/);
    }
    expect(titles.size).toBe(pages().length);
    expect(descriptions.size).toBe(pages().length);
  });

  it('uses the agreed home title', () => {
    expect(read(target, 'index.html')).toContain(
      '<title>Laid Off from Microsoft → Building MyNewWish: A Real Restart Journey | Canhua Li</title>',
    );
  });

  it("uses each level's seo fields", () => {
    for (const l of numbered) {
      const html = read(target, `levels/${l.slug}/index.html`);
      expect(html).toContain(`<title>${l.seo.title}</title>`);
      expect(attr(html, /<meta name="description" content="([^"]*)"/)).toBe(l.seo.description);
    }
  });

  it('has Person and Organization JSON-LD everywhere, plus a BlogPosting on level pages', () => {
    for (const { path, html } of pages()) {
      const types = jsonLdTypes(html);
      expect(types, path).toEqual(expect.arrayContaining(['Person', 'Organization']));
      expect(types.includes('BlogPosting'), path).toBe(path.startsWith('/levels/'));
    }
  });

  it(target === 'production' ? 'is indexable' : 'carries noindex on every page', () => {
    for (const { path, html } of pages()) {
      expect(/<meta name="robots" content="noindex/.test(html), path).toBe(target === 'ghpages');
    }
  });

  it(
    target === 'production' ? 'has sitemap.xml, robots.txt and RSS' : 'has no sitemap, robots.txt or RSS',
    () => {
      const files = ['sitemap.xml', 'robots.txt', 'rss.xml'];
      expect(files.map((f) => existsSync(`${OUT[target]}/${f}`))).toEqual(files.map(() => target === 'production'));
    },
  );

  it(target === 'production' ? 'links without a base path' : 'applies the /newjourney/ base path to links', () => {
    const home = read(target, 'index.html');
    const slug = numbered[0].slug;
    if (target === 'ghpages') {
      expect(home).toContain(`href="/newjourney/levels/${slug}"`);
      expect(home).not.toMatch(/(href|src)="\/(?!newjourney\/)/);
    } else {
      expect(home).toContain(`href="/levels/${slug}"`);
      expect(home).not.toContain('/newjourney/');
    }
  });
});

describe('production feeds', () => {
  it('lists every page in sitemap.xml at its production URL', () => {
    const locs = [...read('production', 'sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).sort();
    expect(locs).toEqual(pagePaths('production').map((p) => PROD + p));
  });

  it('points robots.txt at the sitemap', () => {
    expect(read('production', 'robots.txt')).toContain(`Sitemap: ${PROD}/sitemap.xml`);
  });

  it('has one RSS item per level', () => {
    const rss = read('production', 'rss.xml');
    expect(rss.match(/<item>/g)).toHaveLength(numbered.length);
    for (const l of numbered) expect(rss).toContain(`<link>${PROD}/levels/${l.slug}/</link>`);
  });

  it('links the RSS feed from pages', () => {
    expect(read('production', 'index.html')).toContain(
      `<link rel="alternate" type="application/rss+xml" title="New Journey · Canhua Li" href="/rss.xml"`,
    );
    expect(read('ghpages', 'index.html')).not.toContain('application/rss+xml');
  });
});

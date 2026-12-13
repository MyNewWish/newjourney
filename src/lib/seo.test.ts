import { describe, expect, it } from 'vitest';
import type { NumberedLevel } from './journey';
import { blogPostingJsonLd, canonicalUrl, jsonLdScript, rssXml, siteJsonLd, sitemapXml, targetConfig, withBase } from './seo';

describe('targetConfig', () => {
  it.each([
    [undefined, { site: 'https://newjourney.mynewwish.com', base: '/', indexed: true }],
    ['', { site: 'https://newjourney.mynewwish.com', base: '/', indexed: true }],
    ['production', { site: 'https://newjourney.mynewwish.com', base: '/', indexed: true }],
    ['ghpages', { site: 'https://mynewwish.github.io', base: '/newjourney/', indexed: false }],
  ])('DEPLOY_TARGET=%s', (env, expected) => {
    expect(targetConfig(env)).toEqual(expected);
  });

  it('rejects an unknown target', () => {
    expect(() => targetConfig('staging')).toThrow(/DEPLOY_TARGET/);
  });
});

describe('withBase', () => {
  it.each([
    ['/', '/', '/'],
    ['/', '/levels/a', '/levels/a'],
    ['/newjourney/', '/', '/newjourney/'],
    ['/newjourney/', '/levels/a', '/newjourney/levels/a'],
    ['/newjourney', '/levels/a', '/newjourney/levels/a'],
  ])('base %s + %s = %s', (base, path, expected) => {
    expect(withBase(path, base)).toBe(expected);
  });
});

describe('canonicalUrl', () => {
  it.each([
    ['/', '/', 'https://newjourney.mynewwish.com/'],
    ['/levels/a/', '/', 'https://newjourney.mynewwish.com/levels/a/'],
    ['/newjourney/', '/newjourney/', 'https://newjourney.mynewwish.com/'],
    ['/newjourney', '/newjourney/', 'https://newjourney.mynewwish.com/'],
    ['/newjourney/levels/a/', '/newjourney/', 'https://newjourney.mynewwish.com/levels/a/'],
  ])('%s with base %s points at production', (pathname, base, expected) => {
    expect(canonicalUrl(pathname, base)).toBe(expected);
  });
});

const level = {
  slug: 'a-and-b',
  date: '2026-10-24',
  title: 'A & B',
  type: 'cleared',
  opens: 'card',
  summary: 'One line.',
  body: 'Body.',
  number: 2,
  day: 3,
  seo: { title: 'A & B: the <real> story', description: 'Why A & B.', keyphrase: 'a and b' },
} satisfies NumberedLevel;

describe('JSON-LD', () => {
  it('describes Canhua Li and MyNewWish LLC site-wide', () => {
    expect(siteJsonLd().map((n) => [n['@type'], n.name])).toEqual([
      ['Person', 'Canhua Li'],
      ['Organization', 'MyNewWish LLC'],
    ]);
  });

  it('describes a level as a BlogPosting at its production URL', () => {
    expect(blogPostingJsonLd(level)).toMatchObject({
      '@type': 'BlogPosting',
      headline: 'A & B: the <real> story',
      description: 'Why A & B.',
      datePublished: '2026-10-24',
      keywords: 'a and b',
      url: 'https://newjourney.mynewwish.com/levels/a-and-b/',
      author: { '@id': 'https://newjourney.mynewwish.com/#person' },
      publisher: { '@id': 'https://newjourney.mynewwish.com/#organization' },
    });
  });

  it('escapes "<" so the JSON cannot close its script tag', () => {
    expect(jsonLdScript({ headline: '</script>' })).toBe('{"headline":"\\u003c/script>"}');
  });
});

describe('sitemapXml', () => {
  it('lists production URLs', () => {
    const xml = sitemapXml(['/', '/levels/a-and-b/']);
    expect(xml.match(/<loc>[^<]*<\/loc>/g)).toEqual([
      '<loc>https://newjourney.mynewwish.com/</loc>',
      '<loc>https://newjourney.mynewwish.com/levels/a-and-b/</loc>',
    ]);
  });
});

describe('rssXml', () => {
  const xml = rssXml([level, { ...level, slug: 'c', date: '2026-10-21' }]);

  it('has one item per level, with escaped text and production links', () => {
    expect(xml.match(/<item>/g)).toHaveLength(2);
    expect(xml).toContain('<title>A &amp; B</title>');
    expect(xml).toContain('<link>https://newjourney.mynewwish.com/levels/a-and-b/</link>');
    expect(xml).toContain('<pubDate>Sat, 24 Oct 2026 00:00:00 GMT</pubDate>');  });
});

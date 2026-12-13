import { describe, expect, it } from 'vitest';
import { llmsTxt, profileDocument, profileJsonLd, profileMarkdown } from './profile';
import { profile } from '../data/profile';
import type { Demo } from './demos';
import type { Profile } from '../data/types';

const demos: Demo[] = [
  { date: '2026-12-12', kind: 'game', name: 'Bear Bright', description: 'A game.', url: 'https://bear.example/', links: [{ label: 'itch.io', href: 'https://itch.example/bear' }] },
  { date: '2026-11-16', kind: 'repo', name: 'hackerrank', description: 'Open source on GitHub · MyNewWish', url: 'https://github.com/MyNewWish/hackerrank', links: [] },
];
const tiny: Profile = {
  basics: {
    name: 'Ada', label: 'Engineer', summary: 'Builds things.', location: { city: 'Seattle', region: 'WA', countryCode: 'US' },
    profiles: [{ network: 'LinkedIn', username: 'ada', url: 'https://www.linkedin.com/in/ada' }],
  },
  work: [{ name: 'Acme', position: 'Dev', startDate: '2020-01', endDate: '2021-02', highlights: ['Shipped X.'] }],
  projects: [{ name: 'Old thing', description: 'Before.', url: 'https://old.example', startDate: '2019', keywords: ['C++'], world: 1 }],
  skills: [{ name: 'Core', keywords: ['TypeScript', 'Python'] }],
  education: [{ institution: 'Uni', studyType: 'M.S.', area: 'CS' }],
  awards: [{ title: 'Patent X', awarder: 'Acme' }],
  headline: 'I build things.',
  impact: [],
  highlights: [],
};
const doc = profileDocument(tiny, demos, '2026-12-13');

describe('profileDocument (JSON Resume)', () => {
  it('has the JSON Resume top level, the production profile url and the as-of date', () => {
    expect(Object.keys(doc).sort()).toEqual(['$schema', 'awards', 'basics', 'education', 'meta', 'projects', 'skills', 'work']);
    expect(doc.basics.url).toBe('https://newjourney.mynewwish.com/profile/');
    expect(doc.meta).toEqual({ canonical: 'https://newjourney.mynewwish.com/profile.json', lastModified: '2026-12-13' });
  });

  it('puts the demos first in projects, newest first, then the selected work', () => {
    expect(doc.projects.map((p) => [p.name, p.url, p.startDate])).toEqual([
      ['Bear Bright', 'https://bear.example/', '2026-12-12'],
      ['hackerrank', 'https://github.com/MyNewWish/hackerrank', '2026-11-16'],
      ['Old thing', 'https://old.example', '2019'],
    ]);
    expect(doc.projects[0].type).toBe('game');
  });

  it('never has an email or phone key, for the real profile too', () => {
    const real = JSON.stringify(profileDocument(profile, demos, '2026-12-13'));
    expect(real).not.toMatch(/"(email|phone)"/);
  });
});

describe('profileMarkdown', () => {
  const md = profileMarkdown(doc);
  it('reads as one markdown page with every section in order', () => {
    const heads = md.split('\n').filter((l) => l.startsWith('#'));
    expect(heads).toEqual(['# Ada', '## Links', '## Demos since the layoff (newest first)', '## Experience', '### Dev · Acme', '## Selected work', '## Skills', '## Patent', '## Education']);
  });
  it('lists demos and links as markdown links', () => {
    expect(md).toContain('- 2026-12-12 · Game · [Bear Bright](https://bear.example/): A game. ([itch.io](https://itch.example/bear))');
    expect(md).toContain('- [LinkedIn](https://www.linkedin.com/in/ada)');
    expect(md).toContain('2020-01 – 2021-02');
  });
});

describe('llmsTxt', () => {
  it('follows llmstxt.org: title, summary, then link lists to the profile forms and the pages', () => {
    const txt = llmsTxt(doc);
    expect(txt.startsWith('# New Journey · Canhua Li\n\n> ')).toBe(true);
    for (const path of ['/profile.md', '/profile.json', '/profile/', '/demos/', '/lessons/', '/achievements/'])
      expect(txt).toContain(`(https://newjourney.mynewwish.com${path})`);
  });
});

describe('profileJsonLd', () => {
  it('is a ProfilePage about the site Person, with skills, school and links', () => {
    const ld = profileJsonLd(doc);
    expect(ld['@type']).toBe('ProfilePage');
    expect(ld.mainEntity).toMatchObject({
      '@id': 'https://newjourney.mynewwish.com/#person',
      name: 'Ada',
      jobTitle: 'Engineer',
      knowsAbout: ['TypeScript', 'Python'],
      alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'Uni' }],
      sameAs: ['https://www.linkedin.com/in/ada'],
    });
  });
});

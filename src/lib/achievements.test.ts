import { describe, expect, it } from 'vitest';
import { buildJourney } from './journey';
import { buildBadges, collectPickups, placeCoins, type Pickup, type Repo, type Video } from './achievements';
import type { Level } from '../data/types';

const startDate = '2026-10-21';

const repo = (name: string, createdAt: string, extra: Partial<Repo> = {}): Repo => ({
  owner: 'MyNewWish', name, url: `https://github.com/MyNewWish/${name}`, createdAt, fork: false, private: false, ...extra,
});
const video = (id: string, published: string): Video => ({
  id, channel: 'UC1', title: `Video ${id}`, url: `https://www.youtube.com/watch?v=${id}`, published,
});

describe('collectPickups exclusion rules', () => {
  it.each([
    { name: 'keeps a public repo created after the start', repos: [repo('a', '2026-11-16T05:00:00Z')], expected: ['a'] },
    { name: 'keeps a repo created on the start date', repos: [repo('a', '2026-10-21T08:00:00Z')], expected: ['a'] },
    { name: 'drops a repo created before the start', repos: [repo('old', '2026-10-20T23:59:59Z')], expected: [] },
    { name: 'drops forks', repos: [repo('f', '2026-12-10T00:00:00Z', { fork: true })], expected: [] },
    { name: 'drops private repos', repos: [repo('p', '2026-12-10T00:00:00Z', { private: true })], expected: [] },
  ])('$name', ({ repos, expected }) => {
    expect(collectPickups({ repos, videos: [] }, startDate).map((p) => p.title)).toEqual(expected);
  });

  it('drops videos published before the start', () => {
    const videos = [video('new', '2026-10-26T15:00:00+00:00'), video('old', '2026-09-01T15:00:00+00:00')];
    expect(collectPickups({ repos: [], videos }, startDate).map((p) => p.url)).toEqual([
      'https://www.youtube.com/watch?v=new',
    ]);
  });

  it('strips emoji from fetched titles, since the UI has none', () => {
    const v = { ...video('e', '2026-12-12T18:00:00+00:00'), title: '🌙Cinderella | Bedtime Story ✨❤️ for Kids 👩‍👧' };
    expect(collectPickups({ repos: [], videos: [v] }, startDate)[0].title).toBe('Cinderella | Bedtime Story for Kids');
  });

  it('merges repos and videos newest first, as dated pickups', () => {
    const result = collectPickups(
      { repos: [repo('hackerrank', '2026-11-16T05:00:00Z'), repo('chorus-tts', '2026-12-09T01:00:00Z')], videos: [video('v', '2026-12-12T18:00:00+00:00')] },
      startDate,
    );
    expect(result).toEqual([
      { kind: 'video', date: '2026-12-12', title: 'Video v', url: 'https://www.youtube.com/watch?v=v' },
      { kind: 'repo', date: '2026-12-09', title: 'chorus-tts', url: 'https://github.com/MyNewWish/chorus-tts' },
      { kind: 'repo', date: '2026-11-16', title: 'hackerrank', url: 'https://github.com/MyNewWish/hackerrank' },
    ]);
  });
});

const level = (slug: string, date: string): Level => ({
  slug, date, type: 'cleared', title: slug, opens: 'card', summary: '', body: '',
  seo: { title: '', description: '', keyphrase: '' },
});
const coin = (title: string, date: string): Pickup => ({ kind: 'repo', date, title, url: `https://github.com/x/${title}` });

describe('placeCoins in the current World', () => {
  // December has 7 levels, so the current World is Dec 7-13 (Day 47-53).
  const levels = [
    level('d1', '2026-12-01'), level('d4', '2026-12-04'), level('d5', '2026-12-05'), level('d6', '2026-12-06'),
    level('d8', '2026-12-08'), level('d11', '2026-12-11'), level('d12', '2026-12-12'),
  ];
  const [current] = buildJourney({ site: { startDate }, levels }, new Date('2026-12-13T12:00:00Z')).worlds;
  const rail = (pickups: Pickup[]) =>
    placeCoins(current, pickups, startDate).map((e) => ('coin' in e ? `coin:${e.coin.title}` : e.level.slug));

  it.each([
    { name: 'no coins leaves the levels as they are', coins: [], expected: ['d12', 'd11', 'd8'] },
    { name: 'a coin sits between the levels around its date', coins: [coin('c10', '2026-12-10')], expected: ['d12', 'd11', 'coin:c10', 'd8'] },
    { name: 'a coin on a level date sits just below that level', coins: [coin('c12', '2026-12-12')], expected: ['d12', 'coin:c12', 'd11', 'd8'] },
    { name: 'a coin newer than every level sits at the top', coins: [coin('c13', '2026-12-13')], expected: ['coin:c13', 'd12', 'd11', 'd8'] },
    { name: 'coins outside the World are left out', coins: [coin('c6', '2026-12-06'), coin('c14', '2026-12-14')], expected: ['d12', 'd11', 'd8'] },
    { name: 'a coin on the first day of the World is kept', coins: [coin('c7', '2026-12-07')], expected: ['d12', 'd11', 'd8', 'coin:c7'] },
  ])('$name', ({ coins, expected }) => {
    expect(rail(coins)).toEqual(expected);
  });
});

describe('buildBadges', () => {
  const repos = (n: number) => Array.from({ length: n }, (_, i) => coin(`r${i}`, `2026-11-${String(20 - i).padStart(2, '0')}`));
  const videos = (n: number) =>
    Array.from({ length: n }, (_, i): Pickup => ({ kind: 'video', date: '2026-12-01', title: `v${i}`, url: `u${i}` }));
  const badge = (title: string, pickups: Pickup[], earned = 0) =>
    buildBadges({ pickups, achievements: [], earned }).find((b) => b.title === title);

  it.each([
    { title: 'First repo', pickups: [], earned: false, note: '0 / 1' },
    { title: 'First repo', pickups: repos(2), earned: true, note: 'r1 · Nov 19' },
    { title: '5 repos', pickups: repos(4), earned: false, note: '4 / 5' },
    { title: '5 repos', pickups: repos(5), earned: true, note: '5 so far' },
    { title: '5 repos', pickups: [...repos(6), ...videos(9)], earned: true, note: '6 so far' },
    { title: 'First video', pickups: repos(3), earned: false, note: '0 / 1' },
    { title: 'First video', pickups: videos(1), earned: true, note: 'v0 · Dec 1' },
    { title: '10 videos', pickups: videos(9), earned: false, note: '9 / 10' },
    { title: '10 videos', pickups: videos(13), earned: true, note: '13 so far' },
    { title: '50 videos', pickups: videos(13), earned: false, note: '13 / 50' },
    { title: '50 videos', pickups: videos(50), earned: true, note: '50 so far' },
    { title: '100 videos', pickups: videos(99), earned: false, note: '99 / 100' },
    { title: '100 videos', pickups: videos(100), earned: true, note: '100 so far' },
  ])('$title with $pickups.length pickups: earned $earned, "$note"', ({ title, pickups, earned, note }) => {
    expect(badge(title, pickups)).toMatchObject({ earned, note });
  });

  it.each([
    { earned: 0, expected: { earned: false, note: '$0 / $1' } },
    { earned: 0.99, expected: { earned: false, note: '$0.99 / $1' } },
    { earned: 1, expected: { earned: true, note: '$1.00 — so far' } },
  ])('First dollar earned at $earned', ({ earned, expected }) => {
    expect(badge('First dollar earned', [], earned)).toMatchObject(expected);
  });

  it('dates a counted badge by the pickup that reached its target', () => {
    const badges = buildBadges({
      pickups: repos(6), // Nov 20 down to Nov 15; the 5th repo came on Nov 19
      earned: 0,
      achievements: [{ mark: 'X', title: 'Between', note: '', date: '2026-11-17' }],
    });
    expect(badges.filter((b) => b.earned).map((b) => b.title)).toEqual(['5 repos', 'Between', 'First repo']);
  });

  it('turns hand-entered achievements into badges: dated is earned, progress shows on locked ones', () => {
    const badges = buildBadges({
      pickups: [],
      earned: 0,
      achievements: [
        { mark: 'LLC', title: 'Company founded', note: 'MyNewWish LLC', date: '2026-11-09' },
        { mark: '1K', title: '1,000 subscribers', note: 'Kids’ Bedtime', progress: { current: 568, target: 1000 } },
        { mark: 'P', title: 'On Google Play', note: 'Build ready' },
        { mark: '1K', title: 'Reached by progress', note: '', progress: { current: 1000, target: 1000 } },
      ],
    });
    expect(badges.filter((b) => !['First', '5', '10', '50', '100'].some((p) => b.title.startsWith(p)))).toEqual([
      { mark: 'LLC', title: 'Company founded', note: 'MyNewWish LLC · Nov 9', earned: true },
      { mark: '1K', title: 'Reached by progress', note: '1,000 / 1,000', earned: true },
      { mark: '1K', title: '1,000 subscribers', note: '568 / 1,000', earned: false },
      { mark: 'P', title: 'On Google Play', note: 'Build ready', earned: false },
    ]);
  });

  it('lists earned badges newest first by the day earned, then locked ones', () => {
    const badges = buildBadges({
      pickups: [...repos(1), ...videos(1)], // repo on Nov 20, video on Dec 1
      earned: 0,
      achievements: [
        { mark: 'LLC', title: 'Company founded', note: 'MyNewWish LLC', date: '2026-11-09' },
        { mark: 'F', title: 'Tool in use', note: 'Fanout', date: '2026-12-17' },
      ],
    });
    expect(badges.map((b) => b.title)).toEqual([
      'Tool in use', 'First video', 'First repo', 'Company founded',
      '5 repos', '10 videos', '50 videos', '100 videos', 'First dollar earned',
    ]);
  });
});

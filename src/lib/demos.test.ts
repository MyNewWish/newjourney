import { describe, expect, it } from 'vitest';
import { buildDemos } from './demos';
import type { Channel, Level } from '../data/types';
import type { Repo } from './achievements';
import { levels as seedLevels } from '../data/levels';
import { channels as seedChannels } from '../data/channels';
import seedRepos from '../data/cache/github.json';

const startDate = '2026-10-21';

const level = (slug: string, date: string, over: Partial<Level> = {}): Level => ({
  slug, date, title: slug, type: 'cleared', opens: 'link', summary: `${slug} summary`, body: '',
  seo: { title: '', description: '', keyphrase: '' }, ...over,
});
const repo = (name: string, createdAt: string, over: Partial<Repo> = {}): Repo => ({
  owner: 'MyNewWish', name, url: `https://github.com/MyNewWish/${name}`, createdAt: `${createdAt}T10:00:00Z`,
  fork: false, private: false, ...over,
});
const channel = (name: string, started: string): Channel => ({
  id: name, name, url: `https://www.youtube.com/@${name}`, subscribers: 99, asOf: '2026-12-13', started,
});

const demos = (input: { levels?: Level[]; repos?: Repo[]; channels?: Channel[] }) =>
  buildDemos({ startDate, levels: [], repos: [], channels: [], ...input });
const rows = (input: Parameters<typeof demos>[0]) => demos(input).map((d) => [d.date, d.kind, d.name]);

describe('buildDemos', () => {
  it.each([
    {
      name: 'orders newest first',
      input: { repos: [repo('a', '2026-11-01'), repo('b', '2026-12-01')] },
      expected: [['2026-12-01', 'repo', 'b'], ['2026-11-01', 'repo', 'a']],
    },
    {
      name: 'same-date ties: the later data-file entry comes first, like level numbering',
      input: { levels: [level('first', '2026-12-04', { url: 'https://a.example' }), level('second', '2026-12-04', { url: 'https://b.example' })] },
      expected: [['2026-12-04', 'site', 'second'], ['2026-12-04', 'site', 'first']],
    },
    {
      name: 'levels become games, channels, repos or sites from what they open and where',
      input: {
        levels: [
          level('g', '2026-11-01', { opens: 'game', url: 'https://games.example' }),
          level('y', '2026-11-02', { url: 'https://www.youtube.com/@x' }),
          level('r', '2026-11-03', { url: 'https://github.com/MyNewWish/r' }),
          level('s', '2026-11-04', { url: 'https://s.example' }),
        ],
      },
      expected: [['2026-11-04', 'site', 's'], ['2026-11-03', 'repo', 'r'], ['2026-11-02', 'channel', 'y'], ['2026-11-01', 'game', 'g']],
    },
    {
      name: 'leaves out cards, goals, private levels and levels with no public url',
      input: {
        levels: [
          level('card', '2026-11-01', { opens: 'card', url: 'https://c.example' }),
          level('goal', '', { type: 'goal', url: 'https://goal.example' }),
          level('private', '2026-11-02', { url: 'https://p.example', private: true }),
          level('internal', '2026-11-03', { url: '/profile/' }),
          level('none', '2026-11-04'),
        ],
      },
      expected: [],
    },
    {
      name: 'leaves out forks, private repos and anything before Day 0',
      input: {
        repos: [repo('fork', '2026-11-01', { fork: true }), repo('secret', '2026-11-01', { private: true }), repo('old', '2026-10-20')],
        channels: [channel('older', '2025-02-23')],
      },
      expected: [],
    },
    {
      name: 'includes Day 0 itself',
      input: { channels: [channel('zero', '2026-10-21')] },
      expected: [['2026-10-21', 'channel', 'zero']],
    },
  ])('$name', ({ input, expected }) => {
    expect(rows(input)).toEqual(expected);
  });

  it('folds a repo into the level entry that already links it, as one entry', () => {
    const result = demos({
      levels: [
        level('game', '2026-12-04', {
          opens: 'game',
          url: 'https://games.example',
          links: [{ label: 'Source', href: 'https://github.com/MyNewWish/games' }],
        }),
        level('tool', '2026-12-05', { url: 'https://github.com/MyNewWish/tool' }),
      ],
      repos: [repo('games', '2026-12-04'), repo('tool', '2026-12-05')],
    });
    expect(result.map((d) => [d.name, d.url, d.links])).toEqual([
      ['tool', 'https://github.com/MyNewWish/tool', []],
      ['game', 'https://games.example', [{ label: 'Source', href: 'https://github.com/MyNewWish/games' }]],
    ]);
  });

  it('folds a channel into the level that opens it, without the level summary\'s numbers', () => {
    const result = demos({
      levels: [level('started a channel', '2026-10-26', { url: 'https://www.youtube.com/@x', summary: '13 videos, 4 subscribers.' })],
      channels: [{ ...channel('x', '2026-10-26'), url: 'https://www.youtube.com/@x' }],
    });
    expect(result.map((d) => [d.name, d.description])).toEqual([['started a channel', 'YouTube channel']]);
  });

  it('keeps extra level links but drops the one that repeats the main url', () => {
    const [entry] = demos({
      levels: [
        level('bear', '2026-12-12', {
          opens: 'game',
          url: 'https://bear.example/',
          links: [{ label: 'Play on the web', href: 'https://bear.example/' }, { label: 'itch.io', href: 'https://itch.example/bear' }],
        }),
      ],
    });
    expect(entry.links).toEqual([{ label: 'itch.io', href: 'https://itch.example/bear' }]);
  });

  it('gives a channel only its name, link and a plain description, never its numbers', () => {
    const [entry] = demos({ channels: [channel('kids', '2026-11-01')] });
    expect(entry).toEqual({
      date: '2026-11-01', kind: 'channel', name: 'kids', description: 'YouTube channel',
      url: 'https://www.youtube.com/@kids', links: [],
    });
    expect(JSON.stringify(entry)).not.toContain('99');
  });

  it('describes a level entry with its summary and a repo with where it lives', () => {
    const result = demos({ levels: [level('lv', '2026-11-02', { url: 'https://x.example' })], repos: [repo('rp', '2026-11-01')] });
    expect(result.map((d) => d.description)).toEqual(['lv summary', 'Open source on GitHub · MyNewWish']);
  });
});

describe('seed demos (regression)', () => {
  it('lists the public demos since Day 0, newest first', () => {
    const result = buildDemos({ startDate, levels: seedLevels, repos: seedRepos as Repo[], channels: seedChannels });
    expect(result.map((d) => [d.date, d.kind, d.url])).toEqual([
      ['2026-12-31', 'repo', 'https://github.com/MyNewWish/sayready-library'],
      ['2026-12-31', 'repo', 'https://github.com/MyNewWish/apps'],
      ['2026-12-30', 'repo', 'https://github.com/MyNewWish/ComfyUI-Workflow-Endpoints'],
      ['2026-12-21', 'game', 'https://lab.mynewwish.com/sleigh-drop/'],
      ['2026-12-19', 'repo', 'https://github.com/MyNewWish/wishbox-mcp'],
      ['2026-12-18', 'repo', 'https://github.com/MyNewWish/yt-mcp'],
      ['2026-12-17', 'repo', 'https://github.com/MyNewWish/fanout'],
      ['2026-12-16', 'repo', 'https://github.com/MyNewWish/sketchboard'],
      ['2026-12-16', 'game', 'https://billionaire-race.mynewwish.com/'],
      ['2026-12-15', 'repo', 'https://github.com/MyNewWish/billionaire-race'],
      ['2026-12-15', 'repo', 'https://github.com/MyNewWish/ai-creation-wiki'],
      ['2026-12-13', 'repo', 'https://github.com/MyNewWish/newjourney'],
      ['2026-12-12', 'repo', 'https://github.com/MyNewWish/bear-bright'],
      ['2026-12-12', 'game', 'https://bearbright.mynewwish.com/'],
      ['2026-12-09', 'repo', 'https://github.com/MyNewWish/chorus-tts'],
      ['2026-12-08', 'repo', 'https://github.com/licanhuadev/profile'],
      ['2026-12-04', 'game', 'https://games.mynewwish.com'],
      ['2026-12-04', 'repo', 'https://github.com/MyNewWish/comfy-gateway'],
      ['2026-11-16', 'repo', 'https://github.com/MyNewWish/hackerrank'],
      ['2026-10-26', 'channel', 'https://www.youtube.com/@TheAIEngineerInterview'],
    ]);
  });
});

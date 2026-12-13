import { describe, expect, it } from 'vitest';
import { buildJourney } from './journey';
import type { Level } from '../data/types';

const site = { startDate: '2026-10-21' };
const buildDate = new Date('2026-12-13T12:00:00Z');

const level = (slug: string, date: string, type: Level['type'] = 'cleared'): Level => ({
  slug, date, type, title: slug, opens: 'card', summary: '', body: '',
  seo: { title: '', description: '', keyphrase: '' },
});

describe('buildJourney numbering and order', () => {
  it.each([
    {
      name: 'numbers oldest first, returns newest first',
      levels: [level('b', '2026-10-24'), level('a', '2026-10-21')],
      expected: [['b', 2], ['a', 1]],
    },
    {
      name: 'same-date ties keep data-file order for numbering',
      levels: [level('x', '2026-12-12'), level('y', '2026-12-12'), level('w', '2026-12-11')],
      expected: [['y', 3], ['x', 2], ['w', 1]],
    },
    {
      name: 'goals are not numbered and not in the level list',
      levels: [level('g', '', 'goal'), level('a', '2026-10-21')],
      expected: [['a', 1]],
    },
  ])('$name', ({ levels, expected }) => {
    const journey = buildJourney({ site, levels }, buildDate);
    expect(journey.levels.map((l) => [l.slug, l.number])).toEqual(expected);
  });

  it('returns goals separately', () => {
    const journey = buildJourney({ site, levels: [level('g', '', 'goal'), level('a', '2026-10-21')] }, buildDate);
    expect(journey.goals.map((g) => g.slug)).toEqual(['g']);
  });
});

describe('buildJourney day count', () => {
  it.each([
    { buildDate: '2026-10-21T00:00:00Z', day: 0 },
    { buildDate: '2026-10-24T23:59:00Z', day: 3 },
    { buildDate: '2026-12-13T12:00:00Z', day: 53 },
  ])('Day $day at $buildDate', ({ buildDate, day }) => {
    expect(buildJourney({ site, levels: [] }, new Date(buildDate)).day).toBe(day);
  });
});

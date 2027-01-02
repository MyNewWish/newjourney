import { describe, expect, it } from 'vitest';
import { buildJourney } from './journey';
import { levels as seedLevels } from '../data/levels';
import { site as seedSite } from '../data/site';
import type { Level } from '../data/types';

const site = { startDate: '2026-10-21' };
const buildDate = new Date('2026-12-31T12:00:00Z');

let n = 0;
const at = (...dates: string[]): Level[] =>
  dates.map((date) => ({
    slug: `l${n++}`, date, type: 'cleared', opens: 'card', title: '', summary: '', body: '',
    seo: { title: '', description: '', keyphrase: '' },
  }));

const worldsOf = (levels: Level[], bosses?: Record<string, string>) =>
  buildJourney({ site: { ...site, worldBosses: bosses }, levels }, buildDate).worlds.map((w) => [w.label, w.levels.length]);

describe('Worlds', () => {
  it.each([
    {
      name: '6 levels in a month make one World',
      levels: at('2026-11-02', '2026-11-03', '2026-11-04', '2026-11-05', '2026-11-20', '2026-11-30'),
      expected: [['November 2026', 6]],
    },
    {
      name: '7 levels in a month split into ISO weeks',
      levels: at('2026-11-02', '2026-11-03', '2026-11-04', '2026-11-05', '2026-11-20', '2026-11-30', '2026-11-30'),
      expected: [['Nov 30', 2], ['Nov 16–22', 1], ['Nov 2–8', 4]],
    },
    {
      name: 'weeks start on Monday (Sun Dec 6 and Mon Dec 7 are apart)',
      levels: at('2026-12-06', '2026-12-07', '2026-12-07', '2026-12-08', '2026-12-08', '2026-12-09', '2026-12-09'),
      expected: [['Dec 7–13', 6], ['Dec 1–6', 1]],
    },
    {
      name: 'weeks are clipped at both month edges',
      levels: at('2026-12-01', '2026-12-02', '2026-12-03', '2026-12-29', '2026-12-30', '2026-12-31', '2026-12-31'),
      expected: [['Dec 28–31', 4], ['Dec 1–6', 3]],
    },
    {
      name: 'months stay apart even within one ISO week',
      levels: at('2026-11-30', '2026-12-01'),
      expected: [['December 2026', 1], ['November 2026', 1]],
    },
  ])('$name', ({ levels, expected }) => {
    expect(worldsOf(levels)).toEqual(expected);
  });

  it('marks only the World holding the latest level as current', () => {
    const worlds = buildJourney({ site, levels: at('2026-10-21', '2026-11-09', '2026-12-01') }, buildDate).worlds;
    expect(worlds.map((w) => w.current)).toEqual([true, false, false]);
  });

  it.each([
    { name: 'month World starting before Day 0', levels: at('2026-10-21'), id: '2026-10', days: { from: 0, to: 10 } },
    { name: 'clipped week', levels: at(...Array(7).fill('2026-12-01')), id: '2026-w49-12', days: { from: 41, to: 46 } },
  ])('$name has a stable id and day range', ({ levels, id, days }) => {
    const [world] = buildJourney({ site, levels }, buildDate).worlds;
    expect(world.id).toBe(id);
    expect(world.days).toEqual(days);
  });

  it('gives each half of a week split across two split months its own id', () => {
    const levels = [
      ...at(...Array(6).fill('2026-11-02'), '2026-11-30'),
      ...at('2026-12-01', ...Array(6).fill('2026-12-14')),
    ];
    const ids = buildJourney({ site, levels }, buildDate).worlds.map((w) => w.id);
    expect(ids).toEqual(['2026-w51', '2026-w49-12', '2026-w49', '2026-w45']);
  });

  it('ends the current World day range at the build date', () => {
    const [world] = buildJourney({ site, levels: at('2026-12-12') }, new Date('2026-12-13T12:00:00Z')).worlds;
    expect(world.days).toEqual({ from: 41, to: 53 });
  });

  it('carries the hand-named boss line by World id', () => {
    const journey = buildJourney(
      { site: { ...site, worldBosses: { '2026-10': 'the first week' } }, levels: at('2026-10-21', '2026-11-09') },
      buildDate,
    );
    expect(journey.worlds.map((w) => w.boss)).toEqual([undefined, 'the first week']);
  });
});

describe('seed data (regression)', () => {
  const journey = buildJourney({ site: seedSite, levels: seedLevels }, new Date('2026-12-21T12:00:00Z'));

  it('has the expected Worlds', () => {
    expect(journey.worlds.map((w) => [w.label, w.levels.length, w.days])).toEqual([
      ['January 2027', 2, { from: 72, to: 61 }],
      ['Dec 28–31', 3, { from: 68, to: 61 }],
      ['Dec 21–27', 3, { from: 61, to: 61 }],
      ['Dec 14–20', 10, { from: 54, to: 60 }],
      ['Dec 7–13', 7, { from: 47, to: 53 }],
      ['Dec 1–6', 4, { from: 41, to: 46 }],
      ['November 2026', 4, { from: 11, to: 40 }],
      ['October 2026', 3, { from: 0, to: 10 }],
    ]);
  });

  it('has 36 numbered levels and 3 goals', () => {
    expect(journey.levels.map((l) => l.number)).toEqual(Array.from({ length: 36 }, (_, i) => 36 - i));
    expect(journey.goals).toHaveLength(3);
  });
});

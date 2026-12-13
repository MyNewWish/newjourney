import { describe, expect, it } from 'vitest';
import { buildJourney } from './journey';
import { levelNav } from './levelNav';
import type { Level } from '../data/types';

const level = (slug: string, date: string, type: Level['type'] = 'cleared'): Level => ({
  slug, date, type, title: slug, opens: 'card', summary: '', body: '',
  seo: { title: '', description: '', keyphrase: '' },
});

const journey = buildJourney(
  {
    site: { startDate: '2026-10-21' },
    levels: [
      level('first', '2026-10-21'),
      level('middle', '2026-11-09'),
      level('last', '2026-12-11'),
      level('goal', '', 'goal'),
    ],
  },
  new Date('2026-12-13T12:00:00Z'),
);

describe('levelNav', () => {
  it.each([
    { slug: 'first', prev: undefined, next: 'middle', world: 'October 2026' },
    { slug: 'middle', prev: 'first', next: 'last', world: 'November 2026' },
    { slug: 'last', prev: 'middle', next: undefined, world: 'December 2026' },
  ])('$slug: prev $prev, next $next, in $world', ({ slug, prev, next, world }) => {
    const nav = levelNav(journey, slug);
    expect(nav.level.slug).toBe(slug);
    expect(nav.prev?.slug).toBe(prev);
    expect(nav.next?.slug).toBe(next);
    expect(nav.world.label).toBe(world);
  });

  it('throws for an unknown or goal slug', () => {
    expect(() => levelNav(journey, 'goal')).toThrow();
  });
});

import { describe, expect, it } from 'vitest';
import { buildJourney } from './journey';
import type { Level, Topic } from '../data/types';

const site = { startDate: '2026-10-21' };
const buildDate = new Date('2026-12-13T12:00:00Z');

const level = (slug: string, date: string, lessons: [Topic, string][], type: Level['type'] = 'cleared'): Level => ({
  slug, date, type, title: `Title ${slug}`, opens: 'card', summary: '', body: '',
  lessons: lessons.map(([topic, text]) => ({ topic, text })),
  seo: { title: '', description: '', keyphrase: '' },
});

const topicsOf = (levels: Level[]) => buildJourney({ site, levels }, buildDate).topics;

describe('lessons grouped by topic', () => {
  it('always lists all five topics in the fixed order, empty ones with no lessons', () => {
    const topics = topicsOf([level('a', '2026-10-21', [['money', 'm']])]);
    expect(topics.map((t) => [t.label, t.lessons.length])).toEqual([
      ['AI tools', 0],
      ['Starting a business', 0],
      ['Content creation', 0],
      ['Job search', 0],
      ['Money', 1],
    ]);
  });

  it.each([
    {
      name: 'lessons within a topic are newest level first',
      levels: [level('old', '2026-10-21', [['ai-tools', 'first']]), level('new', '2026-12-12', [['ai-tools', 'second']])],
      expected: ['second', 'first'],
    },
    {
      name: 'one level with two lessons keeps its own order',
      levels: [level('a', '2026-10-21', [['ai-tools', 'x'], ['ai-tools', 'y']])],
      expected: ['x', 'y'],
    },
    {
      name: 'goals contribute no lessons',
      levels: [level('g', '', [['ai-tools', 'goal lesson']], 'goal'), level('a', '2026-10-21', [['ai-tools', 'real']])],
      expected: ['real'],
    },
  ])('$name', ({ levels, expected }) => {
    expect(topicsOf(levels)[0].lessons.map((l) => l.text)).toEqual(expected);
  });

  it('each lesson links back to its level by slug, number, type and title', () => {
    const topics = topicsOf([
      level('a', '2026-10-21', []),
      level('b', '2026-11-09', [['business', 'LLC costs $200']], 'trap'),
    ]);
    expect(topics[1].lessons).toEqual([
      { text: 'LLC costs $200', level: { slug: 'b', number: 2, type: 'trap', title: 'Title b' } },
    ]);
  });
});

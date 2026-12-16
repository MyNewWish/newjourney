import { describe, expect, it } from 'vitest';
import { bodyBlocks, bodySections, levelLinks, readingMinutes, videoStartLabel } from './story';

describe('levelLinks', () => {
  const base = { opens: 'link' as const, url: 'https://a.example' };
  it.each([
    { name: 'url first, labelled by what it opens', level: base, expected: [['Visit site', 'https://a.example']] },
    {
      name: 'url already in links is not repeated',
      level: { ...base, opens: 'game' as const, links: [{ label: 'Play on the web', href: 'https://a.example' }] },
      expected: [['Play on the web', 'https://a.example']],
    },
    {
      name: 'private levels have no links',
      level: { ...base, private: true, links: [{ label: 'Repo', href: 'x' }] },
      expected: [],
    },
    { name: 'no url, no links', level: { opens: 'card' as const }, expected: [] },
  ])('$name', ({ level, expected }) => {
    expect(levelLinks(level).map((l) => [l.label, l.href])).toEqual(expected);
  });
});

describe('bodyBlocks', () => {
  it.each([
    { body: 'One.', expected: [{ p: 'One.' }] },
    { body: 'One.\n\n  \nTwo.', expected: [{ p: 'One.' }, { p: 'Two.' }] },
    {
      body: '## The problem\n\nIt sang off-key.\n\n## The fix\nE major.',
      expected: [{ h2: 'The problem' }, { p: 'It sang off-key.' }, { h2: 'The fix' }, { p: 'E major.' }],
    },
  ])('$body', ({ body, expected }) => {
    expect(bodyBlocks(body)).toEqual(expected);
  });
});

describe('bodySections', () => {
  it('groups paragraphs under their heading', () => {
    expect(bodySections('Intro.\n\n## A\n\nOne.\n\nTwo.\n\n## B')).toEqual([
      { ps: ['Intro.'] },
      { h2: 'A', ps: ['One.', 'Two.'] },
      { h2: 'B', ps: [] },
    ]);
  });
});

describe('readingMinutes', () => {
  it.each([
    { words: 0, minutes: 1 },
    { words: 200, minutes: 1 },
    { words: 201, minutes: 2 },
    { words: 800, minutes: 4 },
  ])('$words words -> $minutes min', ({ words, minutes }) => {
    expect(readingMinutes(Array(words).fill('word').join(' '))).toBe(minutes);
  });
});

describe('videoStartLabel', () => {
  it.each([
    { start: undefined, label: '0:00' },
    { start: 41, label: '0:41' },
    { start: 125, label: '2:05' },
  ])('$start -> $label', ({ start, label }) => {
    expect(videoStartLabel(start)).toBe(label);
  });
});

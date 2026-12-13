import { describe, expect, it } from 'vitest';
import { levels } from './levels';

// Content rules from ticket #13 and spec Section 1.
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const h2s = (body: string) => [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());

describe.each(levels.map((l) => [l.slug, l] as const))('level %s', (_slug, level) => {
  it('has a body of 300–800 words', () => {
    expect(words(level.body)).toBeGreaterThanOrEqual(300);
    expect(words(level.body)).toBeLessThanOrEqual(800);
  });

  it('has at least one lesson and full seo fields', () => {
    expect(level.lessons?.length).toBeGreaterThan(0);
    expect(level.seo.title && level.seo.description && level.seo.keyphrase).toBeTruthy();
  });

  it('never mentions severance', () => {
    expect(level.body.toLowerCase()).not.toContain('severance');
  });

  if (level.type === 'boss') {
    it('tells the story as The problem / The fight / The fix', () => {
      expect(h2s(level.body)).toEqual(expect.arrayContaining(['The problem', 'The fight', 'The fix']));
    });
  }

  if (level.type === 'experiment') {
    it('states the hypothesis, A, B and the result', () => {
      const heads = h2s(level.body);
      expect(heads).toEqual(expect.arrayContaining(['The hypothesis', 'The result']));
      expect(heads.some((h) => h.startsWith('A: '))).toBe(true);
      expect(heads.some((h) => h.startsWith('B: '))).toBe(true);
    });
  }
});

it('aims every level at its own key phrase', () => {
  const phrases = levels.map((l) => l.seo.keyphrase.toLowerCase());
  expect(new Set(phrases).size).toBe(phrases.length);
});

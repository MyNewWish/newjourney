import { describe, expect, it } from 'vitest';
import { earnedLabel, usd } from './format';

describe('usd', () => {
  it.each([
    [0, '$0'],
    [0.99, '$0.99'],
    [25, '$25.00'],
    [1234.5, '$1,234.50'],
  ])('%s -> %s', (n, expected) => expect(usd(n)).toBe(expected));
});

describe('earnedLabel (spec Section 6: "$0 — so far")', () => {
  it.each([
    [0, '$0 — so far'],
    [12.5, '$12.50 — so far'],
  ])('%s -> %s', (n, expected) => expect(earnedLabel(n)).toBe(expected));
});

import { describe, expect, it } from 'vitest';
import { daysSince } from './days';

describe('daysSince (Day N, the start date is Day 0)', () => {
  it.each([
    ['2026-10-21', '2026-10-21T00:00:00Z', 0],
    ['2026-10-21', '2026-10-21T23:59:59Z', 0],
    ['2026-10-21', '2026-10-22T00:00:00Z', 1],
    ['2026-10-21', '2026-12-13T12:00:00Z', 53],
  ])('%s to %s is Day %s', (start, now, day) => expect(daysSince(start, Date.parse(now))).toBe(day));
});

import { describe, expect, it } from 'vitest';
import type { NumberedLevel } from './journey';
import { levelCardText, levelImagePath, HOME_IMAGE_PATH } from './shareImage';

const level = (over: Partial<NumberedLevel>): NumberedLevel =>
  ({ slug: 'x', title: 'The off-key Old MacDonald', type: 'boss', date: '2026-12-10', number: 15, day: 51, ...over }) as NumberedLevel;

describe('levelCardText', () => {
  it.each([
    [level({}), 530.87, 'LEVEL 15 · BOSS DEFEATED', 'Day 51 · $530.87 spent · newjourney.mynewwish.com'],
    [level({ type: 'cleared', number: 1, day: 0 }), 0, 'LEVEL 1 · CLEARED', 'Day 0 · $0.00 spent · newjourney.mynewwish.com'],
    [level({ type: 'trap', number: 17, day: 52 }), 1234.5, 'LEVEL 17 · TRAP', 'Day 52 · $1,234.50 spent · newjourney.mynewwish.com'],
    [level({ type: 'experiment', number: 13, day: 48, endDay: 51 }), 10, 'LEVEL 13 · EXPERIMENT', 'Day 48–51 · $10.00 spent · newjourney.mynewwish.com'],
  ])('%#: %s', (l, spent, kicker, footer) => {
    expect(levelCardText(l, spent)).toEqual({ kicker, title: 'The off-key Old MacDonald', footer });
  });
});

describe('image paths', () => {
  it('puts each level image under /og/levels and the home image at /og/home.png', () => {
    expect(levelImagePath('shipped-bear-bright')).toBe('/og/levels/shipped-bear-bright.png');
    expect(HOME_IMAGE_PATH).toBe('/og/home.png');
  });
});

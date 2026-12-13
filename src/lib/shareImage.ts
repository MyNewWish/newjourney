// Share images (spec Section 4): the text and paths of each 1200x630 card. Pure, no I/O.
import type { LevelType } from '../data/types';
import { dayLabel, usd } from './format';
import type { NumberedLevel } from './journey';
import { PRODUCTION } from './links';

export const HOME_IMAGE_PATH = '/og/home.png';
export const levelImagePath = (slug: string) => `/og/levels/${slug}.png`;

const DOMAIN = new URL(PRODUCTION).host;

// Game-style result for the kicker; goals are never numbered levels.
const RESULT: Record<Exclude<LevelType, 'goal'>, string> = {
  cleared: 'CLEARED',
  boss: 'BOSS DEFEATED',
  experiment: 'EXPERIMENT',
  trap: 'TRAP',
};

// Light tints of the type colors, readable on the dark card.
export const KICKER_COLOR: Record<Exclude<LevelType, 'goal'>, string> = {
  cleared: '#b4c6f7',
  boss: '#c9b8f2',
  experiment: '#8fd9cc',
  trap: '#f6b98a',
};

export interface CardText {
  kicker: string;
  title: string;
  footer: string;
}

// `spent` is the HUD total at build time.
export const levelCardText = (level: NumberedLevel, spent: number): CardText => ({
  kicker: `LEVEL ${level.number} · ${RESULT[level.type as Exclude<LevelType, 'goal'>]}`,
  title: level.title,
  footer: `Day ${dayLabel(level)} · ${usd(spent)} spent · ${DOMAIN}`,
});

export const homeCardText = (day: number, spent: number): CardText => ({
  kicker: 'NEW JOURNEY · CANHUA LI',
  title: 'Laid off from Microsoft. Building MyNewWish.',
  footer: `Day ${day} · ${usd(spent)} spent · ${DOMAIN}`,
});

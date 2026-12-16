// The home page's Shipped strip, built from Demos: a new game level shows up here with no other change.
import type { ImageMetadata } from 'astro';
import { demos } from './automatic';
import { GAMES_HUB } from '../lib/links';
import { shippedGames } from '../lib/shipped';
import bearBrightShot from '../assets/achievements/bearbright.jpg';
import billionaireRaceShot from '../assets/achievements/billionaire-race.jpg';

export const shipped = shippedGames(demos, GAMES_HUB);

// Optional screenshots by game URL; a game without one gets a plain title card.
export const screenshots: Record<string, ImageMetadata> = {
  'https://billionaire-race.mynewwish.com/': billionaireRaceShot,
  'https://bearbright.mynewwish.com/': bearBrightShot,
};

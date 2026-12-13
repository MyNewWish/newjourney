import type { Journey, NumberedLevel, World } from './journey';

export interface LevelNav {
  level: NumberedLevel;
  world: World;
  prev?: NumberedLevel; // older, number - 1
  next?: NumberedLevel; // newer, number + 1
}

export function levelNav({ levels, worlds }: Journey, slug: string): LevelNav {
  const i = levels.findIndex((l) => l.slug === slug); // newest first
  const world = worlds.find((w) => w.levels.some((l) => l.slug === slug));
  if (i < 0 || !world) throw new Error(`No numbered level "${slug}"`);
  return { level: levels[i], world, prev: levels[i + 1], next: levels[i - 1] };
}

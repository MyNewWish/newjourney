import type { Level, SiteSettings } from '../data/types';

export interface JourneyData {
  site: SiteSettings;
  levels: Level[];
}

export type NumberedLevel = Level & { number: number };

export interface Journey {
  day: number; // Day N at build time (start date is Day 0)
  goals: Level[];
  levels: NumberedLevel[]; // newest first
}

const DAY_MS = 86_400_000;

// Pure: no I/O, no clock reads. The caller passes the build date.
export function buildJourney({ site, levels }: JourneyData, buildDate: Date): Journey {
  const numbered = levels
    .filter((l) => l.type !== 'goal')
    // Array.prototype.sort is stable, so same-date ties keep data-file order.
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((l, i) => ({ ...l, number: i + 1 }));

  // shortcut: counts UTC calendar days, upgrade if a Pacific-time cutoff matters
  const day = Math.floor((buildDate.getTime() - Date.parse(site.startDate)) / DAY_MS);

  return {
    day,
    goals: levels.filter((l) => l.type === 'goal'),
    levels: numbered.reverse(),
  };
}

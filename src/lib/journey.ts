import type { Level, SiteSettings } from '../data/types';
import { groupLessons, type TopicLessons } from './lessons';

export interface JourneyData {
  site: Pick<SiteSettings, 'startDate' | 'worldBosses'>;
  levels: Level[];
}

export type NumberedLevel = Level & {
  number: number;
  day: number; // journey day of `date` (start date is Day 0)
  endDay?: number; // journey day of `endDate`
};

export interface World {
  id: string; // stable: '2026-11' for a month, '2026-w50' for an ISO week, '2026-w49-12' for its Dec part
  label: string; // 'November 2026' or 'Dec 7–13'
  days: { from: number; to: number }; // journey days, clipped to Day 0 and the build date
  levels: NumberedLevel[]; // newest first
  boss?: string;
  current: boolean;
}

export interface Journey {
  day: number; // Day N at build time
  goals: Level[];
  levels: NumberedLevel[]; // newest first
  worlds: World[]; // newest first
  topics: TopicLessons[]; // lessons by topic, fixed order
}

const DAY_MS = 86_400_000;
const MAX_LEVELS_PER_MONTH_WORLD = 6;
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Dates are handled as UTC epoch days.
// shortcut: counts UTC calendar days, upgrade if a Pacific-time cutoff matters
const epochDay = (iso: string) => Math.floor(Date.parse(iso) / DAY_MS);
const dateOf = (day: number) => new Date(day * DAY_MS);
const mondayOf = (day: number) => day - ((day + 3) % 7); // epoch day 0 was a Thursday

function isoWeekId(day: number): string {
  const thursday = mondayOf(day) + 3;
  const year = dateOf(thursday).getUTCFullYear();
  const week = Math.floor((thursday - Date.UTC(year, 0, 1) / DAY_MS) / 7) + 1;
  return `${year}-w${String(week).padStart(2, '0')}`;
}

// Pure: no I/O, no clock reads. The caller passes the build date.
export function buildJourney({ site, levels }: JourneyData, buildDate: Date): Journey {
  const startDay = epochDay(site.startDate);
  const buildDay = Math.floor(buildDate.getTime() / DAY_MS);

  const oldestFirst: NumberedLevel[] = levels
    .filter((l) => l.type !== 'goal')
    // Array.prototype.sort is stable, so same-date ties keep data-file order.
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((l, i) => ({
      ...l,
      number: i + 1,
      day: epochDay(l.date) - startDay,
      ...(l.endDate && { endDay: epochDay(l.endDate) - startDay }),
    }));

  const worlds: World[] = [];
  const addWorld = (id: string, label: string, first: number, last: number, members: NumberedLevel[]) =>
    worlds.push({
      id,
      label,
      days: { from: Math.max(first, startDay) - startDay, to: Math.min(last, buildDay) - startDay },
      levels: members.reverse(),
      boss: site.worldBosses?.[id],
      current: false,
    });

  for (const [month, members] of Map.groupBy(oldestFirst, (l) => l.date.slice(0, 7))) {
    const [year, m] = month.split('-').map(Number);
    const first = Date.UTC(year, m - 1, 1) / DAY_MS;
    const last = Date.UTC(year, m, 0) / DAY_MS;
    if (members.length <= MAX_LEVELS_PER_MONTH_WORLD) {
      addWorld(month, `${dateOf(first).toLocaleString('en-US', { month: 'long', timeZone: 'UTC' })} ${year}`, first, last, members);
      continue;
    }
    for (const [from, week] of Map.groupBy(members, (l) => Math.max(first, mondayOf(epochDay(l.date))))) {
      const to = Math.min(last, mondayOf(from) + 6);
      const [a, b] = [from, to].map((d) => dateOf(d).getUTCDate());
      // A week split across months is two Worlds: the part that starts mid-week gets the month as a suffix.
      const id = from === mondayOf(from) ? isoWeekId(from) : `${isoWeekId(from)}-${String(m).padStart(2, '0')}`;
      addWorld(id, `${SHORT_MONTHS[m - 1]} ${a === b ? a : `${a}–${b}`}`, from, to, week);
    }
  }

  worlds.reverse();
  if (worlds[0]) worlds[0].current = true;

  const newestFirst = [...oldestFirst].reverse();
  return {
    day: buildDay - startDay,
    goals: levels.filter((l) => l.type === 'goal'),
    levels: newestFirst,
    worlds,
    topics: groupLessons(newestFirst),
  };
}

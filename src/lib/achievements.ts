import type { Achievement } from '../data/types';
import { epochDay } from './days';
import { earnedLabel, monthDay, usd } from './format';
import type { NumberedLevel, World } from './journey';

// Automatic pickups (repos, videos), coins on the Timeline, and badges. Pure: no I/O, no clock reads.

export interface Repo {
  owner: string;
  name: string;
  url: string;
  createdAt: string; // ISO timestamp
  fork: boolean;
  private: boolean;
}

export interface Video {
  id: string;
  channel: string; // channel id
  title: string;
  url: string;
  published: string; // ISO timestamp
}

export interface Pickup {
  kind: 'repo' | 'video';
  date: string; // yyyy-mm-dd (UTC, like the journey model)
  title: string;
  url: string;
}

// The UI has no emoji, but fetched titles may: drop them with their joiners and variation selectors.
const plain = (title: string) =>
  title.replace(/[\p{Extended_Pictographic}‍️]/gu, '').replace(/\s+/g, ' ').trim();

// Newest first. Drops forks, private repos and anything before the start date.
export function collectPickups({ repos, videos }: { repos: Repo[]; videos: Video[] }, startDate: string): Pickup[] {
  const all: Pickup[] = [
    ...repos
      .filter((r) => !r.fork && !r.private)
      .map((r) => ({ kind: 'repo' as const, date: r.createdAt.slice(0, 10), title: r.name, url: r.url })),
    ...videos.map((v) => ({ kind: 'video' as const, date: new Date(v.published).toISOString().slice(0, 10), title: plain(v.title), url: v.url })),
  ];
  return all.filter((p) => p.date >= startDate).sort((a, b) => b.date.localeCompare(a.date));
}

export type RailEntry = { level: NumberedLevel } | { coin: Pickup };

// The World's levels with its pickups as coins between them, newest first.
// A coin on the same date as a level sits just below that level.
export function placeCoins(world: World, pickups: Pickup[], startDate: string): RailEntry[] {
  const day = (iso: string) => epochDay(iso) - epochDay(startDate);
  const coins = pickups.filter((p) => day(p.date) >= world.days.from && day(p.date) <= world.days.to);
  return [
    ...world.levels.map((level) => ({ date: level.date, rank: 0, entry: { level } })),
    ...coins.map((coin) => ({ date: coin.date, rank: 1, entry: { coin } })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date) || a.rank - b.rank)
    .map((x) => x.entry);
}

export interface Badge {
  mark: string;
  title: string;
  note: string; // earned: what earned it; locked: progress like '568 / 1,000'
  earned: boolean;
  url?: string;
  image?: ImageMetadata;
}

type Dated = { badge: Badge; on?: string }; // on: yyyy-mm-dd the badge was earned

const count = (n: number) => n.toLocaleString('en-US');

// Automatic badges come from the pickups and income; hand-entered ones from typed data.
// Earned badges first, newest first by the day each was earned (undated ones last); then locked ones in this order.
export function buildBadges({ pickups, achievements, earned }: { pickups: Pickup[]; achievements: Achievement[]; earned: number }): Badge[] {
  const counted = (kind: Pickup['kind'], target: number, mark: string, title: string): Dated => {
    const items = pickups.filter((p) => p.kind === kind);
    const first = items.at(-1); // pickups are newest first
    const done = items.length >= target;
    const on = done ? items[items.length - target].date : undefined; // the pickup that reached the target
    const note = !done
      ? `${items.length} / ${target}`
      : target === 1 && first
        ? `${first.title} · ${monthDay(first.date)}`
        : `${items.length} so far`;
    return { on, badge: { mark, title, note, earned: done } };
  };
  const firstDollar = earned >= 1;
  const all: Dated[] = [
    counted('repo', 1, '1', 'First repo'),
    counted('repo', 5, '5', '5 repos'),
    counted('video', 1, 'V', 'First video'),
    counted('video', 10, '10', '10 videos'),
    counted('video', 50, '50', '50 videos'),
    counted('video', 100, '100', '100 videos'),
    { badge: { mark: '$1', title: 'First dollar earned', note: firstDollar ? earnedLabel(earned) : `${usd(earned)} / $1`, earned: firstDollar } },
    ...achievements.map(({ mark, title, note, date, progress, url, image }) => ({
      on: date,
      badge: {
        mark,
        url,
        image,
        title,
        note: date
          ? [note, monthDay(date)].filter(Boolean).join(' · ')
          : progress
            ? `${count(progress.current)} / ${count(progress.target)}`
            : note,
        earned: !!date || (!!progress && progress.current >= progress.target),
      },
    })),
  ];
  // Array.sort is stable, so badges earned the same day keep their listed order.
  const earnedNewestFirst = all.filter((d) => d.badge.earned).sort((a, b) => (b.on ?? '').localeCompare(a.on ?? ''));
  return [...earnedNewestFirst, ...all.filter((d) => !d.badge.earned)].map((d) => d.badge);
}

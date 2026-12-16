import type { Level } from '../data/types';
import { OPENS_LABEL, monthDay } from './format';

// Level body helpers for the level page and card.

export type Block = { h2: string } | { p: string };

// shortcut: only "## " headings and plain paragraphs, upgrade to a markdown renderer when bodies use more syntax
export const bodyBlocks = (body: string): Block[] =>
  body
    .split(/\n(?=## )|\n\s*\n/)
    .flatMap((chunk) => {
      const [first, ...rest] = chunk.trim().split('\n');
      if (!first) return [];
      if (!first.startsWith('## ')) return [{ p: chunk.trim() }];
      const p = rest.join('\n').trim();
      return p ? [{ h2: first.slice(3) }, { p }] : [{ h2: first.slice(3) }];
    });

// Body blocks grouped under their "## " heading; text before the first heading has none.
export type Section = { h2?: string; ps: string[] };
export const bodySections = (body: string): Section[] =>
  bodyBlocks(body).reduce<Section[]>((out, b) => {
    if ('h2' in b) out.push({ h2: b.h2, ps: [] });
    else if (out.length) out[out.length - 1].ps.push(b.p);
    else out.push({ ps: [b.p] });
    return out;
  }, []);

const WORDS_PER_MINUTE = 200;
export const readingMinutes = (body: string) =>
  Math.max(1, Math.ceil(body.split(/\s+/).filter(Boolean).length / WORDS_PER_MINUTE));

export const videoStartLabel = (start = 0) => `${Math.floor(start / 60)}:${String(start % 60).padStart(2, '0')}`;

// Link buttons: the level's url first (labelled by what it opens), then its links. Private levels link nowhere.
export const levelLinks = (level: Pick<Level, 'opens' | 'url' | 'links' | 'private'>): { label: string; href: string }[] => {
  if (level.private) return [];
  const links = level.links ?? [];
  return level.url && !links.some((l) => l.href === level.url)
    ? [{ label: OPENS_LABEL[level.opens], href: level.url }, ...links]
    : links;
};

// "564 views as of Dec 13", from a "Views" stat
export function viewsNote(level: Pick<Level, 'stats'>): string | undefined {
  const views = level.stats?.find((s) => s.label === 'Views');
  return views && `${views.value} views as of ${monthDay(views.asOf)}`;
}

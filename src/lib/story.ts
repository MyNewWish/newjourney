import type { Level, Topic } from '../data/types';
import { OPENS_LABEL } from './format';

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

export const TOPIC_LABEL: Record<Topic, string> = {
  'ai-tools': 'AI tools',
  business: 'Starting a business',
  content: 'Content creation',
  'job-search': 'Job search',
  money: 'Money',
};

// "564 views as of Dec 13", from a "Views" stat
export function viewsNote(level: Pick<Level, 'stats'>): string | undefined {
  const views = level.stats?.find((s) => s.label === 'Views');
  return views && `${views.value} views as of ${new Date(views.asOf).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })}`;
}

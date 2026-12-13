import type { LevelType, Opens } from '../data/types';
import type { NumberedLevel } from './journey';

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export const monthDay = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

// 'Dec 12', 'Dec 8–11', or 'Nov 30 – Dec 2'
export function dateLabel({ date, endDate }: NumberedLevel): string {
  if (!endDate) return monthDay(date);
  return date.slice(0, 7) === endDate.slice(0, 7)
    ? `${monthDay(date)}–${new Date(endDate).getUTCDate()}`
    : `${monthDay(date)} – ${monthDay(endDate)}`;
}

export const dayLabel = ({ day, endDay }: NumberedLevel) => (endDay === undefined ? `${day}` : `${day}–${endDay}`);

const TYPE_LABEL: Record<LevelType, string> = { cleared: 'Cleared', boss: 'Boss', experiment: 'Experiment', trap: 'Trap', goal: 'Goal' };

// Badge text on tint; all pass 4.5:1 (spec Section 3). Colors follow dark mode (global.css).
export const TYPE_STYLE = Object.fromEntries(
  Object.entries(TYPE_LABEL).map(([type, label]) => [type, { label, fg: `var(--type-${type})`, bg: `var(--type-${type}-bg)` }]),
) as Record<LevelType, { label: string; fg: string; bg: string }>;

// '$0' for nothing, otherwise to the cent: '$1,234.50'.
export const usd = (n: number) =>
  n === 0 ? '$0' : `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// Earned reads the same everywhere (spec Section 6).
export const earnedLabel = (n: number) => `${usd(n)} — so far`;

// '−$94.82' or '−$25.00 · refund pending'; '' when the level cost nothing.
export const costLabel = (cost?: { amount: number; pendingRefund: number }) =>
  !cost?.amount ? '' : `−${usd(cost.amount)}${cost.pendingRefund ? ' · refund pending' : ''}`;

export const OPENS_LABEL: Record<Opens, string> = { card: 'Open card', game: 'Play game', link: 'Visit site' };

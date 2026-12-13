import type { LevelType, Opens } from '../data/types';
import type { NumberedLevel } from './journey';

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export const monthDay =(iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

// 'Dec 12', 'Dec 8–11', or 'Nov 30 – Dec 2'
export function dateLabel({ date, endDate }: NumberedLevel): string {
  if (!endDate) return monthDay(date);
  return date.slice(0, 7) === endDate.slice(0, 7)
    ? `${monthDay(date)}–${new Date(endDate).getUTCDate()}`
    : `${monthDay(date)} – ${monthDay(endDate)}`;
}

export const dayLabel = ({ day, endDay }: NumberedLevel) => (endDay === undefined ? `${day}` : `${day}–${endDay}`);

// Badge text on tint; all pass 4.5:1 (spec Section 3).
// Page colors that follow dark mode (global.css); TYPE_STYLE keeps the light hex for build-time images.
export const typeColor = (type: LevelType) => ({ fg: `var(--type-${type})`, bg: `var(--type-${type}-bg)` });

export const TYPE_STYLE: Record<LevelType, { label: string; fg: string; bg: string }> = {
  cleared: { label: 'Cleared', fg: '#2f5bd3', bg: '#e9eefc' },
  boss: { label: 'Boss', fg: '#6b3fc2', bg: '#f0eafc' },
  experiment: { label: 'Experiment', fg: '#0f766e', bg: '#e2f3f0' },
  trap: { label: 'Trap', fg: '#b54708', bg: '#fdefe3' },
  goal: { label: 'Goal', fg: '#5d6170', bg: '#f3f1ec' },
};

export const usd = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// '−$94.82' or '−$25.00 · refund pending'; '' when the level cost nothing.
export const costLabel = (cost?: { amount: number; pendingRefund: number }) =>
  !cost?.amount ? '' : `−${usd(cost.amount)}${cost.pendingRefund ? ' · refund pending' : ''}`;

export const OPENS_LABEL: Record<Opens, string> = { card: 'Open card', game: 'Play game', link: 'Visit site' };

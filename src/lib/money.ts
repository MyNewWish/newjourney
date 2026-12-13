import type { Category, Charge, Income } from '../data/types';
import type { World } from './journey';

export interface Cost {
  amount: number; // dollars, to the cent; refunded charges left out
  pendingRefund: number; // part of `amount` still waiting on a refund
}

export interface Money {
  spent: Cost;
  earned: number;
  categories: { category: Category; label: string; amount: number }[]; // largest first
  levels: Record<string, Cost>; // by level slug
  worlds: Record<string, Cost>; // by World id
}

export const CATEGORY_LABEL: Record<Category, string> = {
  'ai-tools': 'AI tools',
  'company-legal': 'Company & legal',
  'domain-web': 'Domain & web',
  publishing: 'Publishing & stores',
  traps: 'Traps',
};

const DAY_MS = 86_400_000;

// Sums in whole cents so totals are exact. Recurring hints are never expanded.
function total(entries: Income[]): Cost {
  let cents = 0;
  let pending = 0;
  for (const e of entries) {
    if (e.status === 'refunded') continue;
    const c = Math.round(e.amount * 100);
    cents += c;
    if (e.status === 'refund-pending') pending += c;
  }
  return { amount: cents / 100, pendingRefund: pending / 100 };
}

const totals = <K extends string>(groups: Map<K | undefined, Charge[]>) => {
  const out = {} as Record<K, Cost>;
  for (const [key, entries] of groups) if (key !== undefined) out[key] = total(entries);
  return out;
};

// Pure: no I/O, no clock reads.
export function buildMoney(
  { startDate, ledger, income }: { startDate: string; ledger: Charge[]; income: Income[] },
  { worlds }: { worlds: Pick<World, 'id' | 'days'>[] },
): Money {
  const dayOf = (iso: string) => (Date.parse(iso) - Date.parse(startDate)) / DAY_MS;
  const counted = ledger.filter((c) => c.status !== 'refunded');
  return {
    spent: total(ledger),
    earned: total(income).amount,
    categories: [...Map.groupBy(counted, (c) => c.category)]
      .map(([category, entries]) => ({ category, label: CATEGORY_LABEL[category], amount: total(entries).amount }))
      .sort((a, b) => b.amount - a.amount),
    levels: totals(Map.groupBy(ledger, (c) => c.level)),
    worlds: totals(Map.groupBy(ledger, (c) => worlds.find((w) => w.days.from <= dayOf(c.date) && dayOf(c.date) <= w.days.to)?.id)),
  };
}

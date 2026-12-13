import { describe, expect, it } from 'vitest';
import { buildMoney } from './money';
import { buildJourney } from './journey';
import type { Charge } from '../data/types';
import { ledger } from '../data/ledger';
import { levels } from '../data/levels';
import { site } from '../data/site';

const startDate = '2026-10-21';
const noWorlds = { worlds: [] };
const charge = (amount: number, extra: Partial<Charge> = {}): Charge => ({
  date: '2026-11-01', item: 'x', amount, category: 'ai-tools', ...extra,
});

describe('buildMoney spent', () => {
  it.each([
    { name: 'sums to the cent', ledger: [charge(0.1), charge(0.2)], amount: 0.3, pendingRefund: 0 },
    { name: 'refunded charges are left out', ledger: [charge(10), charge(5, { status: 'refunded' })], amount: 10, pendingRefund: 0 },
    { name: 'pending refunds stay in and are reported', ledger: [charge(10), charge(25, { status: 'refund-pending' })], amount: 35, pendingRefund: 25 },
    { name: 'refund-denied charges stay in', ledger: [charge(10, { status: 'refund-denied' })], amount: 10, pendingRefund: 0 },
    { name: 'recurring hints are never added', ledger: [charge(20, { recurring: { every: 'month', next: '2026-12-01' } })], amount: 20, pendingRefund: 0 },
  ])('$name', ({ ledger, amount, pendingRefund }) => {
    expect(buildMoney({ startDate, ledger, income: [] }, noWorlds).spent).toEqual({ amount, pendingRefund });
  });
});

describe('buildMoney earned', () => {
  it.each([
    { name: 'is $0 with no income', income: [], ledger: [charge(10)], earned: 0 },
    { name: 'sums income only, to the cent', income: [{ date: '2026-12-01', item: 'ad revenue', amount: 1.15 }, { date: '2026-12-02', item: 'gig', amount: 2.2 }], ledger: [charge(10)], earned: 3.35 },
  ])('$name', ({ income, ledger, earned }) => {
    expect(buildMoney({ startDate, ledger, income }, noWorlds).earned).toBe(earned);
  });
});

describe('buildMoney cost breakdowns', () => {
  it('groups by category, largest first, with labels', () => {
    const money = buildMoney(
      { startDate, ledger: [charge(5, { category: 'traps' }), charge(7, { category: 'domain-web' }), charge(1, { category: 'traps', status: 'refunded' })], income: [] },
      noWorlds,
    );
    expect(money.categories).toEqual([
      { category: 'domain-web', label: 'Domain & web', amount: 7 },
      { category: 'traps', label: 'Traps', amount: 5 },
    ]);
  });

  it('groups by level slug, with the pending refund', () => {
    const money = buildMoney(
      { startDate, ledger: [charge(5, { level: 'a' }), charge(25, { level: 'a', status: 'refund-pending' }), charge(9)], income: [] },
      noWorlds,
    );
    expect(money.levels).toEqual({ a: { amount: 30, pendingRefund: 25 } });
  });

  it('groups by the World whose days hold the charge date', () => {
    const worlds = [
      { id: 'w2', days: { from: 10, to: 19 } },
      { id: 'w1', days: { from: 0, to: 9 } },
    ];
    const money = buildMoney(
      { startDate, ledger: [charge(1, { date: '2026-10-21' }), charge(2, { date: '2026-10-30' }), charge(4, { date: '2026-10-31' })], income: [] },
      { worlds },
    );
    expect(money.worlds).toEqual({ w1: { amount: 3, pendingRefund: 0 }, w2: { amount: 4, pendingRefund: 0 } });
  });
});

describe('seed ledger regression', () => {
  const journey = buildJourney({ site, levels }, new Date('2026-12-13T12:00:00Z'));
  const money = buildMoney({ startDate: site.startDate, ledger, income: [] }, journey);

  it('spends $530.87 including the $25 pending refund', () => {
    expect(money.spent).toEqual({ amount: 530.87, pendingRefund: 25 });
  });

  it('has the category totals', () => {
    expect(money.categories.map((c) => [c.label, c.amount])).toEqual([
      ['Company & legal', 282.37],
      ['AI tools', 138.94],
      ['Domain & web', 59.56],
      ['Publishing & stores', 25],
      ['Traps', 25],
    ]);
  });

  it('has the World totals', () => {
    expect(journey.worlds.map((w) => [w.label, money.worlds[w.id]?.amount])).toEqual([
      ['Dec 7–13', 50],
      ['Dec 1–6', 94.82],
      ['November 2026', 363.99],
      ['October 2026', 22.06],
    ]);
  });

  it('links every charge level to a real level', () => {
    const slugs = new Set(levels.map((l) => l.slug));
    expect(Object.keys(money.levels).filter((s) => !slugs.has(s))).toEqual([]);
  });
});

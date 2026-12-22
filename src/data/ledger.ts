import type { Charge } from './types';

// Actual charges, to the cent (spec Section 11).
export const ledger: Charge[] = [
  { date: '2026-10-24', item: 'Claude Pro, month 1', amount: 22.06, category: 'ai-tools', level: 'enrolled-in-claude-pro' },
  { date: '2026-11-09', item: 'Washington LLC registration', amount: 200.0, category: 'company-legal', level: 'filed-mynewwish-llc' },
  {
    date: '2026-11-11',
    item: 'mynewwish.com domain (Squarespace, 3-year registration)',
    amount: 59.56,
    category: 'domain-web',
    level: 'claimed-mynewwish-com',
    recurring: { every: 'year', next: '2029-11-11' }, // paid for 3 years: next charge Nov 2029
  },
  { date: '2026-11-18', item: 'WA Department of Revenue', amount: 82.37, category: 'company-legal', level: 'business-license-and-github-org' },
  { date: '2026-11-24', item: 'Claude Pro, month 2', amount: 22.06, category: 'ai-tools' },
  { date: '2026-12-03', item: 'Claude Max upgrade', amount: 94.82, category: 'ai-tools', level: 'upgraded-to-claude-max', recurring: { every: 'month' } },
  { date: '2026-12-12', item: 'Google Play Console account', amount: 25.0, category: 'publishing', level: 'shipped-bear-bright' },
  {
    date: '2026-12-12',
    item: "Google developer account (not needed; Gemini's advice)",
    amount: 25.0,
    category: 'traps',
    level: 'gemini-sent-me-to-the-wrong-google-console',
    status: 'refunded', // Google refunded it on 2026-12-17
  },
  { date: '2026-12-22', item: 'Mac mini, 24 GB (Best Buy)', amount: 1314.26, category: 'hardware', level: 'bought-a-mac-mini' },
];

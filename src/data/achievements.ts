import { channels } from './channels';
import type { Achievement } from './types';

// Hand-entered achievements. Add `date` when one is earned.
export const achievements: Achievement[] = [
  { mark: 'LLC', title: 'Company founded', note: 'MyNewWish LLC', date: '2026-11-09' },
  { mark: '.com', title: 'Domain claimed', note: 'mynewwish.com', date: '2026-11-11' },
  { mark: 'OK', title: 'Licensed', note: 'WA Dept. of Revenue', date: '2026-11-18' },
  { mark: 'G', title: 'Game shipped', note: 'Bear Bright', date: '2026-12-12' },
  {
    mark: '1K',
    title: '1,000 subscribers',
    note: 'On one YouTube channel',
    progress: { current: Math.max(...channels.map((c) => c.subscribers)), target: 1000 },
  },
  { mark: 'P', title: 'On Google Play', note: 'Build ready' },
];

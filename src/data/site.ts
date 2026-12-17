import type { SiteSettings } from './types';

export const site: SiteSettings = {
  startDate: '2026-10-21',
  worldBosses: {
    '2026-w50': 'the off-key Old MacDonald',
  },
  inProgress: 'Job hunting for AI engineer roles. Getting 12 Android testers for Bear Bright on Google Play through TheClosedTest. Studying how to post blogs and videos to many platforms at once, with something lighter than Postiz.',
  inProgressLink: {
    text: 'Bear Bright on Google Play',
    href: 'https://play.google.com/store/apps/details?id=com.mynewwish.bearbright',
  },
  startingInventory: [
    { name: 'RTX 4080 GPU', note: 'Powers my video creation and YouTube channels' },
    { name: 'Doodle Family Sing-Along', note: 'Ink style · 194 subscribers' },
    { name: "Kids' Bedtime Picture Book Stories", note: 'Crayon style · 568 subscribers' },
    { name: 'OpenMontage pipeline', note: 'Turns stories into videos' },
  ],
};

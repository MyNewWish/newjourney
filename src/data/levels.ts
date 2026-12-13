import type { Level } from './types';

// Hand-written story. Order matters only for levels on the same date (earlier entry = lower number).
// Draft text: Canhua edits for voice before launch.
export const levels: Level[] = [
  {
    slug: 'laid-off-from-microsoft',
    date: '2026-10-21',
    title: 'Laid off from Microsoft',
    type: 'cleared',
    opens: 'card',
    summary: 'My last day at Microsoft. Day 0 of a new journey.',
    body: `October 21, 2026 was my last day at Microsoft. I was laid off.

I decided to do two things at once: look for my next AI engineer role, and build something of my own, MyNewWish LLC. This site is the record of both, with real dates, real costs and real mistakes.

If you are going through a layoff too, I hope something here is useful to you.`,
    seo: {
      title: 'Laid Off from Microsoft: Day 0 of a Real Restart',
      description: 'My last day at Microsoft, and why I decided to job hunt and start a business at the same time.',
      keyphrase: 'laid off from Microsoft',
    },
  },
  {
    slug: 'enrolled-in-claude-pro',
    date: '2026-10-24',
    title: 'Enrolled in Claude Pro',
    type: 'cleared',
    opens: 'card',
    summary: 'My first spend after the layoff: $22.06 for an AI coding partner.',
    body: `Three days in, I paid for Claude Pro: $22.06 for the first month.

It was the first money I spent on the new journey, and it set the pattern for everything after it: use AI tools to build faster than I could alone, and keep track of every dollar.`,
    lessons: [{ text: 'Pay for the tool that multiplies your time, and track it from day one.', topic: 'ai-tools' }],
    seo: {
      title: 'Enrolled in Claude Pro: My First Spend After a Layoff',
      description: 'Why the first $22.06 I spent after being laid off went to an AI coding assistant.',
      keyphrase: 'AI tools after layoff',
    },
  },
];

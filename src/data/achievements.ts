import { channels } from './channels';
import type { Achievement } from './types';
import bearBrightShot from '../assets/achievements/bearbright.jpg';
import newJourneyShot from '../assets/achievements/newjourney.jpg';
import sayReadyShot from '../assets/achievements/sayready.jpg';

// Hand-entered achievements. Add `date` when one is earned.
export const achievements: Achievement[] = [
  { mark: 'LLC', title: 'Company founded', note: 'MyNewWish LLC', date: '2026-11-09' },
  { mark: '.com', title: 'Domain claimed', note: 'mynewwish.com', date: '2026-11-11' },
  { mark: 'OK', title: 'Licensed', note: 'WA Dept. of Revenue', date: '2026-11-18' },
  { mark: 'G', title: 'Game shipped', note: 'Bear Bright', date: '2026-12-12' },
  {
    mark: 'Play',
    title: 'Game live on the web',
    note: 'bearbright.mynewwish.com',
    date: '2026-12-12',
    url: 'https://bearbright.mynewwish.com/',
    image: bearBrightShot,
  },
  {
    mark: 'Web',
    title: 'Sites live',
    note: 'mynewwish.com + newjourney.mynewwish.com',
    date: '2026-12-13',
    url: 'https://newjourney.mynewwish.com/',
    image: newJourneyShot,
  },
  {
    mark: 'Post',
    title: 'Own tool in daily use',
    note: 'Fanout: deployed, and posts my social updates',
    date: '2026-12-17',
    url: 'https://github.com/MyNewWish/fanout',
  },
  {
    mark: 'MCP',
    title: 'MCP server released',
    note: 'yt-mcp: Claude uploads to YouTube',
    date: '2026-12-19',
    url: 'https://github.com/MyNewWish/yt-mcp',
  },
  {
    mark: 'AI',
    title: 'Secure AI workbench',
    note: 'Isolated agents, connected through MCP',
    date: '2026-12-19',
    url: 'https://newjourney.mynewwish.com/workbench/',
  },
  {
    mark: 'Note',
    title: 'Cloud MCP server released',
    note: 'wishbox-mcp: notes between AI sessions',
    date: '2026-12-19',
    url: 'https://github.com/MyNewWish/wishbox-mcp',
  },
  {
    mark: 'iOS',
    title: 'First iOS app',
    note: 'SayReady: native AI on iOS and Android, in internal testing',
    date: '2026-12-31',
    url: 'https://newjourney.mynewwish.com/levels/sayready-in-internal-testing/',
    image: sayReadyShot,
  },
  {
    mark: '1K',
    title: '1,000 subscribers',
    note: 'On one YouTube channel',
    progress: { current: Math.max(...channels.map((c) => c.subscribers)), target: 1000 },
  },
  { mark: 'P', title: 'On Google Play', note: 'Waiting for a D-U-N-S number' },
];

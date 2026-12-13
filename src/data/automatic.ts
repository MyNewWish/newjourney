// Repos and videos fetched at build time, with the committed snapshot in src/data/cache/ as fallback.
// Set NEWJOURNEY_OFFLINE=1 to skip the network and build from the snapshot (tests do this).
import { buildBadges, collectPickups, type Repo, type Video } from '../lib/achievements';
import { fetchRepos, fetchVideos, withSnapshot } from '../lib/fetchers';
import { achievements } from './achievements';
import { channels } from './channels';
import { site } from './site';

const OWNERS = ['MyNewWish', 'licanhuadev'];
const offline = !!process.env.NEWJOURNEY_OFFLINE;
const cache = (file: string) => `${process.cwd()}/src/data/cache/${file}`;

export const repos: Repo[] = await withSnapshot<Repo>(
  cache('github.json'),
  async () => (await Promise.all(OWNERS.map(fetchRepos))).flat(),
  offline,
);

// The feed only has the latest ~15 videos per channel, so keep older ones from the snapshot to keep counting.
export const videos: Video[] = await withSnapshot<Video>(
  cache('youtube.json'),
  async (previous) => {
    const fresh = (await Promise.all(channels.map((c) => fetchVideos(c.id)))).flat();
    const ids = new Set(fresh.map((v) => v.id));
    return [...fresh, ...previous.filter((v) => !ids.has(v.id))].sort((a, b) => b.published.localeCompare(a.published));
  },
  offline,
);

export const pickups = collectPickups({ repos, videos }, site.startDate);
// shortcut: income is $0 until the income data from the HUD ticket (#4) lands, then pass its total here
export const badges = buildBadges({ pickups, achievements, earned: 0 });
export const earnedBadges = badges.filter((b) => b.earned).length;

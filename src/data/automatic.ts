// Repos and videos fetched at build time, with the committed snapshot in src/data/cache/ as fallback.
// Set NEWJOURNEY_OFFLINE=1 to skip the network and build from the snapshot (tests do this).
import { buildBadges, collectPickups, type Repo, type Video } from '../lib/achievements';
import { buildDemos } from '../lib/demos';
import { levels } from './levels';
import { fetchRepos, fetchVideos, withSnapshot } from '../lib/fetchers';
import { achievements } from './achievements';
import { money } from './built';
import { channels } from './channels';
import { site } from './site';

const OWNERS = ['MyNewWish', 'licanhuadev'];
// Repos never shown as pickups. "wishbox" is a stale name: the repo is wishbox-mcp.
const HIDDEN_REPOS = new Set(['MyNewWish/wishbox']);
const offline = !!process.env.NEWJOURNEY_OFFLINE;
const cache = (file: string) => `${process.cwd()}/src/data/cache/${file}`;

export const repos: Repo[] = (
  await withSnapshot<Repo>(cache('github.json'), async () => (await Promise.all(OWNERS.map(fetchRepos))).flat(), offline)
).filter((r) => !HIDDEN_REPOS.has(`${r.owner}/${r.name}`));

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
export const badges = buildBadges({ pickups, achievements, earned: money.earned });
export const earnedBadges = badges.filter((b) => b.earned).length;
export const demos = buildDemos({ startDate: site.startDate, levels, repos, channels });

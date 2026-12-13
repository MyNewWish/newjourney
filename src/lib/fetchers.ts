// Thin build-time adapters: GitHub's unauthenticated REST API and YouTube channel RSS feeds.
// Parsing is pure and tested against saved responses; fetching falls back to a committed snapshot.
import { readFileSync, writeFileSync } from 'node:fs';
import type { Repo, Video } from './achievements';

interface GitHubRepo {
  name: string;
  html_url: string;
  created_at: string;
  fork: boolean;
  private: boolean;
  owner: { login: string };
}

export const parseRepos = (json: unknown): Repo[] =>
  (json as GitHubRepo[]).map((r) => ({
    owner: r.owner.login,
    name: r.name,
    url: r.html_url,
    createdAt: r.created_at,
    fork: r.fork,
    private: r.private,
  }));

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const decode = (s: string) =>
  s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e: string) =>
    e[0] === '#' ? String.fromCodePoint(Number(e[1] === 'x' ? `0${e.slice(1)}` : e.slice(1))) : (ENTITIES[e] ?? m),
  );
const tag = (xml: string, re: RegExp) => decode(xml.match(re)?.[1] ?? '');

// shortcut: regex over the feed's fixed Atom shape, upgrade to an XML parser if YouTube changes the format
export const parseVideoFeed = (xml: string): Video[] =>
  [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
    id: tag(e, /<yt:videoId>([^<]*)</),
    channel: tag(e, /<yt:channelId>([^<]*)</),
    title: tag(e, /<title>([^<]*)</),
    url: tag(e, /<link rel="alternate" href="([^"]*)"/),
    published: tag(e, /<published>([^<]*)</),
  }));

async function get(url: string, accept: string): Promise<Response> {
  // Public, unauthenticated requests only: no tokens are ever sent.
  const res = await fetch(url, { headers: { accept, 'user-agent': 'newjourney-build' }, signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`); // includes GitHub's 403/429 rate limit
  return res;
}

// shortcut: first 100 repos per owner, add paging past 100
export const fetchRepos = async (owner: string) =>
  parseRepos(await (await get(`https://api.github.com/users/${owner}/repos?per_page=100&type=owner`, 'application/vnd.github+json')).json());

export const fetchVideos = async (channelId: string) =>
  parseVideoFeed(await (await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, 'application/atom+xml')).text());

const readSnapshot = <T>(path: string): T[] => {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    return [];
  }
};

// Fresh data on success (saved as the new snapshot), the last snapshot on any failure. Never throws.
export async function withSnapshot<T>(path: string, fetchAll: (previous: T[]) => Promise<T[]>, offline: boolean): Promise<T[]> {
  const previous = readSnapshot<T>(path);
  if (offline) return previous;
  let fresh: T[];
  try {
    fresh = await fetchAll(previous);
  } catch (error) {
    console.warn(`[automatic] using snapshot ${path}: ${(error as Error).message}`);
    return previous;
  }
  try {
    writeFileSync(path, `${JSON.stringify(fresh, null, 2)}\n`);
  } catch (error) {
    console.warn(`[automatic] could not save snapshot ${path}: ${(error as Error).message}`);
  }
  return fresh;
}

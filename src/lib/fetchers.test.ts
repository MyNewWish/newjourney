import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parseRepos, parseVideoFeed, withSnapshot } from './fetchers';

const fixture = (name: string) => readFileSync(new URL(`./__fixtures__/${name}`, import.meta.url), 'utf8');

describe('parseRepos', () => {
  it('reads a saved GitHub REST response', () => {
    const repos = parseRepos(JSON.parse(fixture('github-repos.json')));
    expect(repos).toHaveLength(4);
    expect(repos).toContainEqual({
      owner: 'MyNewWish',
      name: 'hackerrank',
      url: 'https://github.com/MyNewWish/hackerrank',
      createdAt: '2026-11-16T23:44:01Z',
      fork: false,
      private: false,
    });
  });
});

describe('parseVideoFeed', () => {
  it('reads a saved YouTube RSS feed, one video per entry', () => {
    expect(parseVideoFeed(fixture('youtube-feed.xml'))).toEqual([
      {
        id: 'ZuHsStoXoeo',
        channel: 'UCCud0I7c6AQeJiM5qVUMjUw',
        title: 'MCP Explained: Why It Matters for Production Agents (AI Engineer Interview)',
        url: 'https://www.youtube.com/watch?v=ZuHsStoXoeo',
        published: '2026-12-10T02:49:47+00:00',
      },
      {
        id: 'TckCDiyJIS4',
        channel: 'UCCud0I7c6AQeJiM5qVUMjUw',
        title: 'Serve Your ComfyUI Workflows as an OpenAI API + MCP Tools | comfy-gateway',
        url: 'https://www.youtube.com/watch?v=TckCDiyJIS4',
        published: '2026-12-07T23:56:32+00:00',
      },
    ]);
  });

  it('decodes XML entities in titles', () => {
    const xml = '<feed><entry><title>Tom &amp; Jerry&#39;s &quot;Song&quot;</title></entry></feed>';
    expect(parseVideoFeed(xml)[0].title).toBe('Tom & Jerry\'s "Song"');
  });
});

describe('withSnapshot', () => {
  const snapshot = (data: unknown) => {
    const path = join(mkdtempSync(join(tmpdir(), 'snap-')), 'cache.json');
    writeFileSync(path, JSON.stringify(data));
    return path;
  };

  it('saves fresh data as the new snapshot', async () => {
    const path = snapshot(['old']);
    expect(await withSnapshot(path, async () => ['new'], false)).toEqual(['new']);
    expect(JSON.parse(readFileSync(path, 'utf8'))).toEqual(['new']);
  });

  it('falls back to the snapshot when the fetch fails, for example on a rate limit', async () => {
    const path = snapshot(['old']);
    const failing = async (): Promise<string[]> => {
      throw new Error('HTTP 403');
    };
    expect(await withSnapshot(path, failing, false)).toEqual(['old']);
    expect(JSON.parse(readFileSync(path, 'utf8'))).toEqual(['old']);
  });

  it('uses the snapshot without fetching when offline', async () => {
    let called = false;
    const path = snapshot(['old']);
    expect(await withSnapshot(path, async () => ((called = true), ['new']), true)).toEqual(['old']);
    expect(called).toBe(false);
  });
});

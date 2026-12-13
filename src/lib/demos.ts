import type { Channel, Level } from "../data/types";
import type { Repo } from "./achievements";

// Public demos since Day 0 (games, sites, channels, repos), newest first. Pure: no I/O, no clock reads.

export type DemoKind = "game" | "site" | "channel" | "repo";
type Link = { label: string; href: string };

export interface Demo {
  date: string; // yyyy-mm-dd
  kind: DemoKind;
  name: string;
  description: string;
  url: string;
  links: Link[]; // extra links, for example itch.io or Source
}

const CHANNEL = "YouTube channel";
const isPublicUrl = (url?: string): url is string =>
  !!url && /^https:\/\//.test(url);

const kindOf = (level: Level, url: string): DemoKind => {
  if (level.opens === "game") return "game";
  const host = new URL(url).hostname;
  if (host.endsWith("youtube.com")) return "channel";
  if (host === "github.com") return "repo";
  return "site";
};

export function buildDemos(input: {
  startDate: string;
  levels: Level[];
  repos: Repo[];
  channels: Channel[];
}): Demo[] {
  const fromLevels: Demo[] = input.levels
    .filter(
      (l) =>
        l.type !== "goal" &&
        l.opens !== "card" &&
        !l.private &&
        isPublicUrl(l.url),
    )
    .map((l) => {
      const kind = kindOf(l, l.url!);
      // No YouTube details (spec #15): a channel's level summary can carry video and subscriber counts.
      return {
        date: l.date,
        kind,
        name: l.title,
        description: kind === "channel" ? CHANNEL : l.summary,
        url: l.url!,
        links: (l.links ?? []).filter((k) => k.href !== l.url),
      };
    });

  // A repo or channel a level already points at is part of that level's entry, not a second one.
  const covered = new Set(
    fromLevels.flatMap((d) => [d.url, ...d.links.map((k) => k.href)]),
  );

  const fromRepos: Demo[] = input.repos
    .filter((r) => !r.fork && !r.private && !covered.has(r.url))
    .map((r) => ({
      date: r.createdAt.slice(0, 10),
      kind: "repo",
      name: r.name,
      description: `Open source on GitHub · ${r.owner}`,
      url: r.url,
      links: [],
    }));

  const fromChannels: Demo[] = input.channels
    .filter((c) => !covered.has(c.url))
    .map((c) => ({
      date: c.started,
      kind: "channel",
      name: c.name,
      description: CHANNEL,
      url: c.url,
      links: [],
    }));

  return (
    [...fromLevels, ...fromRepos, ...fromChannels]
      .filter((d) => d.date >= input.startDate)
      // Stable sort, oldest first, then reversed: same-date ties put the later data-file entry first.
      .sort((a, b) => a.date.localeCompare(b.date))
      .reverse()
  );
}

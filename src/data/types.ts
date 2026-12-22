export type LevelType = 'cleared' | 'boss' | 'experiment' | 'trap' | 'goal';
export type Opens = 'card' | 'game' | 'link';
export type Topic = 'ai-tools' | 'business' | 'content' | 'job-search' | 'money';

export interface Level {
  slug: string; // permanent URL, never change
  date: string; // ISO yyyy-mm-dd
  endDate?: string;
  title: string;
  type: LevelType;
  opens: Opens;
  summary: string;
  body: string; // markdown
  url?: string;
  links?: { label: string; href: string }[];
  video?: { id: string; start?: number };
  experiment?: { hypothesis: string; a: string; b: string; result: string };
  goal?: { progress?: number; target?: number; unit?: string };
  lessons?: { text: string; topic: Topic; note?: string }[];
  stats?: { label: string; value: string; asOf: string }[];
  private?: boolean;
  seo: { title: string; description: string; keyphrase: string };
}

export interface SiteSettings {
  startDate: string; // Day 0, ISO yyyy-mm-dd
  worldBosses?: Record<string, string>; // World id -> hand-named "Boss:" line
  inProgress: string; // the "In progress · Day N" strip
  inProgressLink?: { text: string; href: string }; // links the first occurrence of `text` inside inProgress
  startingInventory: { name: string; note: string }[]; // owned before Day 0, $0 counted
}

export type Category = 'ai-tools' | 'company-legal' | 'domain-web' | 'publishing' | 'hardware' | 'traps';

// Income uses the same shape as a charge, without a category.
export interface Income {
  date: string; // ISO yyyy-mm-dd
  item: string;
  amount: number; // dollars, to the cent
  level?: string; // slug
  status?: 'paid' | 'disputed' | 'refunded' | 'refund-denied'; // missing means paid
  recurring?: { every: 'month' | 'year'; next?: string }; // hint only, never added to totals
}

export interface Charge extends Income {
  category: Category;
}

// Hand-entered achievement: earned once it has a date (or its progress reaches the target).
export interface Achievement {
  mark: string; // short text on the badge disc, e.g. 'LLC'
  title: string;
  note: string;
  date?: string; // ISO yyyy-mm-dd when earned
  progress?: { current: number; target: number };
  url?: string; // where the badge links, e.g. the live site
  image?: ImageMetadata; // screenshot shown on the badge, imported from src/assets
}

// YouTube channel. Subscriber counts are typed by hand: the RSS feed does not include them.
export interface Channel {
  id: string; // 'UC...' channel id, used for the RSS feed
  name: string;
  url: string;
  subscribers: number;
  asOf: string; // ISO yyyy-mm-dd
  started: string; // ISO yyyy-mm-dd, the channel's public "Joined" date on YouTube; orders it in Demos
}

// Career profile in the JSON Resume shape (jsonresume.org/schema). There is deliberately no email or phone:
// an object literal with either key fails the type check, and the built-site test guards the outputs too.
export interface Profile {
  basics: {
    name: string;
    label: string;
    summary: string;
    location: { city: string; region: string; countryCode: string };
    profiles: { network: string; username: string; url: string }[];
  };
  work: { name: string; position: string; url?: string; location?: string; startDate: string; endDate?: string; summary?: string; highlights: string[]; keywords?: string[] }[];
  // The career map's islands, newest first. world: 0 Before Microsoft, 1 Windows, 2 Full stack, 3 AI agents, 4 AI studio.
  projects: { name: string; description: string; url?: string; startDate?: string; endDate?: string; keywords: string[]; world: 0 | 1 | 2 | 3 | 4; current?: boolean; links?: { label: string; href: string }[] }[];
  skills: { name: string; keywords: string[] }[];
  education: { institution: string; studyType: string; area: string }[];
  awards: { title: string; awarder: string; summary?: string }[];
  // Page-only extras (not JSON Resume fields): the hero line, the impact stats and the Selected work cards.
  headline: string;
  impact: { value: string; label: string; url?: string }[];
  highlights: { title: string; context: string; tags: string[]; body: string; result: string; url?: string; urlLabel?: string }[];
}

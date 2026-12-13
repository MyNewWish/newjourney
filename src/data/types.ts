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
  inProgress: string; // the "In progress ¡¤ Day N" strip
  startingInventory: { name: string; note: string }[]; // owned before Day 0, $0 counted
}

export type Category = 'ai-tools' | 'company-legal' | 'domain-web' | 'publishing' | 'traps';

// Income uses the same shape as a charge, without a category.
export interface Income {
  date: string; // ISO yyyy-mm-dd
  item: string;
  amount: number; // dollars, to the cent
  level?: string; // slug
  status?: 'paid' | 'refund-pending' | 'refunded' | 'refund-denied'; // missing means paid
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
}

// YouTube channel. Subscriber counts are typed by hand: the RSS feed does not include them.
export interface Channel {
  id: string; // 'UC...' channel id, used for the RSS feed
  name: string;
  url: string;
  subscribers: number;
  asOf: string; // ISO yyyy-mm-dd
}

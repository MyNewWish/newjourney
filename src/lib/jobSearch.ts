// The job search log: dated reports of applications and replies. Pure: no I/O, no clock reads.
// The data is append-only. A new weekly report goes at the end of src/data/job-search.json,
// and reports already published are never edited: a late reply counts in the report of the week it arrived.

const ISO = /^\d{4}-\d{2}-\d{2}$/;

// Applications I sent, and what came of them in the same period.
export interface ApplicationsEntry {
  channel: 'applications';
  from: string; // yyyy-mm-dd, inclusive
  to: string; // yyyy-mm-dd, inclusive
  applied: number;
  hrScreens: number;
  assessments: number; // online assessments
  devInterviews: number;
  ctoInterviews: number;
  offers: number;
  rejections: number; // rejection emails received
}

// People who reached out to me, after the site launch and the LinkedIn post.
export interface InboundEntry {
  channel: 'inbound';
  from: string;
  to: string;
  messages: number; // messages from HR and CTOs
  hrScreens: number;
  nextSteps: number; // anything past the HR screen
}

export type Entry = ApplicationsEntry | InboundEntry;

export interface Report {
  date: string; // yyyy-mm-dd the report was written
  note?: string;
  entries: Entry[];
}

const COUNTS: Record<Entry['channel'], string[]> = {
  applications: ['applied', 'hrScreens', 'assessments', 'devInterviews', 'ctoInterviews', 'offers', 'rejections'],
  inbound: ['messages', 'hrScreens', 'nextSteps'],
};

// Every problem with the log, so a bad new report fails the build with a clear message.
export function checkReports(reports: Report[]): string[] {
  const problems: string[] = [];
  const lastTo: Partial<Record<Entry['channel'], string>> = {};
  reports.forEach((r, i) => {
    const at = `report ${r.date}`;
    if (!ISO.test(r.date)) problems.push(`${at}: date must be yyyy-mm-dd`);
    if (i > 0 && r.date <= reports[i - 1].date) problems.push(`${at}: reports must be in date order, each later than the one before`);
    if (r.entries.length === 0) problems.push(`${at}: no entries`);
    for (const e of r.entries) {
      const where = `${at}, ${e.channel} ${e.from}–${e.to}`;
      if (!(e.channel in COUNTS)) {
        problems.push(`${at}: unknown channel "${e.channel}"`);
        continue;
      }
      if (!ISO.test(e.from) || !ISO.test(e.to) || e.from > e.to) problems.push(`${where}: from and to must be yyyy-mm-dd, from on or before to`);
      if (e.to > r.date) problems.push(`${where}: ends after the report date`);
      const last = lastTo[e.channel];
      if (last && e.from <= last) problems.push(`${where}: overlaps or comes before an earlier period of this channel`);
      lastTo[e.channel] = e.to;
      for (const key of COUNTS[e.channel]) {
        const n = (e as unknown as Record<string, unknown>)[key];
        if (!Number.isInteger(n) || (n as number) < 0) problems.push(`${where}: ${key} must be a whole number, 0 or more`);
      }
      const extra = Object.keys(e).filter((k) => !['channel', 'from', 'to', ...COUNTS[e.channel]].includes(k));
      if (extra.length) problems.push(`${where}: unknown fields ${extra.join(', ')}`);
    }
  });
  return problems;
}

const sum = <T extends Entry>(entries: T[], key: keyof T) => entries.reduce((n, e) => n + (e[key] as number), 0);

export interface Stage {
  label: string;
  count: number;
  note?: string;
}

export interface ChannelSummary {
  title: string;
  shareOf: string; // what later stages are a share of, e.g. 'applied'
  since: string; // first day counted
  until: string; // last day counted
  stages: Stage[];
}

export interface JobSearchSummary {
  applications: ChannelSummary & { rejections: number; noRejection: number };
  inbound: ChannelSummary;
  interviews: number;
  offers: number;
}

const span = (entries: Entry[]) => ({ since: entries[0]?.from ?? '', until: entries.at(-1)?.to ?? '' });

// Totals per channel, as stages in the order a search moves through them.
export function summarize(reports: Report[]): JobSearchSummary {
  const all = reports.flatMap((r) => r.entries);
  const apps = all.filter((e): e is ApplicationsEntry => e.channel === 'applications');
  const inbound = all.filter((e): e is InboundEntry => e.channel === 'inbound');
  const dev = sum(apps, 'devInterviews');
  const cto = sum(apps, 'ctoInterviews');
  const applied = sum(apps, 'applied');
  const rejections = sum(apps, 'rejections');
  return {
    applications: {
      title: 'Applications I sent',
      shareOf: 'applied',
      ...span(apps),
      stages: [
        { label: 'Applied', count: applied },
        { label: 'HR screens', count: sum(apps, 'hrScreens') },
        { label: 'Online assessments', count: sum(apps, 'assessments') },
        { label: 'Interviews', count: dev + cto, note: `${cto} with a CTO, ${dev} with developers` },
        { label: 'Offers', count: sum(apps, 'offers') },
      ],
      rejections,
      noRejection: applied - rejections,
    },
    inbound: {
      title: 'People who reached out',
      shareOf: 'messages',
      ...span(inbound),
      stages: [
        { label: 'Messages from HR and CTOs', count: sum(inbound, 'messages') },
        { label: 'HR screens', count: sum(inbound, 'hrScreens') },
        { label: 'Next steps', count: sum(inbound, 'nextSteps') },
      ],
    },
    interviews: dev + cto,
    offers: sum(apps, 'offers'),
  };
}

import type { Profile } from '../data/types';
import type { Demo, DemoKind } from './demos';
import { PRODUCTION } from './links';
import { PERSON_ID } from './seo';

// The profile for people and agents: JSON Resume, markdown, llms.txt and JSON-LD, all from one Profile. Pure.

export const KIND_LABEL: Record<DemoKind, string> = { game: 'Game', site: 'Site', channel: 'Channel', repo: 'Repo' };

export type ProfileDocument = ReturnType<typeof profileDocument>;
// A JSON Resume project; demos add their kind and extra links.
type ResumeProject = Partial<Profile['projects'][number]> & { name: string; description: string; type?: DemoKind };

export const profileDocument = (profile: Profile, demos: Demo[], asOf: string) => ({
  $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
  basics: { ...profile.basics, url: `${PRODUCTION}/profile/` },
  work: profile.work,
  projects: [
    ...demos.map<ResumeProject>((d) => ({
      name: d.name,
      description: d.description,
      url: d.url,
      startDate: d.date,
      type: d.kind,
      links: d.links,
    })),
    ...profile.projects,
  ] as ResumeProject[],
  skills: profile.skills,
  education: profile.education,
  awards: profile.awards,
  meta: { canonical: `${PRODUCTION}/profile.json`, lastModified: asOf },
});

const dates = (s?: string, e?: string) => (s ? `${s} – ${e ?? 'present'}` : '');

export function profileMarkdown(doc: ProfileDocument): string {
  const { basics } = doc;
  const demos = doc.projects.filter((p) => p.type);
  const selected = doc.projects.filter((p) => !p.type);
  return [
    `# ${basics.name}`,
    '',
    `${basics.label} · ${basics.location.city}, ${basics.location.region}`,
    '',
    basics.summary,
    '',
    '## Links',
    '',
    ...basics.profiles.map((p) => `- [${p.network === 'GitHub' ? `GitHub (${p.username})` : p.network}](${p.url})`),
    `- [New Journey: the live record since the layoff](${PRODUCTION}/)`,
    '',
    '## Demos since the layoff (newest first)',
    '',
    ...demos.map((d) => {
      const extra = d.links?.length ? ` (${d.links.map((k) => `[${k.label}](${k.href})`).join(', ')})` : '';
      return `- ${d.startDate} · ${KIND_LABEL[d.type as DemoKind]} · [${d.name}](${d.url}): ${d.description}${extra}`;
    }),
    '',
    '## Experience',
    ...doc.work.flatMap((w) => ['', `### ${w.position} · ${w.name}`, '', [dates(w.startDate, w.endDate), w.location].filter(Boolean).join(' · '), ...(w.summary ? ['', w.summary] : []), ...(w.highlights.length ? ['', ...w.highlights.map((h) => `- ${h}`)] : [])]),
    '',
    '## Selected work',
    '',
    ...selected.map((p) => `- ${p.url ? `[${p.name}](${p.url})` : p.name} (${dates(p.startDate, p.endDate)}): ${p.description}`),
    '',
    '## Skills',
    '',
    ...doc.skills.map((s) => `- **${s.name}:** ${s.keywords.join(', ')}`),
    '',
    '## Patent',
    '',
    ...doc.awards.map((a) => `- ${a.title} (${a.awarder})`),
    '',
    '## Education',
    '',
    ...doc.education.map((e) => `- ${e.studyType}, ${e.area}, ${e.institution}`),
    '',
    `As of ${doc.meta.lastModified}. JSON Resume: ${doc.meta.canonical}`,
    '',
  ].join('\n');
}

export const llmsTxt = (doc: ProfileDocument) =>
  `# New Journey · Canhua Li

> ${doc.basics.name}: ${doc.basics.label}. A live, public record of restarting after a Microsoft layoff in October 2026: every level, what it cost, what it earned and what was learned, plus the career profile.

## Profile

- [Profile (markdown)](${PRODUCTION}/profile.md): the whole career profile in one page
- [Profile (JSON Resume)](${PRODUCTION}/profile.json): the same profile in the jsonresume.org schema, with demos as projects
- [Profile page](${PRODUCTION}/profile/): the human-readable page

## Journey

- [Timeline](${PRODUCTION}/): every level since the layoff, newest first
- [Workbench](${PRODUCTION}/workbench/): a map of the AI dev setup, what runs where, and how MCP connects it
- [Demos](${PRODUCTION}/demos/): games, sites, YouTube channels and GitHub repos, newest first
- [Lessons](${PRODUCTION}/lessons/): lessons grouped by topic
- [Achievements](${PRODUCTION}/achievements/): badges, repos and videos
- [RSS](${PRODUCTION}/rss.xml): one item per level
`;

export const profileJsonLd = (doc: ProfileDocument) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: doc.basics.url,
  dateModified: doc.meta.lastModified,
  mainEntity: {
    '@id': PERSON_ID,
    '@type': 'Person',
    name: doc.basics.name,
    jobTitle: doc.basics.label,
    description: doc.basics.summary,
    knowsAbout: doc.skills.flatMap((s) => s.keywords),
    alumniOf: [...new Set(doc.education.map((e) => e.institution))].map((name) => ({ '@type': 'CollegeOrUniversity', name })),
    sameAs: doc.basics.profiles.filter((p) => p.network !== 'Website').map((p) => p.url),
  },
});

import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { levels } from '../src/data/levels';

const readBuiltHtml = (path: string) => readFileSync(`dist/${path}index.html`, 'utf8');
const numbered = levels.filter((l) => l.type !== 'goal');

describe('built site', () => {
  let home = '';
  beforeAll(() => {
    execSync('npx astro build', { stdio: 'inherit' });
    home = readBuiltHtml('');
  }, 180_000);

  it.each(numbered.map((l) => [l.slug, l.title]))('has a level page and a home link for %s', (slug, title) => {
    expect(existsSync(`dist/levels/${slug}/index.html`)).toBe(true);
    expect(readBuiltHtml(`levels/${slug}/`)).toContain(title);
    expect(home).toContain(`href="/levels/${slug}"`);
  });

  it('lists levels newest first on home', () => {
    expect(home.indexOf('href="/levels/enrolled-in-claude-pro"')).toBeLessThan(
      home.indexOf('href="/levels/laid-off-from-microsoft"'),
    );
  });

  it('shows the current World open and past Worlds collapsed, with their level text still in the HTML', () => {
    expect(home).toContain('World · Dec 7–13');
    expect(home.match(/aria-expanded="false"/g)).toHaveLength(3);
    expect(home).toContain('Laid off from Microsoft');
  });

  it('shows goals, the In progress strip and the Starting inventory', () => {
    expect(home).toContain('Publish Bear Bright on Google Play');
    expect(home).toMatch(/In progress · Day \d+/);
    expect(home).toContain('Starting inventory');
  });

  it('has no emoji', () => {
    expect(home).not.toMatch(/\p{Extended_Pictographic}/u);
  });
});

// The level card for one slug, as rendered into home.
const cardFor = (home: string, slug: string) => {
  const start = home.indexOf(`data-card="${slug}"`);
  expect(start).toBeGreaterThan(-1);
  return home.slice(start, home.indexOf('</dialog>', start));
};

describe('level card and level page', () => {
  let home = '';
  let boss = '';
  beforeAll(() => {
    home = readBuiltHtml('');
    boss = readBuiltHtml('levels/the-off-key-old-macdonald/');
  });

  it('renders each level card as a modal dialog with badge, story, lesson, links and full-story link', () => {
    const card = cardFor(home, 'the-off-key-old-macdonald');
    expect(card).toContain('role="dialog"');
    expect(card).toContain('aria-modal="true"');
    expect(card).toContain('Level 16 · Boss');
    expect(card).toContain('Day 51');
    expect(card).toContain('The off-key Old MacDonald');
    expect(card).toContain('always set keyscale for a known tune');
    expect(card).toContain('href="https://github.com/MyNewWish/comfy-gateway/pull/74"');
    expect(card).toMatch(/href="\/levels\/the-off-key-old-macdonald"[^>]*>Read the full story →/);
    expect(card).toMatch(/aria-label="Close"[^>]*class="[^"]*size-11/);
  });

  it('shows a private level as a card with no repo or site links', () => {
    const card = cardFor(home, 'videoagent');
    expect(card).toContain('VideoAgent');
    expect(card.match(/href="[^"]*"/g)).toEqual(['href="/levels/videoagent"']);
  });

  it('builds the level page article in the approved layout', () => {
    expect(boss).toMatch(/aria-label="Breadcrumb"[\s\S]*Timeline[\s\S]*World · Dec 7–13[\s\S]*Level 16/);
    expect(boss).toMatch(/Dec 11, 2026(<\/time>)? · Day 51 · \d+ min read/);
    expect(boss).toMatch(/<h1[^>]*>The off-key Old MacDonald<\/h1>/);
    expect(boss).toContain('Two hours later: it was the key.');
    expect(boss).toContain('Lesson · AI tools');
    expect(boss).toMatch(/← Level 15[\s\S]*chorus-tts[\s\S]*Level 17 →[\s\S]*Shipped Bear Bright/);
  });

  it('has level stats and the hire button in the side column', () => {
    expect(boss).toMatch(/<aside[\s\S]*Level stats[\s\S]*Views[\s\S]*564/);
    expect(boss).toMatch(/href="https:\/\/www\.linkedin\.com\/in\/licanhua"[^>]*>\s*Hiring an AI engineer\? Let(’|'|&#39;)s talk/);
  });

  it('omits previous on the first level and next on the last', () => {
    const first = readBuiltHtml('levels/laid-off-from-microsoft/');
    expect(first).not.toContain('← Level');
    expect(first).toContain('Level 2 →');
    const last = readBuiltHtml(`levels/${numbered.at(-1)!.slug}/`);
    expect(last).not.toContain('Level 19 →');
    expect(last).toContain('← Level 17');
  });

  it('loads nothing from YouTube until play is pressed, and starts the boss video at 0:41', () => {
    for (const html of [home, boss]) {
      expect(html).not.toContain('<iframe');
      expect(html).not.toMatch(/src="[^"]*(youtube|ytimg)/);
    }
    expect(boss).toContain('data-video="TBDkyA8UYWI"');
    expect(boss).toContain('data-start="41"');
    expect(boss).toContain('plays from 0:41');
  });
});

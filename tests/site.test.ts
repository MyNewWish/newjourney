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
    expect(home.match(/class="world-toggle[^>]*aria-expanded="false"/g)).toHaveLength(3);
    expect(home).toContain('Laid off from Microsoft');
  });

  it('shows goals, the In progress strip and the Starting inventory', () => {
    expect(home).toContain('Publish Bear Bright on Google Play');
    expect(home).toMatch(/In progress · Day \d+/);
    expect(home).toContain('Starting inventory');
  });

  const IDEAS = 'href="https://github.com/MyNewWish/newjourney/issues?q=is%3Aissue+label%3Aidea"';
  const REPO = 'href="https://github.com/MyNewWish/newjourney"';
  const enc = encodeURIComponent;

  it('has the top navigation, share menu and Your ideas section on home', () => {
    expect(home).toContain('href="https://licanhuadev.github.io/profile/"');
    expect(home).toContain(IDEAS);
    expect(home).toContain(REPO);
    expect(home).toContain('href="https://www.linkedin.com/in/licanhua"');
    expect(home).toContain('Share this journey');
    const url = enc('https://newjourney.mynewwish.com/');
    expect(home).toContain(`href="https://www.linkedin.com/sharing/share-offsite/?url=${url}"`);
    expect(home).toContain(`href="https://twitter.com/intent/tweet?url=${url}&amp;text=Laid%20off%20from%20Microsoft%2C`);
    expect(home).toContain(`href="https://www.facebook.com/sharer/sharer.php?u=${url}"`);
    expect(home).toContain('What should MyNewWish build next?');
    expect(home).toContain('href="https://github.com/MyNewWish/newjourney/issues/new?labels=idea&amp;template=idea.yml"');
    expect(home).toContain('See all ideas');
    expect(home.indexOf('YOUR IDEAS')).toBeLessThan(home.indexOf('<footer'));
    expect(home).toContain('Canhua Li · MyNewWish LLC · Built in public with Claude Code');
  });

  it('has the compact bar with HUD numbers and Share level on a level page, sharing its production URL', () => {
    const page = readBuiltHtml('levels/enrolled-in-claude-pro/');
    expect(page).toMatch(/Day \d+/);
    expect(page).toContain('$530.87');
    expect(page).toContain(IDEAS);
    expect(page).toContain(REPO);
    expect(page).toContain('Share level');
    expect(page).not.toContain('Hire me<');
    const url = enc('https://newjourney.mynewwish.com/levels/enrolled-in-claude-pro');
    expect(page).toContain(`href="https://www.linkedin.com/sharing/share-offsite/?url=${url}"`);
    expect(page).toContain(`href="https://www.facebook.com/sharer/sharer.php?u=${url}"`);
  });

  it('shows the HUD tiles from the ledger, with Day N and the build date', () => {
    const hud = home.slice(home.indexOf('id="hud"'));
    expect(hud).toContain('$530.87');
    expect(hud).toContain('incl. $25.00 refund pending');
    expect(hud).toMatch(/<span[^>]*data-day-n[^>]*>\d+<\/span>/);
    expect(hud).toContain('Earned');
    expect(hud).toContain('$0');
    expect(hud).toContain('Achievements');
    expect(hud).toMatch(/updated [A-Z][a-z]{2} \d{1,2}, \d{4}/);
  });

  it('toggles the category breakdown from Spent, with Traps in the trap color', () => {
    expect(home).toMatch(/<button[^>]*aria-expanded="false"[^>]*aria-controls="cost-breakdown"/);
    const breakdown = home.slice(home.indexOf('id="cost-breakdown"'));
    expect(breakdown).toMatch(/Company &amp; legal[\s\S]*\$282\.37/);
    expect(breakdown).toMatch(/Traps[\s\S]*background: #b54708[\s\S]*\$25\.00/);
  });

  it('shows what each World and level cost', () => {
    expect(home).toContain('$50.00 spent');
    expect(home).toContain('$363.99 spent');
    expect(home).toContain('−$94.82');
    expect(home).toContain('−$25.00 · refund pending');
  });

  it('has no emoji', () => {
    expect(home).not.toMatch(/\p{Extended_Pictographic}/u);
    expect(readBuiltHtml('lessons/')).not.toMatch(/\p{Extended_Pictographic}/u);
  });

  it.each([
    ['', 'Timeline'],
    ['lessons/', 'Lessons'],
  ])('tabs link to their routes and mark the current one on /%s', (path, current) => {
    const nav = readBuiltHtml(path).match(/<nav aria-label="Views".*?<\/nav>/s)?.[0] ?? '';
    expect(nav).toMatch(/href="\/"[^>]*>\s*Timeline/);
    expect(nav).toMatch(/href="\/lessons"[^>]*>\s*Lessons/);
    expect(nav).toMatch(/href="\/achievements"[^>]*>\s*Achievements/);
    expect(nav.match(/aria-current="page"/g)).toHaveLength(1);
    expect(nav).toMatch(new RegExp(`aria-current="page"[^>]*>\\s*${current}`));
  });

  describe('/lessons', () => {
    let page = '';
    beforeAll(() => {
      page = readBuiltHtml('lessons/');
    });

    it('shows every topic in the fixed order with its count, empty topics included', () => {
      const headings = [...page.slice(0, page.indexOf('YOUR IDEAS')).matchAll(/<h2[^>]*>(.*?)<\/h2>/gs)].map((m) => m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
      expect(headings).toEqual([
        'AI tools · 2 lessons',
        'Starting a business · 2 lessons',
        'Content creation · 1 lesson',
        'Job search · 2 lessons',
        'Money · 1 lesson',
      ]);
    });

    it('links each lesson back to its level', () => {
      expect(page).toMatch(
        /A Washington LLC costs \$200 to file online\.[\s\S]*?href="\/levels\/filed-mynewwish-llc"[^>]*>\s*From level \d+ · Cleared: Filed MyNewWish LLC →/,
      );
    });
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

  it('shows the cost line on a card for a level that cost money', () => {
    expect(cardFor(home, 'gemini-sent-me-to-the-wrong-google-console')).toContain('This level cost −$25.00 · refund pending');
    expect(cardFor(home, 'the-off-key-old-macdonald')).not.toContain('This level cost');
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

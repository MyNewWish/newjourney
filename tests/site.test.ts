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
      const headings = [...page.matchAll(/<h2[^>]*>(.*?)<\/h2>/gs)].map((m) => m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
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

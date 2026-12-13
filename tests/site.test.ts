import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { levels } from '../src/data/levels';

const readBuiltHtml = (path: string) => readFileSync(`dist/${path}index.html`, 'utf8');
const numbered = levels.filter((l) => l.type !== 'goal');

describe('built site', () => {
  let home = '';
  beforeAll(() => {
    // Offline: repos and videos come from the committed snapshot in src/data/cache/.
    execSync('npx astro build', { stdio: 'inherit', env: { ...process.env, NEWJOURNEY_OFFLINE: '1' } });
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
    expect(readBuiltHtml('achievements/')).not.toMatch(/\p{Extended_Pictographic}/u);
  });

  it('shows repos from the snapshot as coins in the current World', () => {
    const world = home.slice(home.indexOf('World · Dec 7–13'), home.indexOf('World · Dec 1–6'));
    expect(world).toContain('New repo · OpenMontage · <time datetime="2026-12-10"');
    expect(world).not.toContain('hackerrank'); // Nov 16 is in a past World
  });

  it('has an Achievements page with a summary, badges and automatic pickups linking out', () => {
    const page = readBuiltHtml('achievements/');
    const [, earned] = page.match(/(\d+) earned · \d+ still locked/) ?? [];
    expect(Number(earned)).toBeGreaterThan(0);
    expect(page).toContain('Company founded');
    expect(page).toContain('568 / 1,000');
    expect(page).toContain('Picked up automatically');
    expect(page).toContain('href="https://github.com/MyNewWish/hackerrank"');
    expect(page).not.toContain('iv-studio'); // a fork
    expect(page).not.toContain('blank-app'); // created before Day 0
    expect(page).toContain('https://www.youtube.com/watch?v=');
    // The HUD achievements tile shows the earned count on both pages.
    for (const html of [page, home]) expect(html).toMatch(new RegExp(`data-achievements-earned>${earned}<`));
  });
});

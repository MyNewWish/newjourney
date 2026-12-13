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
    expect(home.match(/class="world-toggle/g)).toHaveLength(3);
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
    expect(page).toContain(IDEAS);
    expect(page).toContain(REPO);
    expect(page).toContain('Share level');
    expect(page).not.toContain('Hire me<');
    const url = enc('https://newjourney.mynewwish.com/levels/enrolled-in-claude-pro');
    expect(page).toContain(`href="https://www.linkedin.com/sharing/share-offsite/?url=${url}"`);
    expect(page).toContain(`href="https://www.facebook.com/sharer/sharer.php?u=${url}"`);
  });

  it('has no emoji', () => {
    expect(home).not.toMatch(/\p{Extended_Pictographic}/u);
  });
});

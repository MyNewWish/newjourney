import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';

const page = (path: string) => readFileSync(`dist/${path}/index.html`.replace('//', '/'), 'utf8');

describe('built site', () => {
  beforeAll(() => {
    execSync('npx astro build', { stdio: 'inherit' });
  }, 180_000);

  it.each([
    { slug: 'laid-off-from-microsoft', title: 'Laid off from Microsoft', number: 1 },
    { slug: 'enrolled-in-claude-pro', title: 'Enrolled in Claude Pro', number: 2 },
  ])('has a level page and a home link for $slug', ({ slug, title, number }) => {
    expect(existsSync(`dist/levels/${slug}/index.html`)).toBe(true);
    expect(page(`levels/${slug}`)).toContain(title);
    expect(page('')).toContain(`href="/levels/${slug}"`);
    expect(page('')).toContain(`Level ${number}`);
  });

  it('lists levels newest first on home', () => {
    const home = page('');
    expect(home.indexOf('href="/levels/enrolled-in-claude-pro"')).toBeLessThan(home.indexOf('href="/levels/laid-off-from-microsoft"'));
  });
});

import { execSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { levels } from '../src/data/levels';
import { COMPANY_EMAIL } from '../src/lib/links';

const PROD = 'https://newjourney.mynewwish.com';
const OUT = { production: 'dist', ghpages: 'dist-ghpages' } as const;
type Target = keyof typeof OUT;

const build = (target: Target) =>
  execSync(`npx astro build --outDir ${OUT[target]}`, {
    stdio: 'inherit',
    // Vitest puts BASE_URL=/ in process.env, which would override Astro's base in the child build.
    // Offline: repos and videos come from the committed snapshot in src/data/cache/.
    env: { ...process.env, BASE_URL: undefined, DEPLOY_TARGET: target, NEWJOURNEY_OFFLINE: '1' },
  });
const read = (target: Target, file: string) => readFileSync(`${OUT[target]}/${file}`, 'utf8');
const readBuiltHtml = (path: string) => read('production', `${path}index.html`);
// Every built page as its URL path ('/', '/levels/x/', ...).
const pagePaths = (target: Target) =>
  readdirSync(OUT[target], { recursive: true, encoding: 'utf8' })
    .map((f) => f.replace(/\\/g, '/'))
    .filter((f) => f.endsWith('index.html'))
    .map((f) => `/${f.slice(0, -'index.html'.length)}`)
    .sort();
const attr = (html: string, pattern: RegExp) => html.match(pattern)?.[1];
const jsonLdTypes = (html: string) =>
  [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    .flatMap((m) => [JSON.parse(m[1])].flat())
    .map((n: { '@type': string }) => n['@type']);

const numbered = levels.filter((l) => l.type !== 'goal');
const goals = levels.filter((l) => l.type === 'goal');
// Visible text of some HTML, for phrases split across elements.
const text = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

beforeAll(() => {
  build('production');
  build('ghpages');
}, 360_000);

describe('built site', () => {
  let home = '';
  beforeAll(() => {
    home = readBuiltHtml('');
  });

  it.each(numbered.map((l) => [l.slug, l.title]))('has a level page and a home link for %s', (slug, title) => {
    expect(existsSync(`dist/levels/${slug}/index.html`)).toBe(true);
    expect(readBuiltHtml(`levels/${slug}/`)).toContain(title);
    expect(home).toContain(`href="/levels/${slug}/"`);
  });

  it('links every internal page with the trailing slash its canonical URL has', () => {
    for (const path of pagePaths('production')) {
      const links = readBuiltHtml(path.slice(1)).match(/href="\/(levels|worlds|lessons|achievements|workbench|demos|jobs)[^"#]*/g) ?? [];
      expect(links.filter((l) => !l.endsWith('/')), path).toEqual([]);
    }
  });

  it.each(goals.map((g) => [g.slug, g] as const))('has a goal page for %s, with a Goal badge and no level number', (slug, goal) => {
    const page = readBuiltHtml(`levels/${slug}/`);
    expect(page).toMatch(new RegExp(`<h1[^>]*>${goal.title}</h1>`));
    expect(page).toMatch(/<span class="rounded-full[^>]*>\s*Goal\s*<\/span>/);
    expect(text(page)).not.toMatch(/Level \d/);
    expect(page).toContain(goal.body.split('\n').at(-1)); // the story, down to its last line
  });

  it('links each goal card on home to its page, or to its url when it opens a link', () => {
    for (const g of goals) {
      const href = g.opens === 'link' ? g.url! : `/levels/${g.slug}/`;
      const card = home.slice(home.indexOf(`href="${href}"`));
      expect(card.indexOf('Next goal · locked'), g.slug).toBeGreaterThan(0);
      expect(card.indexOf('Next goal · locked')).toBeLessThan(card.indexOf('</a>'));
    }
  });

  it('links each World hub page from home, and has no Your ideas section on hub pages', () => {
    for (const path of pagePaths('production').filter((p) => p.startsWith('/worlds/'))) {
      expect(home).toContain(`href="${path}"`);
      expect(readBuiltHtml(path.slice(1))).not.toContain('YOUR IDEAS');
    }
  });

  it('lists levels newest first on home', () => {
    expect(home.indexOf('href="/levels/enrolled-in-claude-pro/"')).toBeLessThan(
      home.indexOf('href="/levels/laid-off-from-microsoft/"'),
    );
  });

  it('shows the current World open and past Worlds collapsed, with their level text still in the HTML', () => {
    expect(home).toContain('World · January 2027');
    expect(home).toContain('World · Dec 28–31');
    expect(home.match(/class="world-toggle[^>]*aria-expanded="false"/g)).toHaveLength(7);
    expect(home).toContain('Laid off from Microsoft');
  });

  it('shows goals, the In progress strip and the Starting inventory', () => {
    expect(home).toContain('Publish Bear Bright on Google Play');
    expect(home).toMatch(/In progress · Day \d+/);
    expect(home).toMatch(
      /Waiting for a D-U-N-S number to publish <a href="https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.mynewwish\.bearbright"[^>]*>Bear Bright on Google Play<\/a>\. Building the iOS version of Bear Bright. Testing SayReady/,
    );
    expect(home).toContain('Starting inventory');
  });

  const IDEAS = 'href="https://github.com/MyNewWish/newjourney/issues?q=is%3Aissue+label%3Aidea"';
  const REPO = 'href="https://github.com/MyNewWish/newjourney"';
  const enc = encodeURIComponent;

  it('has the top navigation, share menu and Your ideas section on home', () => {
    expect(home).toContain('href="/profile/"');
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

  it('shows the Shipped games under In progress, with play links and VideoGame data', () => {
    const home = readBuiltHtml('');
    const shipped = home.indexOf('id="shipped"');
    expect(shipped).toBeGreaterThan(home.indexOf('In progress · Day'));
    expect(shipped).toBeLessThan(home.indexOf('id="current-world"'));
    const strip = home.slice(shipped, home.indexOf('id="current-world"'));
    expect(strip).toContain('href="https://billionaire-race.mynewwish.com/"');
    expect(strip).toContain('href="https://bearbright.mynewwish.com/"');
    expect(strip).toContain('href="https://licanhua.itch.io/bear-bright"');
    expect(strip).toContain('Play Billionaire Race');
    expect(home).toContain('"@type":"VideoGame","name":"Billionaire Race"');
    expect(strip.indexOf('Get yt-mcp')).toBeLessThan(strip.indexOf('Get Fanout')); // newest tool first
    expect(strip.indexOf('Get Fanout')).toBeLessThan(strip.indexOf('Play Billionaire Race')); // tools lead
    expect(strip).toContain('href="https://github.com/MyNewWish/fanout"');
    expect(strip).toMatch(/Fanout highlights[\s\S]*>Free<[\s\S]*>Tested<[\s\S]*>MCP</);
    expect(home).not.toContain('"@type":"VideoGame","name":"Fanout"');
  });

  it('shows video and repo coins in past Worlds too, on the timeline and on World pages', () => {
    const home = readBuiltHtml('');
    const past = home.slice(home.indexOf('id="world-2026-w50"'));
    expect(past).toContain('href="https://www.youtube.com/watch?v=TBDkyA8UYWI"');
    const world = readBuiltHtml('worlds/2026-w50/');
    expect(world).toContain('New video');
    expect(world).toContain('New repo');
  });

  it('has a footer site map with the games, tabs, company and profile on every page', () => {
    for (const path of ['', 'levels/enrolled-in-claude-pro/', 'profile/']) {
      const footer = readBuiltHtml(path).split('<footer')[1];
      expect(footer, path).toContain('aria-label="Site map"');
      for (const href of ['https://billionaire-race.mynewwish.com/', 'https://bearbright.mynewwish.com/', 'https://games.mynewwish.com', '/demos/', '/lessons/', 'https://x.com/mynewwishllc', 'https://www.facebook.com/mynewwish/', '/profile/'])
        expect(footer, `${path} ${href}`).toContain(`href="${href}`);
    }
  });

  it('has the compact bar with HUD numbers and Share level on a level page, sharing its production URL', () => {
    const page = readBuiltHtml('levels/enrolled-in-claude-pro/');
    expect(page).toMatch(/Day \d+/);
    expect(page).toContain('$1,820.13');
    expect(page).toContain(IDEAS);
    expect(page).toContain(REPO);
    expect(page).toContain('Share level');
    expect(page).not.toContain('Hire me<');
    const url = enc('https://newjourney.mynewwish.com/levels/enrolled-in-claude-pro/');
    expect(page).toContain(`href="https://www.linkedin.com/sharing/share-offsite/?url=${url}"`);
    expect(page).toContain(`href="https://www.facebook.com/sharer/sharer.php?u=${url}"`);
    expect(attr(page, /<link rel="canonical" href="([^"]*)"/)).toBe(decodeURIComponent(url));
  });

  it('reads the compact bar like the HUD: live Day N, Earned and the build date', () => {
    const bar = readBuiltHtml('levels/enrolled-in-claude-pro/').match(/<header.*?<\/header>/s)?.[0] ?? '';
    expect(bar).toMatch(/<span[^>]*data-day-n[^>]*>\d+<\/span>/);
    expect(text(bar)).not.toMatch(/incl\. \$[\d.,]+ disputed/); // the only disputed charge was refunded
    expect(text(bar)).toContain('Earned $0 — so far');
    expect(text(bar)).toMatch(/updated [A-Z][a-z]{2} \d{1,2}, \d{4}/);
  });

  it('shows the HUD tiles from the ledger, with Day N and the build date', () => {
    const hud = home.slice(home.indexOf('id="hud"'));
    expect(hud).toContain('$1,820.13');
    expect(hud).not.toMatch(/incl\. \$[\d.,]+ disputed/);
    expect(hud).toMatch(/<span[^>]*data-day-n[^>]*>\d+<\/span>/);
    expect(text(hud)).toContain('Earned $0 — so far');
    expect(hud).toContain('Achievements');
    expect(hud).toMatch(/updated [A-Z][a-z]{2} \d{1,2}, \d{4}/);
  });

  it('toggles the category breakdown from Spent, leaving out the refunded trap', () => {
    expect(home).toMatch(/<button[^>]*aria-expanded="false"[^>]*aria-controls="cost-breakdown"/);
    const breakdown = home.slice(home.indexOf('id="cost-breakdown"'));
    expect(breakdown).toMatch(/Company &amp; legal[\s\S]*\$282\.37/);
    const bars = breakdown.slice(0, breakdown.indexOf('aria-label="Views"'));
    expect(bars).toContain('Publishing &amp; stores');
    expect(bars).not.toContain('Traps'); // the only trap charge was refunded
  });

  it('shows what each World and level cost', () => {
    expect(home).toContain('$25.00 spent');
    expect(home).toContain('$363.99 spent');
    expect(home).toContain('−$94.82');
    expect(home).not.toContain('· disputed');
  });

  it('shows the Billionaire Race showcase with emoji pictures, not emoji characters', () => {
    const page = readBuiltHtml('levels/shipped-billionaire-race/');
    expect(page).not.toMatch(/\p{Extended_Pictographic}/u);
    expect(page).toContain('Try a market day');
    expect(page).toContain('The 19 stocks and funds you can pick');
    expect(page.match(/<img[^>]*\.svg"[^>]*alt=""/g)?.length).toBeGreaterThan(20);
    expect(page.match(/alt="[^"]*screen[^"]*"/g)).toHaveLength(3); // the game screenshots
    expect(readBuiltHtml('levels/mynewwish-on-x-and-linkedin/')).not.toContain('Try a market day'); // other levels stay plain
  });

  it('has a privacy page, linked from the footer of every page', () => {
    const page = readBuiltHtml('privacy/');
    expect(page).toContain('No cookies.');
    expect(page).toContain('href="mailto:social@mynewwish.com"');
    expect(home).toMatch(/<footer[\s\S]*href="\/privacy\/"[^>]*>Privacy<\/a>/);
  });

  it('has a terms of service page, linked from the footer of every page', () => {
    const page = readBuiltHtml('terms/');
    expect(page).toContain('<h1 class="m-0 font-display text-[34px] font-bold">Terms of Service</h1>');
    expect(page).toContain('State of Washington');
    expect(page).toContain('href="/privacy/"');
    expect(page).toContain('href="mailto:social@mynewwish.com"');
    expect(home).toMatch(/<footer[\s\S]*href="\/terms\/"[^>]*>Terms<\/a>/);
  });

  it('has a Workbench page with the map linked to the repos, the tasks and the limits', () => {
    const page = readBuiltHtml('workbench/');
    const map = page.slice(page.indexOf('id="workbench-map"'), page.indexOf('>How each task gets done<'));
    for (const repo of ['MyNewWish/fanout', 'MyNewWish/yt-mcp', 'MyNewWish/comfy-gateway', 'nexu-io/opengame', 'Comfy-Org/ComfyUI'])
      expect(map).toContain(`href="https://github.com/${repo}"`);
    expect(map.match(/<button[^>]*aria-pressed="false"/g)).toHaveLength(6);
    expect(page).toContain('Claude connectors secure the MCP connections');
    expect(page).toContain('What this doesn’t protect');
    expect(page).not.toMatch(/\p{Extended_Pictographic}/u);
    expect(page).not.toMatch(/localhost|127\.0\.0\.1|host\.docker|workers\.dev/);
  });

  it('has no emoji', () => {
    expect(home).not.toMatch(/\p{Extended_Pictographic}/u);
    expect(readBuiltHtml('achievements/')).not.toMatch(/\p{Extended_Pictographic}/u);
    expect(readBuiltHtml('lessons/')).not.toMatch(/\p{Extended_Pictographic}/u);
  });

  it('shows repos from the snapshot as coins only in the current World', () => {
    const world = home.slice(home.indexOf('World · Dec 14–20'), home.indexOf('World · Dec 7–13'));
    expect(world).toContain('Bear Bright is in closed testing on Google Play');
    expect(world).not.toContain('New repo · OpenMontage'); // Dec 10 is in a past World
    expect(world).not.toContain('hackerrank'); // Nov 16 is in a past World
  });

  it('has an Achievements page with a summary, badges and automatic pickups linking out', () => {
    const page = readBuiltHtml('achievements/');
    const [, earned] = page.match(/(\d+) earned · \d+ still locked/) ?? [];
    expect(Number(earned)).toBeGreaterThan(0);
    expect(page).toContain('Company founded');
    expect(page).toContain('580 / 1,000');
    expect(page).toContain('Picked up automatically');
    expect(page).toContain('href="https://github.com/MyNewWish/hackerrank"');
    expect(page).not.toContain('iv-studio'); // a fork
    expect(page).not.toContain('blank-app'); // created before Day 0
    expect(page).toContain('https://www.youtube.com/watch?v=');
    // The HUD tile on home and the compact bar on level pages show the earned count.
    expect(home).toMatch(new RegExp(`data-achievements-earned>${earned}<`));
    expect(readBuiltHtml('levels/enrolled-in-claude-pro/')).toMatch(new RegExp(`<b[^>]*>${earned}</b> badges`));
  });

  it.each([
    ['', 'Timeline'],
    ['lessons/', 'Lessons'],
    ['achievements/', 'Achievements'],
  ])('shows the HUD with the tabs below it, linking to their routes and marking the current one, on /%s', (path, current) => {
    const page = readBuiltHtml(path);
    const hud = page.slice(page.indexOf('id="hud"'));
    expect(page).toContain('id="hud"');
    expect(hud).toContain('id="spent-toggle"');
    const nav = hud.match(/<nav aria-label="Views".*?<\/nav>/s)?.[0] ?? '';
    expect(nav).toMatch(/href="\/"[^>]*>\s*Timeline/);
    expect(nav).toMatch(/href="\/lessons\/"[^>]*>\s*Lessons/);
    expect(nav).toMatch(/href="\/achievements\/"[^>]*>\s*Achievements/);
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
        'AI tools · 21 lessons',
        'Starting a business · 14 lessons',
        'Content creation · 2 lessons',
        'Job search · 3 lessons',
        'Money · 4 lessons',
      ]);
    });

    it('links each lesson back to its level', () => {
      expect(page).toMatch(
        /A Washington LLC costs \$200 to file online\.[\s\S]*?href="\/levels\/filed-mynewwish-llc\/"[^>]*>\s*From level \d+ · Cleared: Filed MyNewWish LLC →/,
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
    expect(card).toMatch(/href="\/levels\/the-off-key-old-macdonald\/"[^>]*>Read the full story →/);
    expect(card).toMatch(/aria-label="Close"[^>]*class="[^"]*size-11/);
  });

  it('shows the cost line on a card for a level that cost money', () => {
    expect(cardFor(home, 'shipped-bear-bright')).toContain('This level cost −$25.00');
    expect(cardFor(home, 'gemini-sent-me-to-the-wrong-google-console')).not.toContain('This level cost'); // refunded
    expect(cardFor(home, 'the-off-key-old-macdonald')).not.toContain('This level cost');
  });

  it('styles costs neutrally: the trap color only on trap levels and the Traps bar', () => {
    const card = cardFor(home, 'gemini-sent-me-to-the-wrong-google-console');
    expect(card.slice(card.indexOf('<h2'))).not.toContain('type-trap');
    const map = home.slice(home.indexOf('id="current-world"'), home.indexOf('id="inventory"'));
    const costs = map.match(/<span[^>]*>[^<]*−\$[^<]*<\/span>/g) ?? [];
    expect(costs.length).toBeGreaterThan(0);
    for (const cost of costs) expect(cost).not.toContain('type-trap');
  });

  it('shows the first paragraph of the story on a card, never a raw markdown heading', () => {
    expect(home).not.toMatch(/<p class="m-0 text-body">\s*##/);
  });

  it('shows a private level as a card with no repo or site links', () => {
    const card = cardFor(home, 'videoagent');
    expect(card).toContain('VideoAgent');
    expect(card.match(/href="[^"]*"/g)).toEqual(['href="/levels/videoagent/"']);
  });

  it('builds the level page article in the approved layout', () => {
    expect(boss).toMatch(/aria-label="Breadcrumb"[\s\S]*Timeline[\s\S]*href="\/worlds\/2026-w50\/"[^>]*>World · Dec 7–13<\/a>[\s\S]*Level 16/);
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
    expect(last).not.toContain('Level 36 →');
    expect(last).toContain('← Level 35');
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

// WCAG contrast ratio of two #rgb / #rrggbb colors.
const contrast = (a: string, b: string) => {
  const lum = (hex: string) => {
    const h = hex.length === 4 ? [...hex.slice(1)].map((c) => c + c).join('') : hex.slice(1);
    const [r, g, bl] = [0, 2, 4].map((i) => {
      const c = parseInt(h.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

describe('accessibility', () => {
  const pages = () => pagePaths('production').map((path) => ({ path, html: read('production', `${path.slice(1)}index.html`) }));
  const css = () => [...readBuiltHtml('').matchAll(/<style>(.*?)<\/style>/gs)].map((m) => m[1]).join('\n');
  const vars = (block: string) => Object.fromEntries([...block.matchAll(/(--[\w-]+):\s*(#[0-9a-f]{3,6})\b/gi)].map((m) => [m[1], m[2].toLowerCase()]).reverse());

  it('uses only real links and buttons for clickable things, each at least 44px tall', () => {
    for (const { path, html } of pages()) {
      expect(html, path).not.toMatch(/role="button"|onclick=|tabindex="[0-9]/);
      const clickables = html.replace(/<script\b.*?<\/script>/gs, '').match(/<(a|button)\b[^>]*>/g) ?? [];
      expect(clickables.filter((tag) => !/\b(min-h-11|size-11)\b/.test(tag)), path).toEqual([]);
      const pointers = html.match(/<(?!a\b|button\b)\w+[^>]*\bcursor-pointer\b[^>]*>/g) ?? [];
      expect(pointers, path).toEqual([]);
    }
  });

  it('hides decorative SVGs, labels icon-only buttons, and makes every dialog modal', () => {
    for (const { path, html } of pages()) {
      expect((html.match(/<svg\b[^>]*>/g) ?? []).filter((s) => !s.includes('aria-hidden="true"')), path).toEqual([]);
      const buttons = [...html.matchAll(/<button\b([^>]*)>(.*?)<\/button>/gs)];
      const unlabeled = buttons.filter(([, attrs, inner]) => !attrs.includes('aria-label=') && !inner.replace(/<svg.*?<\/svg>/gs, '').replace(/<[^>]+>/g, '').trim());
      expect(unlabeled.map((b) => b[0]), path).toEqual([]);
      for (const dialog of html.match(/<dialog\b[^>]*>/g) ?? []) {
        expect(dialog).toContain('aria-modal="true"');
        expect(dialog).toContain('aria-labelledby=');
      }
      for (const toggle of html.match(/<button\b[^>]*aria-(controls|haspopup)=[^>]*>/g) ?? []) expect(toggle).toContain('aria-expanded="false"');
    }
  });

  it('has header, main and footer landmarks and one h1 with no skipped heading levels', () => {
    for (const { path, html } of pages()) {
      const page = html.replace(/<dialog\b.*?<\/dialog>/gs, ''); // each card dialog restarts at its own h2
      for (const tag of ['<header', '<main', '<footer', '<nav']) expect(page, path).toContain(tag);
      const levels = [...page.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
      expect(levels.filter((l) => l === 1), path).toHaveLength(1);
      expect(levels[0], path).toBe(1);
      levels.forEach((l, i) => i && expect(l - levels[i - 1], `${path} h${levels[i - 1]} -> h${l}`).toBeLessThanOrEqual(1));
    }
  });

  it('shows a visible focus ring', () => {
    expect(css()).toMatch(/:focus-visible\s*\{[^}]*outline:/);
  });

  it('uses the spec dark colors, and every text color pair meets 4.5:1 in light and dark', () => {
    const all = css();
    const darkBlock = all.match(/@media\s*\(prefers-color-scheme:\s*dark\)\s*\{\s*:root\s*\{([^}]*)\}/)?.[1] ?? '';
    const light = vars(all.replace(darkBlock, ''));
    const dark = { ...light, ...vars(darkBlock) };
    expect(dark).toMatchObject({ '--color-paper': '#111317', '--color-surface': '#181b21', '--color-ink': '#e9eaee', '--color-accent': '#8aa8ff' });
    const pairs = [
      ['ink', 'paper'], ['ink', 'surface'], ['muted', 'paper'], ['muted', 'surface'], ['muted', 'soft'], ['body', 'surface'],
      ['accent', 'paper'], ['accent', 'surface'], ['accent', 'accent-soft'], ['on-accent', 'accent'], ['coin', 'coin-bg'],
    ].map(([fg, bg]) => [`--color-${fg}`, `--color-${bg}`]);
    for (const type of ['cleared', 'boss', 'experiment', 'trap', 'goal']) {
      pairs.push([`--type-${type}`, `--type-${type}-bg`], [`--type-${type}`, '--color-surface']);
    }
    for (const [scheme, colors] of [['light', light], ['dark', dark]] as const) {
      for (const [fg, bg] of pairs) {
        expect(colors[fg], `${scheme} ${fg}`).toBeTruthy();
        expect(colors[bg], `${scheme} ${bg}`).toBeTruthy();
        expect(contrast(colors[fg], colors[bg]), `${scheme} ${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
});

describe.each(['production', 'ghpages'] as const)('SEO on %s', (target) => {
  const pages = () => pagePaths(target).map((path) => ({ path, html: read(target, `${path.slice(1)}index.html`) }));

  it('builds home, every level page and a hub page per World', () => {
    const paths = pagePaths(target);
    expect(paths).toContain('/');
    for (const l of levels) expect(paths).toContain(`/levels/${l.slug}/`);
    expect(paths).toContain('/worlds/2026-w50/');
    expect(paths).toContain('/worlds/2026-10/');
  });

  it('gives every page a unique title and description, a production canonical URL, and OG and Twitter tags', () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const { path, html } of pages()) {
      const title = attr(html, /<title>(.*?)<\/title>/s);
      const description = attr(html, /<meta name="description" content="([^"]*)"/);
      expect(title, path).toBeTruthy();
      expect(description, path).toBeTruthy();
      titles.add(title!);
      descriptions.add(description!);
      expect(attr(html, /<link rel="canonical" href="([^"]*)"/), path).toBe(PROD + path);
      expect(attr(html, /<meta property="og:url" content="([^"]*)"/), path).toBe(PROD + path);
      expect(attr(html, /<meta property="og:title" content="([^"]*)"/), path).toBe(title);
      expect(html, path).toMatch(/<meta property="og:description" content="[^"]+"/);
      expect(html, path).toMatch(/<meta property="og:type" content="(website|article)"/);
      expect(html, path).toMatch(/<meta name="twitter:card" content="summary(_large_image)?"/);
      expect(html, path).toMatch(/<meta name="twitter:title" content="[^"]+"/);
    }
    expect(titles.size).toBe(pages().length);
    expect(descriptions.size).toBe(pages().length);
  });

  it('uses the agreed home title', () => {
    expect(read(target, 'index.html')).toContain(
      '<title>Laid Off from Microsoft → Building MyNewWish: A Real Restart Journey | Canhua Li</title>',
    );
  });

  it("uses each level's seo fields", () => {
    for (const l of numbered) {
      const html = read(target, `levels/${l.slug}/index.html`);
      expect(html).toContain(`<title>${l.seo.title}</title>`);
      expect(attr(html, /<meta name="description" content="([^"]*)"/)).toBe(l.seo.description);
    }
  });

  it('has Person and Organization JSON-LD everywhere, plus a BlogPosting on level pages', () => {
    for (const { path, html } of pages()) {
      const types = jsonLdTypes(html);
      expect(types, path).toEqual(expect.arrayContaining(['Person', 'Organization']));
      expect(types.includes('BlogPosting'), path).toBe(numbered.some((l) => path === `/levels/${l.slug}/`));
    }
  });

  it(target === 'production' ? 'is indexable' : 'carries noindex on every page', () => {
    for (const { path, html } of pages()) {
      expect(/<meta name="robots" content="noindex/.test(html), path).toBe(target === 'ghpages');
    }
  });

  it(
    target === 'production' ? 'has sitemap.xml, robots.txt and RSS' : 'has no sitemap, robots.txt or RSS',
    () => {
      const files = ['sitemap.xml', 'robots.txt', 'rss.xml'];
      expect(files.map((f) => existsSync(`${OUT[target]}/${f}`))).toEqual(files.map(() => target === 'production'));
    },
  );

  it('gives every page a large production share image that exists in the build, its own one on level pages', () => {
    for (const { path, html } of pages()) {
      const image = attr(html, /<meta property="og:image" content="([^"]*)"/);
      // Goal pages use the home image: a goal has no level number for a card of its own.
      const own = numbered.some((l) => path === `/levels/${l.slug}/`) ? `/og/levels/${path.split('/')[2]}.png` : '/og/home.png';
      expect(image, path).toBe(PROD + own);
      expect(attr(html, /<meta name="twitter:image" content="([^"]*)"/), path).toBe(image);
      expect(attr(html, /<meta name="twitter:card" content="([^"]*)"/), path).toBe('summary_large_image');
      const png = readFileSync(`${OUT[target]}${own}`);
      expect([png.readUInt32BE(16), png.readUInt32BE(20)], path).toEqual([1200, 630]); // PNG IHDR width, height
    }
  });

  it('previews its own share image in the level page side column', () => {
    const prefix = target === 'ghpages' ? '/newjourney' : '';
    for (const l of numbered) {
      const aside = read(target, `levels/${l.slug}/index.html`).match(/<aside.*?<\/aside>/s)?.[0] ?? '';
      expect(aside, l.slug).toMatch(new RegExp(`<img[^>]*src="${prefix}/og/levels/${l.slug}\\.png"[^>]*alt="[^"]+"`));
    }
  });

  it(target === 'production' ? 'links without a base path': 'applies the /newjourney/ base path to links', () => {
    const prefix = target === 'ghpages' ? '/newjourney' : '';
    expect(read(target, 'index.html')).toContain(`href="${prefix}/levels/${numbered[0].slug}/"`);
    for (const { path, html } of pages()) {
      const rootLinks = html.match(/(href|src)="\/[^"]*"/g) ?? [];
      expect(rootLinks.filter((l) => !l.includes(`="${prefix}/`)), path).toEqual([]);
      if (target === 'production') expect(rootLinks.filter((l) => l.includes('="/newjourney/')), path).toEqual([]);
    }
  });
});

describe('production feeds', () => {
  it('lists every page in sitemap.xml at its production URL', () => {
    const locs = [...read('production', 'sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).sort();
    expect(locs).toEqual(pagePaths('production').map((p) => PROD + p));
  });

  it('points robots.txt at the sitemap', () => {
    expect(read('production', 'robots.txt')).toContain(`Sitemap: ${PROD}/sitemap.xml`);
  });

  it('has one RSS item per level', () => {
    const rss = read('production', 'rss.xml');
    expect(rss.match(/<item>/g)).toHaveLength(numbered.length);
    for (const l of numbered) expect(rss).toContain(`<link>${PROD}/levels/${l.slug}/</link>`);
  });

  it('links the RSS feed from pages', () => {
    expect(read('production', 'index.html')).toContain(
      `<link rel="alternate" type="application/rss+xml" title="New Journey · Canhua Li" href="/rss.xml"`,
    );
    expect(read('ghpages', 'index.html')).not.toContain('application/rss+xml');
  });
});

describe.each(['production', 'ghpages'] as const)('profile and demos on %s', (target) => {
  const prefix = target === 'ghpages' ? '/newjourney' : '';
  const outputs = ['profile/index.html', 'demos/index.html', 'profile.json', 'profile.md', 'llms.txt'];

  it('links Profile in the top nav and Workbench, Demos and Job search as the last tabs', () => {
    const home = read(target, 'index.html');
    expect(home).toContain(`href="${prefix}/profile/"`);
    const tabs = [...home.matchAll(/<nav aria-label="Views".*?<\/nav>/gs)][0][0];
    expect([...tabs.matchAll(/>\s*([^<]+?)\s*<\/a>/g)].map((m) => m[1])).toEqual(['Timeline', 'Lessons', 'Achievements', 'Workbench', 'Demos', 'Job search']);
    expect(read(target, 'demos/index.html')).toMatch(new RegExp(`href="${prefix}/demos/"[^>]*aria-current="page"`));
  });

  it('has a Job search page with the totals, both funnels and the dated reports as tables', () => {
    const page = read(target, 'jobs/index.html');
    expect(page).toMatch(new RegExp(`href="${prefix}/jobs/"[^>]*aria-current="page"`));
    expect(page).toContain('Applications I sent');
    expect(page).toContain('People who reached out');
    expect(page).toContain('<time datetime="2026-12-21">');
    expect(page.match(/<table\b/g)?.length).toBeGreaterThanOrEqual(2);
  });

  it('builds /profile/ standalone in the old profile design, with a ProfilePage and every section', () => {
    const page = read(target, 'profile/index.html');
    expect(jsonLdTypes(page)).toContain('ProfilePage');
    expect(page).not.toContain('id="hud"');
    expect(page).not.toContain('aria-label="Views"');
    const h2s = [...page.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => m[1]);
    expect(h2s).toEqual(['Level select', 'Impact at a glance', 'Selected work', 'Now: MyNewWish LLC', 'Experience', 'Skills', 'Contact']);
    expect(page.match(/class="level w\d/g)).toHaveLength(14);
    expect(page).toContain('href="https://learn.microsoft.com/en-us/copilot/manage/workforce-insights-agent"');
    expect(page).toContain(`href="${prefix}/demos/"`);
  });

  it('lists demos newest first with their links, and channels without numbers', () => {
    const page = read(target, 'demos/index.html');
    const dates = [...page.matchAll(/<time datetime="([\d-]+)"/g)].map((m) => m[1]);
    expect(dates.length).toBeGreaterThan(3);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(page).toContain('href="https://bearbright.mynewwish.com/"');
    expect(page).toContain('href="https://licanhua.itch.io/bear-bright"');
    expect(page).toContain('href="https://www.youtube.com/@TheAIEngineerInterview"');
    expect(text(page)).not.toMatch(/subscribers/i);
  });

  it('serves the profile as JSON Resume, markdown and llms.txt that point at each other', () => {
    const json = JSON.parse(read(target, 'profile.json'));
    expect(json.basics.name).toBe('Canhua Li');
    // Demos lead the projects, newest first. Repos come live from GitHub (or the cached copy), so check the order, not a fixed URL.
    const demos = json.projects.filter((p: { type?: string }) => p.type);
    expect(json.projects[0]).toBe(demos[0]);
    expect(demos.map((p: { startDate: string }) => p.startDate)).toEqual(demos.map((p: { startDate: string }) => p.startDate).sort().reverse());
    expect(demos.map((p: { url: string }) => p.url)).toContain('https://billionaire-race.mynewwish.com/');
    expect(read(target, 'profile.md')).toMatch(/^# Canhua Li\n/);
    const llms = read(target, 'llms.txt');
    for (const path of ['/profile.md', '/profile.json', '/demos/']) expect(llms).toContain(`${PROD}${path}`);
  });

  it('never publishes a phone number, or any email address but the company one', () => {
    for (const file of outputs) {
      const body = read(target, file);
      expect(body.match(/\(?\b\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}\b/g), file).toBeNull();
      const emails = (body.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? []).filter((e) => e !== COMPANY_EMAIL);
      expect(emails, file).toEqual([]);
      expect(body.replaceAll(`mailto:${COMPANY_EMAIL}`, ''), file).not.toMatch(/mailto:|tel:/);
    }
  });
});

# newjourney.mynewwish.com — Spec

Status: **spec and UX approved** · Agreed in the design interview on 2026-12-13 · UX approved 2026-12-13 (Section 15)

## 1. Purpose

A public, game-style journal of Canhua Li's journey after being laid off from Microsoft
(last day 2026-10-21): looking for a new job while building MyNewWish LLC. Real dates,
real costs, real mistakes.

- **Primary audience:** people going through a layoff. They get encouragement and practical, reusable lessons.
- **Secondary audience:** recruiters, hiring managers and potential MyNewWish customers. A short "Hire me / Work with me" block near the HUD.
- **Tone:** honest and calm. The layoff is stated plainly. Mistakes are shown, not hidden. Only Microsoft is named; no teams, no other people, no severance details.
- **Language:** English only in v1, with all text in data files so a Chinese toggle can be added later.

## 2. Hosting & repo

| Item | Decision |
|---|---|
| URL | `https://newjourney.mynewwish.com` |
| Repo | `MyNewWish/newjourney`, the default branch is **`main`**. **Private for now**, to be made public before launch, after the level text is edited. |
| Production | **Cloudflare Workers** (static assets only, `wrangler.jsonc` serves `dist/`), using Workers Builds Git integration with **`release`** as the production branch: build `npm run build` with `DEPLOY_TARGET=production`, deploy `npx wrangler deploy`. Other branches get a Cloudflare preview build (`npx wrangler preview`, enabled by the empty `previews` block in `wrangler.jsonc`); it never changes production. Every page's canonical URL points at production. It is served at `newjourney.mynewwish.com`. |
| Promote | A manual GitHub Actions workflow, **"Promote to release"** (`workflow_dispatch`), fast-forwards `release` to `main`, and Cloudflare then deploys. No Cloudflare token is stored anywhere. `release` always equals what is live. |
| Live preview | **None.** GitHub Pages is turned off and not deployed, because a second public copy hurt Google indexing of production. Use `astro preview` locally. The `ghpages` build target is kept and is still built and tested in CI (`npm test` builds both targets). |
| Build target | The environment variable `DEPLOY_TARGET=production\|ghpages` sets the Astro `site`/`base` (the `/newjourney/` prefix on GitHub Pages) and the SEO mode (Section 4). |
| DNS | Domain registered at Squarespace, DNS on Cloudflare: a CNAME `newjourney` record pointing to the Pages project |
| Analytics | Cloudflare Web Analytics: no cookies, no consent banner |
| Contact | Links only: LinkedIn ("Hire me"), GitHub, the /profile page, and MyNewWish LLC on LinkedIn (linkedin.com/company/my-new-wish-llc) X (x.com/mynewwishllc) and Facebook (facebook.com/mynewwish) as icons in the top nav, with an email icon for the company address social@mynewwish.com (a `mailto:` link, also the `Organization` email in JSON-LD). No phone number anywhere, and no personal email. No backend. |
| Your ideas | Visitor ideas are collected as **GitHub issues on this repo** with the `idea` label and an issue form at `.github/ISSUE_TEMPLATE/idea.yml`. Visitors need a free GitHub account. These links only work once the repo is public. |

## 3. Stack

- **Astro** with static output and **TypeScript**, **Tailwind CSS**, and **React islands** for the interactive parts: the level map, cards that open, HUD counters, and the cost breakdown.
- Framer Motion for level animations, used only inside islands.
- A lightweight YouTube embed that shows a thumbnail until clicked, supports a start time, and loads nothing from YouTube until play is pressed.
- Visual style matches the profile site (licanhuadev.github.io/profile):
  - Light theme: bg `#fbfaf7`, surface `#fff`, text `#1c1d21`, muted `#5d6170`, line `#e6e3dc`, accent `#2f5bd3`, accent-soft `#e9eefc`.
  - Dark theme via `prefers-color-scheme`: bg `#111317`, surface `#181b21`, text `#e9eaee`, accent `#8aa8ff`.
  - System-ui for body text, **Space Grotesk** (Google Fonts, weights 500 and 700) for headings and HUD numbers, 14px corner radius.
  - Colors for the level types (badge text on tint; all pass 4.5:1): cleared = accent on `#e9eefc`, boss `#6b3fc2` on `#f0eafc`, experiment `#0f766e` on `#e2f3f0`, trap `#b54708` on `#fdefe3`, goal `#5d6170` with a dashed border. Coins: `#6b5310` on `#fff7e0`.
  - Logo: the MyNewWish mark, a dotted journey path rising to a wish star on an accent tile. It is the favicon, sits before "New Journey" in the top nav, and is on every share card. Files and how to regenerate them: `docs/brand/README.md`.
  - No emoji characters in the UI. Icons are inline stroke SVG. The emoji in this spec are shorthand only.
  - **Showcases** (ADR 0003): a level may get game-store panels in its own game's colors, placed between its sections (`src/components/showcase/`). Only showcases use emoji, as Fluent Emoji Flat pictures (MIT, `src/assets/emoji/`), never as characters. The level text stays in `levels.ts`, so SEO, the feed and the card are unchanged. First one: Shipped Billionaire Race.
- The career profile lives on this site at `/profile/` (ADR 0002, spec #15). It replaces the old "two sites" split; licanhuadev.github.io/profile is left as it is, and this repo does not depend on it.

## 4. SEO (from day one)

- **Only production is indexed.** The GitHub Pages build adds `noindex` to every page, points every canonical URL at `https://newjourney.mynewwish.com/...`, and has no sitemap and no RSS feed.
- Real static HTML for every page; all level text stays in the HTML even when a World is collapsed.
- A unique `<title>`, meta description and canonical URL on every page. `sitemap.xml`, `robots.txt` and an RSS feed (one item per level).
- Open Graph and Twitter tags, with a **share image generated for each level at build time** (a game-style "Level N cleared" card with HUD stats).
- JSON-LD: `Person` (Canhua Li), `Organization` (MyNewWish LLC), and a `BlogPosting` for each level.
- Semantic HTML, full keyboard and screen-reader access, and a Lighthouse target of 95+ in every category.
- Home page title: "Laid Off from Microsoft → Building MyNewWish: A Real Restart Journey | Canhua Li".
- Target phrases: "laid off from Microsoft", "tech layoff journey", "starting a business after layoff", "AI engineer job search 2026". Each level page also targets its own topic phrase.

## 5. Pages & URLs

| Path | Content |
|---|---|
| `/` | 🗺️ Timeline (home) |
| `/lessons` | 📖 Lessons, grouped by topic |
| `/achievements` | 🏆 Achievements: badges and the full list of automatic items |
| `/workbench` | Workbench: a map of the AI dev setup (what runs where and who can reach it), how each task gets done, why it is secure, why Cloudflare and why MCP. Data in `src/data/workbench.ts`; never ports, private URLs or auth settings |
| `/demos` | Demos: every public game, site, YouTube channel and GitHub repo since Day 0, newest first |
| `/profile` | The career profile (standalone: top nav and footer, no HUD or tabs) |
| `/profile.json`, `/profile.md`, `/llms.txt` | The same profile for AI agents: JSON Resume, markdown, and an llms.txt index |
| `/levels/<slug>` | One page per level, 300–800 words. **These URLs are flat and never change.** |
| `/worlds/<id>` | Thin hub page for each World (for example `2026-11` or `2026-w50`), with a canonical URL |

On the timeline, clicking a level opens its card in place and updates the URL to `/levels/<slug>` (history push), so every card can be shared.

## 6. HUD (sticky top bar)

| Stat | Rule |
|---|---|
| 💸 Spent | Sum of **actual ledger charges**, to the cent. Disputed charges are shown as "(incl. $X disputed)". When 💸 is tapped, a breakdown by category appears. |
| 📅 Day N | Days since 2026-10-21 (Day 0). It is calculated in the browser, and the HTML holds the build-time value. |
| 🪙 Earned | Income from own work only: business revenue, YouTube revenue, contract work. Excludes severance and benefits. It is $0 today, shown as "$0 — so far". |
| 🏆 Achievements | Count of achievements |

Freshness: 📅 Day N always counts up live in the browser. 💸, 🪙, 🏆 and the automatic data are frozen at build time and show a small "updated <build date>" note. On production that date is the last promote.

Tabs below the HUD: **🗺️ Timeline | 📖 Lessons | 🏆 Achievements | Workbench | Demos**.

## 7. Timeline (level map)

- A vertical, winding path, **newest at the top**, ordered by date in reverse.
- At the top: up to **3 🔒 Goal** levels, then **▶ In progress** (current status).
- **Worlds** are calculated at build time from dates. A month with 6 or fewer levels is one World. A month with more than 6 levels is split into ISO weeks (starting Monday), clipped to that month.
- The current World is expanded. Past Worlds are collapsed banners showing dates, number of levels, $ spent in that World, days covered, and an optional "Boss:" line you name by hand. A collapsed banner expands on click.
- Automatic achievements (Section 9) appear between levels as small 🪙 **pickups**, not as full levels.
- A "Starting inventory" card sits at the bottom, before Day 0.

### Level model

Each level has:
- **`type`** (badge and color): `cleared` ✅ · `boss` ⚔️ · `experiment` 🧪 · `trap` 🪤 · `goal` 🔒
- **`opens`**: `card` (expands in place) · `game` (links to or embeds a playable game) · `link` (external site)

## 8. Lessons

- Each level has 0 or more lessons (a one-line takeaway plus an optional note).
- `/lessons` groups them by topic: **AI tools · Starting a business · Content creation · Job search · Money**.
- Every lesson links back to the level it came from.

## 9. Achievements

- **Automatic, fetched at build time:**
  - **GitHub:** public, non-fork repos created after 2026-10-21 in `MyNewWish` and `licanhuadev`, read from the unauthenticated REST API. Private repos are left out automatically.
  - **YouTube:** each channel's public RSS feed, which gives the latest ~15 videos.
  - If a fetch fails, the build uses the last successful snapshot committed to `src/data/cache/` instead of failing.
- **Hand-entered:** LLC filed, domain claimed, Bear Bright on itch.io, 1,000 subscribers, and similar.
- **Badges:** first repo, 5 repos, first video, 10, 50 and 100 videos, first dollar earned, and similar.
- Subscriber counts are typed by hand with an "as of" date. RSS does not include them.

## 10. Data files (the only things to edit)

```
src/data/levels.ts      Level[]        hand-written story
src/data/ledger.ts      Charge[]       actual charges, to the cent
src/data/income.ts      Income[]       earnings (empty for now)
src/data/achievements.ts Achievement[] hand-entered achievements
src/data/channels.ts    Channel[]      YouTube channels plus subscribers "as of"
src/data/site.ts        start date, links, goals
```

```ts
type LevelType = 'cleared' | 'boss' | 'experiment' | 'trap' | 'goal';
type Opens = 'card' | 'game' | 'link';

interface Level {
  slug: string;              // permanent URL
  date: string;              // ISO; `endDate?` for ranges
  title: string;
  type: LevelType;
  opens: Opens;
  summary: string;           // one line on the map
  body: string;              // markdown, 300–800 words
  url?: string;
  links?: { label: string; href: string }[];
  video?: { id: string; start?: number };
  experiment?: { hypothesis: string; a: string; b: string; result: string };
  goal?: { progress?: number; target?: number; unit?: string };
  lessons?: { text: string; topic: Topic; note?: string }[];
  stats?: { label: string; value: string; asOf: string }[];
  private?: boolean;         // card only, never link the repo
  seo: { title: string; description: string; keyphrase: string };
}

type Category = 'ai-tools' | 'company-legal' | 'domain-web' | 'publishing' | 'hardware' | 'traps';
interface Charge {
  date: string; item: string; amount: number; category: Category;
  level?: string;            // slug
  status?: 'paid' | 'disputed' | 'refunded' | 'refund-denied';
  recurring?: { every: 'month' | 'year'; next?: string }; // hint only, never added to totals
}
```

## 11. Cost ledger (as of 2026-12-13)

| Date | Day | Item | Amount | Category | Status |
|---|---|---|---|---|---|
| 2026-10-24 | 3 | Claude Pro, month 1 | 22.06 | AI tools | paid |
| 2026-11-09 | 19 | Washington LLC registration | 200.00 | Company & legal | paid |
| 2026-11-11 | 21 | mynewwish.com domain (Squarespace, 3-year registration) | 59.56 | Domain & web | paid |
| 2026-11-18 | 28 | WA Department of Revenue | 82.37 | Company & legal | paid |
| 2026-11-24 | 34 | Claude Pro, month 2 | 22.06 | AI tools | paid |
| 2026-12-03 | 43 | Claude Max upgrade | 94.82 | AI tools | paid |
| 2026-12-12 | 52 | Google Play Console account | 25.00 | Publishing & stores | paid |
| 2026-12-12 | 52 | Google developer account (not needed; Gemini's advice) | 25.00 | Traps | disputed |
| | | **Total** | **530.87** | | incl. $25 pending |

Update 2026-12-17 (Day 57): Google refunded the $25 Traps charge. The ledger marks it `refunded`, so Spent is now $505.87 with nothing disputed.

Update 2026-12-22 (Day 62): bought a Mac mini (24 GB) at Best Buy for $1,314.26, in a new Hardware category. Spent is now $1,820.13.

Starting inventory ($0, owned before Day 0): RTX 4080 GPU (powers video creation and the YouTube channels), the Doodle Family Sing-Along and Kids' Bedtime Picture Book Stories channels, and the OpenMontage pipeline.

## 12. Initial levels (newest first)

| Date | Day | Type | Opens | Level |
|---|---|---|---|---|
| — | — | 🔒 goal | card | Publish Bear Bright on Google Play (Android build ready) |
| — | — | 🔒 goal | link | Kids' Bedtime Picture Book Stories: 1,000 subscribers for monetization (568/1000 as of Dec 13) |
| now | 53 | ▶ | card | In progress: job hunting and building MyNewWish |
| Dec 7–13 | 47–53 | 🧪 experiment | card | Ink vs crayon: Doodle Family (A, ink, 214 videos, not catching on) vs Kids' Bedtime (B, crayon, +5 subs this week). Crayon feels friendlier to moms. Pipeline: OpenMontage. |
| Dec 12 | 52 | 🪤 trap | card | Gemini sent me to the wrong Google console: −$25, disputed |
| Dec 12 | 52 | ✅ cleared | game | Shipped Bear Bright: web ✅ · itch.io ✅ · Android build ✅ · Google Play 🔒 |
| Dec 11 | 51 | ⚔️ boss | card | The off-key Old MacDonald: ACE-Step's hard-coded E minor; fixed with E major at 96 bpm; PR comfy-gateway#74; video embedded starting at 0:41 (564 views as of Dec 13) |
| Dec 9 | 49 | ✅ cleared | link | chorus-tts: self-hosted GPU text-to-speech |
| Dec 8–11 | 48–51 | ✅ cleared | card | Rebuilt my résumé with ai-job-search + Claude Code (private copy → link to upstream) |
| Dec 8 | 48 | ✅ cleared | link | Launched my profile site |
| Dec 4 | 44 | ✅ cleared | game | games.mynewwish.com: free, ad-free browser games |
| Dec 4 | 44 | ✅ cleared | link | comfy-gateway: local ComfyUI as an OpenAI API and MCP server |
| Dec 3 | 43 | ✅ cleared | card | Upgraded to Claude Max: spending more because I'm building more |
| Dec 1 | 41 | ✅ cleared | card | VideoAgent: AI story-to-video studio (private, card only) |
| Nov 18 | 28 | ✅ cleared | card | Got my WA business license and launched the GitHub org |
| Nov 16 | 26 | 🪤 trap | card | Failed the Stripe OA → built a HackerRank practice app (with demo video) |
| Nov 11 | 21 | ✅ cleared | card | Claimed my corner of the internet: mynewwish.com |
| Nov 9 | 19 | ✅ cleared | card | Filed MyNewWish LLC in Washington |
| Oct 26 | 5 | ✅ cleared | link | Started The AI Engineer Interview channel (13 videos, 4 subscribers) |
| Oct 24 | 3 | ✅ cleared | card | Enrolled in Claude Pro |
| Oct 21 | 0 | ✅ cleared | card | Laid off from Microsoft |

Resulting Worlds: **October 2026** (3 levels) · **November 2026** (4) · December has more than 6 levels, so it splits into **Dec 1–6** and **Dec 7–13**.

Interview milestones: skipped for now.

## 13. Out of scope for v1

Built-in mini-games, a Chinese translation, automatic subscriber counts (YouTube Data API), comments, and any backend.

## 14. Content workflow

Claude drafts each level page and its lessons from these facts. Canhua edits them for voice before launch. Adding a level or charge later means editing one data file and pushing to `main`. When it looks right, run "Promote to release" to update production.

## 15. UX (approved design)

Design canvas: https://claude.ai/artifact/V2EXKkstrMsmQ1DnhPNRZj (private; two clickable artboards, "Home" and "Level page"). Where the canvas and this section differ, this section wins.

### Top navigation (every page)

Left: the **"New Journey · Canhua Li"** wordmark, which links home. Right, in this order:

1. **Profile**, linking to `/profile/` on this site.
2. **Your ideas**, linking to the repo's issues filtered by `label:idea`.
3. **GitHub** (with the GitHub mark), linking to the repo.
4. **Share**: a button that opens a menu (below).
5. **Hire me**: the accent-colored button, linking to LinkedIn.

The games site is **not** in the top navigation. It is reached through its level on the timeline.

On level pages the top bar is compact. It shows the wordmark, the four HUD numbers inline, then Your ideas, GitHub and **Share level**.

### Share

- **Phones and other devices with a native share sheet:** the button calls `navigator.share({ title, text, url })` first.
- **Otherwise:** a menu titled "Share this journey" with **LinkedIn** (`share-offsite`), **X** (`intent/tweet` with prefilled text), **Facebook** (`sharer.php`) and **Copy link**. After copying, the button reads "Link copied".
- Home shares `https://newjourney.mynewwish.com/`, with the X text "Laid off from Microsoft, building MyNewWish: a real restart, one level at a time".
- A level page shares its own `/levels/<slug>` URL, so the preview uses that level's generated share image (Section 4).
- The menu closes on Escape or an outside click, and keyboard focus returns to the button.
- Share URLs always use the production domain, also in the ghpages build.

### Home (`/`), top to bottom

1. **Hero:** the H1 "Laid off from Microsoft. / Building MyNewWish." and a one-paragraph intro: real restart, every date, dollar and mistake is real, open to AI engineer roles.
2. **Sticky HUD:** four tiles (Spent, Day N, Earned, Achievements), as in Section 6.
   - Tapping Spent opens bars by category, with Traps in the trap color.
   - Under the tiles are the tabs Timeline | Lessons | Achievements | Workbench | Demos (the row scrolls sideways on phones). The current tab is shown by an underline and `aria-current="page"`, and each tab is its own URL (Section 5).
3. **Timeline:**
   - Goal cards with a lock icon, a progress bar and a note.
   - A blue "In progress · Day N" strip.
   - The current World heading: name, days, number of levels, $ spent and the Boss line.
   - The winding path: a dashed center rail with numbered level nodes, the node ring in the type color. Level numbers count from 1 (oldest).
     - Cards alternate left and right. Each card shows a type badge, date and Day, title, a one-line summary, what it opens ("Open card" / "Play game" / "Visit site") and its cost.
     - Coins sit centered on the rail between levels.
     - Below 700px wide, the rail moves to the left and all cards sit to its right.
   - Collapsed past Worlds: a banner with "Show levels"; when opened, each level is a compact row.
   - The Starting inventory card.
4. **Level card (overlay):** opens in place and pushes `/levels/<slug>`.
   - It shows the type badge with level number, date and Day, the title and a short story.
   - Then, where the level has them: a lightweight video, the cost line ("This level cost …"), the lesson, and link buttons.
   - It ends with **"Read the full story →"**, linking to the level page.
   - The close button is 44px. Closing returns focus to the card that opened it.
5. **Your ideas section:** sits above the footer on all five tabs. It has the label "YOUR IDEAS", the heading "What should MyNewWish build next?" and a short invitation that says a free GitHub account is needed, with two buttons:
   - **Share an idea:** `issues/new?labels=idea&template=idea.yml`
   - **See all ideas:** `issues?q=is:issue+label:idea`
6. **Footer:** "Canhua Li · MyNewWish LLC · Built in public with Claude Code".

### Lessons (`/lessons`)

An intro line, then one section per topic, each with its lesson count. Lesson cards are shown in a grid. Each card ends with a link "From level N · Type: Title →".

### Achievements (`/achievements`)

- A summary line: "N earned · M still locked".
- A grid of badges. Earned badges have a solid border and an accent disc. Locked badges have a dashed border, muted colors and their progress (for example "568 / 1,000").
- Then "Picked up automatically": date, kind (Repo/Video) and title, each linking out.

### Level page (`/levels/<slug>`)

- **Article column:** a breadcrumb (Timeline › World › Level N), then the type badge and a date / Day / reading-time line, the H1 and the standfirst.
- **Body:** the lightweight video where the level has one (with the view count and its "as of" date), then the story under H2s such as "The problem / The fight / The fix", then the lesson callout in the type tint, the link buttons, and previous / next level cards.
- **Side column:** level stats, a preview of the share image, and a "Hiring an AI engineer? Let's talk" button.
- On phones the side column stacks under the article.

### Repo additions for Your ideas

- `.github/ISSUE_TEMPLATE/idea.yml`: an issue form titled "Idea for MyNewWish", which adds the `idea` label automatically. Its fields:
  - **What should I build?** (required)
  - **Who is it for?**
  - **Why does it matter to you?**
  - **Anything else?** (links, examples)
- `.github/ISSUE_TEMPLATE/config.yml`: `blank_issues_enabled: false`.
- The label `idea` (create it once with `gh label create idea`).
- **Optional later:** a `feedback` label and form, if "Ideas & feedback" is wanted.

### Accessibility notes from the design

- Every clickable item is a real `<button>` or `<a>`, with touch targets of at least 44px.
- Collapsible items and menus use `aria-expanded`.
- The overlay is `role="dialog"` with `aria-modal`.
- Decorative SVGs are `aria-hidden`.
- Light mode is designed. Dark mode uses the Section 3 colors and still needs a visual pass during the build.

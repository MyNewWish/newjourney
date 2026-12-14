# newjourney: developer notes

For the story, see [README.md](README.md). The post-layoff journey site, served at https://newjourney.mynewwish.com. The design spec is `docs/SPEC.md`.

## Edit data

Everything on the site comes from the files in `src/data/` (types in `src/data/types.ts`):

| File | Holds |
|---|---|
| `levels.ts` | The levels: the hand-written story |
| `ledger.ts` | Actual charges, to the cent |
| `income.ts` | Earnings from your own work |
| `site.ts` | Site settings: start date, World bosses, In progress, starting inventory and the like |

Add or change an entry, then run `npm run check` and `npm test`, and push to `main`.

## Preview

- **Locally:** `npm ci`, then `npm run dev` (live reload) or `npm run build && npm run preview` (the production build).
  To check the GitHub Pages build, set `DEPLOY_TARGET=ghpages` before `npm run build`.
- **GitHub Pages:** the "GitHub Pages preview" workflow rebuilds https://mynewwish.github.io/newjourney/ on every push to `main`,
  every 6 hours (so "Day N" stays current) and on manual run. It is skipped while the repo is private,
  because Pages on a private repo needs a paid plan.

## Promote to production

Production is Cloudflare Pages, which deploys the `release` branch. When the preview looks right, open
**Actions → Promote to release → Run workflow**. It fast-forwards `release` to `main`, and Cloudflare deploys it.
It fails if `release` has commits that `main` doesn't; never commit to `release` directly.

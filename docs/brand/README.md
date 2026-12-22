# MyNewWish logo

The mark is a dotted journey path that rises to a four-point wish star. The dots echo the level map on the timeline.

| File | Use |
|---|---|
| `mynewwish-mark.svg` | The mark alone (64×64, accent `#2f5bd3` tile, white path and star) |
| `mynewwish-logo.svg` | Mark and the "MyNewWish" wordmark, for light backgrounds |
| `mynewwish-linkedin-300.png` | LinkedIn company page logo (300×300 PNG, full square) |
| `mynewwish-logo-1024.png` | App store and developer console icon (1024×1024 PNG, full square), e.g. TikTok |
| `mynewwish-logo-dark.svg` | The same for dark backgrounds (tile `#8aa8ff`, ink `#e9eaee`) |

The wordmark is Space Grotesk 700, outlined to paths, so the files need no font.

On the site: `public/favicon.svg`, `public/favicon.ico` (32px), `public/apple-touch-icon.png` (180px),
`public/mynewwish-logo-512.png` (the `Organization` logo in JSON-LD), the header mark in `TopNav.astro`,
and the mark on every share card.

All of these come from one geometry in `scripts/brand-assets.mjs`. To change the logo, edit that script and run:

```bash
npm run brand
```

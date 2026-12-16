# Showcase levels with emoji pictures

Spec Section 3 keeps emoji out of the UI and gives every level page the same plain layout. A game launch reads better as a store page: screenshots, tags, key numbers and a Play button. So a level can now have a **showcase**: Astro panels in the game's own colors, placed under the summary and at the end of named sections (`src/components/showcase/index.ts`, keyed by slug). The first is Shipped Billionaire Race, in its navy and gold.

Showcases use emoji, but as pictures: Fluent Emoji Flat SVGs (MIT, Microsoft), copied into `src/assets/emoji/` with their license. There are still no emoji characters in the HTML, so the built-site test for them stays, and the pictures look the same on every device.

The level text stays in `levels.ts`, so the 300–800 word rule, SEO, the RSS feed, the timeline card and the share image don't change. A showcase only adds pictures and panels around that text.

## Considered options

- **Emoji characters:** no files to keep, but they look different on every system and break the "no emoji" rule everywhere.
- **An emoji font or CDN:** another request per page, and a third-party host on a site that loads nothing it doesn't need.
- **Local Fluent Emoji SVGs, only in showcases (chosen):** a few KB each, the same on every device, and the rest of the site keeps its look.

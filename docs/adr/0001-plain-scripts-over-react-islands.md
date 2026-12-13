# Plain scripts over React islands

Spec Section 3 asks for React islands for the interactive parts: the level map, the cards that open, the HUD counters and the cost breakdown. We built each of them as a small plain `<script>` in its Astro component instead (`LevelCards.astro`, `Hud.astro`, `DayN.astro`, `ShareMenu.astro`, `Video.astro`), and keep the installed `@astrojs/react` integration for a part that later needs real client state.

Why: every feature in the spec works this way, the scripts are a few lines each and ship far less JavaScript than React, and nothing needs hydrating, so the HTML is complete and usable before any script runs (which also helps the Lighthouse pass). Framer Motion is dropped with the islands.

## Considered options

- **React islands, as specced:** more code and a React runtime per page for toggles, a dialog and a day counter.
- **Plain scripts (chosen):** less code, no hydration, progressive enhancement by default.

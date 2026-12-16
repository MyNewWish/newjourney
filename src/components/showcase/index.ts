// Showcases: game-store panels for a few levels (spec Section 3, ADR 0003). Keyed by level slug.
// `after` places a part at the end of the section with that "## " heading; `top` goes under the summary.
// `icons` puts a Fluent Emoji picture before a heading.
import BillionaireRace from './BillionaireRace.astro';

export type Part = 'top' | 'why' | 'shots' | 'limits';

export interface Showcase {
  Component: typeof BillionaireRace;
  top?: Part;
  after: Record<string, Part>;
  icons: Record<string, string>;
}

export const showcases: Record<string, Showcase> = {
  'shipped-billionaire-race': {
    Component: BillionaireRace,
    top: 'top',
    after: { 'Why I built it': 'why', 'How it plays': 'shots', "What doesn't work yet": 'limits' },
    icons: {
      'How it plays': 'video_game',
      'Why I built it': 'thinking_face',
      "What doesn't work yet": 'electric_plug',
      'Where it shipped': 'rocket',
      'What it cost': 'dollar_banknote',
      'Play it': 'crossed_swords',
      'If you are building a small game': 'light_bulb',
    },
  },
};

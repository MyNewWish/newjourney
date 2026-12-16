import type { Demo } from './demos';

// The Shipped strip on the home page: every game from Demos, newest first, by its own name. Pure: no I/O.

export interface ShippedGame {
  name: string;
  description: string;
  url: string;
  links: { label: string; href: string }[]; // other places to get it, for example itch.io
}

// A level title says what happened ("Shipped Bear Bright"); the strip wants the game's own name.
const gameName = (title: string) => title.replace(/^Shipped\s+/i, '');

const sameUrl = (a: string, b: string) => a.replace(/\/$/, '') === b.replace(/\/$/, '');

// `hub` is the games site that lists the games; it gets its own link under the strip, not a card.
export function shippedGames(demos: Demo[], hub?: string): ShippedGame[] {
  return demos
    .filter((d) => d.kind === 'game' && !(hub && sameUrl(d.url, hub)))
    .map((d) => ({ name: gameName(d.name), description: d.description, url: d.url, links: d.links }));
}

// schema.org VideoGame entries, so search engines read the strip as a list of games by the company.
export const gamesJsonLd = (games: ShippedGame[], publisherId: string) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Games by MyNewWish',
  itemListElement: games.map((g, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'VideoGame',
      name: g.name,
      description: g.description,
      url: g.url,
      ...(g.links.length ? { sameAs: g.links.map((k) => k.href) } : {}),
      gamePlatform: 'Web browser',
      applicationCategory: 'Game',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': publisherId },
    },
  })),
});

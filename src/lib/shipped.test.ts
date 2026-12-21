import { describe, expect, it } from 'vitest';
import type { Demo } from './demos';
import { gamesJsonLd, shippedGames } from './shipped';
import { demos } from '../data/automatic';
import { GAMES_HUB } from './links';

const demo = (kind: Demo['kind'], name: string, url: string, links: Demo['links'] = []): Demo => ({
  date: '2026-12-01', kind, name, description: `${name} summary`, url, links,
});

describe('shippedGames', () => {
  it('keeps only games, in the order given, and drops the hub', () => {
    const result = shippedGames(
      [
        demo('game', 'Shipped Two', 'https://two.example/'),
        demo('repo', 'repo', 'https://github.com/a/b'),
        demo('game', 'Hub', 'https://hub.example'),
        demo('game', 'One', 'https://one.example/', [{ label: 'itch.io', href: 'https://itch.example/one' }]),
      ],
      'https://hub.example/',
    );
    expect(result).toEqual([
      { name: 'Two', description: 'Shipped Two summary', url: 'https://two.example/', links: [] },
      { name: 'One', description: 'One summary', url: 'https://one.example/', links: [{ label: 'itch.io', href: 'https://itch.example/one' }] },
    ]);
  });

  it('describes each game as a free browser VideoGame from the publisher', () => {
    const ld = gamesJsonLd(shippedGames([demo('game', 'One', 'https://one.example/', [{ label: 'itch.io', href: 'https://itch.example' }])]), 'org');
    expect(ld.itemListElement[0]).toMatchObject({
      position: 1,
      item: { '@type': 'VideoGame', name: 'One', url: 'https://one.example/', sameAs: ['https://itch.example'], publisher: { '@id': 'org' } },
    });
  });
});

describe('seed shipped games (regression)', () => {
  it('lists Sleigh Drop, then Billionaire Race, then Bear Bright', () => {
    expect(shippedGames(demos, GAMES_HUB).map((g) => [g.name, g.url])).toEqual([
      ['Sleigh Drop', 'https://lab.mynewwish.com/sleigh-drop/'],
      ['Billionaire Race', 'https://billionaire-race.mynewwish.com/'],
      ['Bear Bright', 'https://bearbright.mynewwish.com/'],
    ]);
  });
});

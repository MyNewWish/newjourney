import { describe, expect, it } from 'vitest';
import { shareLinks } from './links';

describe('shareLinks', () => {
  it('builds LinkedIn, X and Facebook share URLs with the encoded page URL and X text', () => {
    expect(shareLinks('https://newjourney.mynewwish.com/', 'Laid off from Microsoft, building MyNewWish: a real restart')).toEqual({
      linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fnewjourney.mynewwish.com%2F',
      x: 'https://twitter.com/intent/tweet?url=https%3A%2F%2Fnewjourney.mynewwish.com%2F&text=Laid%20off%20from%20Microsoft%2C%20building%20MyNewWish%3A%20a%20real%20restart',
      facebook: 'https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fnewjourney.mynewwish.com%2F',
    });
  });
});

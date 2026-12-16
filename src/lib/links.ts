// Outbound links (spec Section 15). Share URLs always use production, also on the GitHub Pages preview.
export const PRODUCTION = 'https://newjourney.mynewwish.com';
export const REPO = 'https://github.com/MyNewWish/newjourney';
export const PROFILE = '/profile/'; // internal: wrap in withBase
export const LINKEDIN = 'https://www.linkedin.com/in/licanhua';
export const GITHUB = 'https://github.com/licanhua';
// MyNewWish LLC's own accounts, shown as icons in the top nav.
export const COMPANY_X = 'https://x.com/mynewwishllc';
export const COMPANY_FACEBOOK = 'https://www.facebook.com/mynewwish/';
export const COMPANY_LINKEDIN = 'https://www.linkedin.com/company/my-new-wish-llc';
export const COMPANY_EMAIL = 'social@mynewwish.com';
// The browser games hub; its own games are listed one by one in the Shipped strip.
export const GAMES_HUB = 'https://games.mynewwish.com';
export const IDEAS = `${REPO}/issues?q=is%3Aissue+label%3Aidea`;
export const NEW_IDEA = `${REPO}/issues/new?labels=idea&template=idea.yml`;
export const HOME_SHARE_TEXT = 'Laid off from Microsoft, building MyNewWish: a real restart, one level at a time';

export function shareLinks(url: string, text: string) {
  const u = encodeURIComponent(url);
  return {
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
    x: `https://twitter.com/intent/tweet?url=${u}&text=${encodeURIComponent(text)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
  };
}

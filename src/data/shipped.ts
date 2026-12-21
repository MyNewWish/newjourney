// The home page's Shipped strip, built from Demos: a new game level shows up here with no other change.
import type { ImageMetadata } from 'astro';
import { demos } from './automatic';
import { GAMES_HUB } from '../lib/links';
import { shippedGames } from '../lib/shipped';
import bearBrightShot from '../assets/achievements/bearbright.jpg';
import billionaireRaceShot from '../assets/achievements/billionaire-race.jpg';
import fanoutShot from '../assets/shipped/fanout.jpg';
import sleighDropShot from '../assets/shipped/sleigh-drop.gif';
import wishboxMcpShot from '../assets/shipped/wishbox-mcp.jpg';
import ytMcpShot from '../assets/shipped/yt-mcp.jpg';

export const shipped = shippedGames(demos, GAMES_HUB);

// Tools I built and use myself, shown in the Shipped strip before the games. Hand-entered, newest first.
// They are not games, so they stay out of the VideoGame JSON-LD and the footer's games list.
export interface ShippedTool {
  name: string;
  description: string;
  url: string;
  action: string; // the button text
  highlights: string[];
  links?: { label: string; href: string }[]; // extra links after the button, such as a video
}

export const tools: ShippedTool[] = [
  {
    name: 'wishbox-mcp',
    description: 'Carry notes between your AI sessions and clients, from Claude Code to claude.ai on your phone, with no copy and paste. Four tools, used only when a message starts with "wishbox".',
    url: 'https://github.com/MyNewWish/wishbox-mcp',
    action: 'Get wishbox-mcp',
    highlights: ['Free', 'Cloudflare', 'MCP'],
    links: [{ label: 'Watch the video', href: 'https://www.youtube.com/watch?v=WrF9-QFwxMo' }],
  },
  {
    name: 'yt-mcp',
    description: 'Upload videos to your YouTube channels from Claude Code or any MCP client. Runs on your machine in Docker, and your Google logins stay inside it.',
    url: 'https://github.com/MyNewWish/yt-mcp',
    action: 'Get yt-mcp',
    highlights: ['Free', 'Docker · 55 MB', 'MCP'],
    links: [{ label: 'Watch the video', href: 'https://www.youtube.com/watch?v=rVcf_DGHLw4' }],
  },
  {
    name: 'Fanout',
    description: 'A free, open-source social media scheduler. Write a post once and send it to Bluesky, X, LinkedIn, Facebook and more. I use it for my own posts.',
    url: 'https://github.com/MyNewWish/fanout',
    action: 'Get Fanout',
    highlights: ['Free', 'Tested', 'MCP'],
    links: [{ label: 'Watch the video', href: 'https://www.youtube.com/watch?v=R7QYojIhYo0' }],
  },
];

// Optional screenshots by game or tool URL; one without gets a plain title card.
export const screenshots: Record<string, ImageMetadata> = {
  'https://github.com/MyNewWish/wishbox-mcp': wishboxMcpShot,
  'https://github.com/MyNewWish/yt-mcp': ytMcpShot,
  'https://github.com/MyNewWish/fanout': fanoutShot,
  'https://lab.mynewwish.com/sleigh-drop/': sleighDropShot,
  'https://billionaire-race.mynewwish.com/': billionaireRaceShot,
  'https://bearbright.mynewwish.com/': bearBrightShot,
};

// The workbench page: what runs where, who can reach it, and the path each task takes.
// Names, places and repo links only. Never add ports, private URLs or auth settings: the page is public.
export interface WorkbenchNode {
  id: string;
  name: string;
  note: string;
  repo?: string; // no repo: not a project, for example my phone or YouTube
  mine?: boolean; // built by me; otherwise "Open source I use"
}

export interface WorkbenchZone {
  id: string;
  name: string;
  access: string; // who can reach it
  column: 1 | 2 | 3;
  wide?: boolean; // spans columns 2 and 3
  nodes: WorkbenchNode[];
}

export interface WorkbenchTask {
  id: string;
  name: string;
  steps: { text: string; nodes: string[] }[];
  edges: string[]; // "from--to" zone ids
}

const ORG = 'https://github.com/MyNewWish';

// Top to bottom: how I get in, where agents run, the MCP servers, where the work ends up.
export const tiers: { label: string; zones: WorkbenchZone[] }[] = [
  {
    label: 'How I get in',
    zones: [
      { id: 'anywhere', name: 'Cloud access', access: 'From anywhere', column: 1, nodes: [{ id: 'phone', name: 'Phone or browser', note: 'The Claude app' }] },
      { id: 'desk', name: 'Local dev access', access: 'At my desk', column: 2, wide: true, nodes: [{ id: 'terminal', name: 'My dev machine', note: 'Claude Code' }] },
    ],
  },
  {
    label: 'Where agents run',
    zones: [
      {
        id: 'claude-cloud',
        name: 'Claude cloud',
        access: 'A fresh machine each time, none of my files',
        column: 1,
        nodes: [
          { id: 'sketchboard', name: 'sketchboard', note: 'Rough ideas, with a /brainstorm skill', repo: `${ORG}/sketchboard`, mine: true },
          { id: 'wiki', name: 'ai-creation-wiki', note: 'What I learn, as a Karpathy-style LLM wiki', repo: `${ORG}/ai-creation-wiki`, mine: true },
        ],
      },
      {
        id: 'local',
        name: 'Local sessions',
        access: 'Only me, at my desk',
        column: 2,
        nodes: [{ id: 'claude-code', name: 'Claude Code', note: 'Work that has to happen on the machine itself' }],
      },
      {
        id: 'devcontainers',
        name: 'Devcontainers',
        access: 'Restricted, away from the rest of my machine',
        column: 3,
        nodes: [
          { id: 'opengame', name: 'OpenGame', note: 'Game development', repo: 'https://github.com/nexu-io/opengame' },
          { id: 'ohmygame', name: 'ohmygame', note: 'Game development', repo: 'https://github.com/WhiteTowerAI/ohmygame' },
          { id: 'openmontage', name: 'OpenMontage', note: 'Video production', repo: 'https://github.com/licanhuadev/OpenMontage' },
          { id: 'ai-job-search', name: 'ai-job-search', note: 'Résumés and job search', repo: 'https://github.com/ai-job-search-dev/ai-job-search' },
        ],
      },
    ],
  },
  {
    label: 'MCP servers',
    zones: [
      {
        id: 'cloudflare',
        name: 'Cloudflare',
        access: 'Cloud MCP: any session can call it',
        column: 1,
        nodes: [
          { id: 'fanout', name: 'Fanout', note: 'Posts to social networks, from any MCP client', repo: `${ORG}/fanout`, mine: true },
          { id: 'wishbox', name: 'wishbox-mcp', note: 'Carries notes between sessions', repo: `${ORG}/wishbox-mcp`, mine: true },
        ],
      },
      {
        id: 'docker',
        name: 'Docker',
        access: 'Local MCP: local sessions and devcontainers',
        column: 2,
        nodes: [
          { id: 'yt-mcp', name: 'yt-mcp', note: 'Uploads to YouTube', repo: `${ORG}/yt-mcp`, mine: true },
          { id: 'chorus-tts', name: 'chorus-tts', note: 'Voices, on the GPU from inside Docker', repo: `${ORG}/chorus-tts`, mine: true },
        ],
      },
      {
        id: 'host',
        name: 'Host machine',
        access: 'Local MCP: local sessions and devcontainers',
        column: 3,
        nodes: [
          { id: 'comfy-gateway', name: 'comfy-gateway', note: 'The MCP server in front of ComfyUI', repo: `${ORG}/comfy-gateway`, mine: true },
          { id: 'comfyui', name: 'ComfyUI', note: 'Images, video and music on my RTX 4080', repo: 'https://github.com/Comfy-Org/ComfyUI' },
        ],
      },
    ],
  },
  {
    label: 'Where it ends up',
    zones: [
      { id: 'social', name: 'Social networks', access: 'Through Fanout', column: 1, nodes: [{ id: 'social-posts', name: 'LinkedIn, Facebook, Instagram, Threads, TikTok and Bluesky', note: 'Posts' }] },
      { id: 'youtube', name: 'YouTube', access: 'Through yt-mcp', column: 2, nodes: [{ id: 'channels', name: 'My channels', note: 'Videos' }] },
    ],
  },
];

// Lines between one tier and the next, as "from--to" zone ids.
export const edges: string[][] = [
  ['anywhere--claude-cloud', 'desk--local', 'desk--devcontainers'],
  [
    'claude-cloud--cloudflare',
    'local--cloudflare', 'local--docker', 'local--host',
    'devcontainers--cloudflare', 'devcontainers--docker', 'devcontainers--host',
  ],
  ['cloudflare--social', 'docker--youtube'],
];

export const tasks: WorkbenchTask[] = [
  {
    id: 'idea',
    name: 'Catch an idea on my phone',
    steps: [
      { text: 'I open a Claude cloud session from my phone.', nodes: ['phone'] },
      { text: 'The /brainstorm skill in sketchboard asks me questions and writes a design doc.', nodes: ['sketchboard'] },
    ],
    edges: ['anywhere--claude-cloud'],
  },
  {
    id: 'learn',
    name: 'Save something I learned',
    steps: [
      { text: 'I give what I found to a Claude cloud session.', nodes: ['phone'] },
      { text: 'Claude files it in ai-creation-wiki, my knowledge source.', nodes: ['wiki'] },
    ],
    edges: ['anywhere--claude-cloud'],
  },
  {
    id: 'game-art',
    name: 'Generate an image in OpenGame',
    steps: [
      { text: 'OpenGame, in its devcontainer, asks comfy-gateway for an image over MCP.', nodes: ['terminal', 'opengame'] },
      { text: 'comfy-gateway runs the matching ComfyUI workflow.', nodes: ['comfy-gateway'] },
      { text: 'ComfyUI draws it on the RTX 4080, and the image goes back to OpenGame.', nodes: ['comfyui'] },
    ],
    edges: ['desk--devcontainers', 'devcontainers--host'],
  },
  {
    id: 'game-upload',
    name: 'Upload a video from OpenGame',
    steps: [
      { text: 'OpenGame hands the video and its title to yt-mcp.', nodes: ['terminal', 'opengame'] },
      { text: 'yt-mcp uploads it to YouTube. The Google login never leaves yt-mcp.', nodes: ['yt-mcp', 'channels'] },
    ],
    edges: ['desk--devcontainers', 'devcontainers--docker', 'docker--youtube'],
  },
  {
    id: 'video',
    name: 'Make and publish a video',
    steps: [
      { text: 'OpenMontage runs the production in its devcontainer.', nodes: ['terminal', 'openmontage'] },
      { text: 'Pictures and music come from comfy-gateway, and voices from chorus-tts.', nodes: ['comfy-gateway', 'comfyui', 'chorus-tts'] },
      { text: 'yt-mcp uploads the finished video to YouTube.', nodes: ['yt-mcp', 'channels'] },
    ],
    edges: ['desk--devcontainers', 'devcontainers--host', 'devcontainers--docker', 'docker--youtube'],
  },
  {
    id: 'announce',
    name: 'Announce it',
    steps: [
      { text: 'I ask any session, in the cloud or on my machine, to write the post.', nodes: ['phone', 'terminal'] },
      { text: 'Fanout sends it to LinkedIn, Facebook, Instagram, Threads, TikTok and Bluesky. The social logins never leave Fanout.', nodes: ['fanout', 'social-posts'] },
    ],
    edges: [
      'anywhere--claude-cloud', 'desk--local', 'desk--devcontainers',
      'claude-cloud--cloudflare', 'local--cloudflare', 'devcontainers--cloudflare', 'cloudflare--social',
    ],
  },
];

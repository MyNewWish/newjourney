import type { Level } from './types';

// Hand-written story, oldest first. Order matters only for levels on the same date
// (earlier entry = lower level number). Bodies are drafts from the facts in the spec (Sections 11–12):
// Canhua edits them for voice before launch. The first paragraph of each body is the card's short story.
export const levels: Level[] = [
  {
    slug: 'laid-off-from-microsoft',
    date: '2026-10-21',
    title: 'Laid off from Microsoft',
    type: 'cleared',
    opens: 'card',
    summary: 'My last day at Microsoft. Day 0 of a new journey.',
    body: `October 21, 2026 was my last day at Microsoft. I was laid off. That date is Day 0 on this map, and every other level counts from it.

## What happened

I was laid off from Microsoft, and my last day was October 21, 2026. That is the whole of it for this page. I am not going to write about the team, the people I worked with, or the terms of leaving. Those details are not what this journal is for. It is for the part that comes after: what one person actually does, day by day, once the job is gone.

## The decision

I decided to do two things at the same time. The first is to look for my next role as an AI engineer. The second is to build something of my own, under a company called MyNewWish LLC. The two plans share a lot of ground. The tools I build and the things I ship for MyNewWish are also real work that I can show when I talk to employers.

## What I already had

I did not start from nothing, and I want to be honest about that. Before Day 0 I already owned an RTX 4080 GPU, which powers my video creation. I already ran two YouTube channels, Doodle Family Sing-Along and Kids' Bedtime Picture Book Stories. And I had the OpenMontage pipeline, which turns stories into videos. On this site they sit in the Starting inventory at the bottom of the timeline, counted at $0, because I did not spend anything on them after the layoff.

## Why keep a public record

Every level here has a real date. Every cost is the actual charge, to the cent, not the list price. The Spent number at the top adds those charges up. The Earned number counts only money from my own work: the business, YouTube and contract work. It is $0 so far, and it will stay honest when it changes.

Mistakes stay on the map too. They show up as traps, with what they cost me. Leaving them out would make the journey look smoother than it is, and that would not help anyone.

## If you are here because of your own layoff

I hope something on this site is useful to you. The levels are small on purpose: one step, one date, one cost. The lessons I picked up along the way are collected on the Lessons tab, grouped by topic, so you can skip straight to the ones that fit your situation.`,
    lessons: [
      {
        text: 'Start a dated record on Day 0. Real dates and real costs are hard to rebuild later.',
        topic: 'money',
      },
    ],
    seo: {
      title: 'Laid Off from Microsoft: Day 0 of a Real Restart',
      description: 'My last day at Microsoft, and why I decided to job hunt and start a business at the same time.',
      keyphrase: 'laid off from Microsoft',
    },
  },
  {
    slug: 'enrolled-in-claude-pro',
    date: '2026-10-24',
    title: 'Enrolled in Claude Pro',
    type: 'cleared',
    opens: 'card',
    summary: 'My first spend after the layoff: $22.06 for an AI coding partner.',
    body: `Three days in, I paid for Claude Pro: $22.06 for the first month. It was the first money I spent on the new journey.

## The first line in the ledger

On Day 3, October 24, I signed up for Claude Pro. The charge was $22.06. That is the first entry in the cost ledger behind this site, and it sets the pattern for the rest: when something costs money, it goes in the ledger with the date and the amount I actually paid.

## Why an AI tool came first

I had two plans running at once: find an AI engineer role, and build MyNewWish. Both meant writing a lot of code, quickly, mostly on my own. An AI coding partner was the most direct way to get more done with the time I had. Many of the levels that come after this one, from the games to the open-source tools, were built with Claude Code.

## The real price

The list price of Claude Pro is $20 a month. The charge on my card was $22.06. That gap is small, but it is the reason this site tracks actual charges and not advertised prices. If you add up list prices, your total will always look lower than what left your account.

## What it led to

Claude Pro renewed for a second month on November 24 (Day 34), again at $22.06. On December 3 (Day 43) I upgraded to Claude Max, which has its own level. Together, AI tools are one of the categories you can see when you tap Spent at the top of the page.

## If you are deciding the same thing

I can't tell you whether a paid AI tool is worth it for you. What I can say is how I decided to handle it: start with one month, write down the real charge, and see what you actually build with it. The levels that follow are my answer to that last part.`,
    lessons: [{ text: 'List price $20, real charge $22.06: log what you actually pay.', topic: 'money' }],
    seo: {
      title: 'Enrolled in Claude Pro: My First Spend After a Layoff',
      description: 'Why the first $22.06 I spent after being laid off went to an AI coding assistant.',
      keyphrase: 'AI tools after layoff',
    },
  },
  {
    slug: 'started-the-ai-engineer-interview-channel',
    date: '2026-10-26',
    title: 'Started The AI Engineer Interview',
    type: 'cleared',
    opens: 'link',
    url: 'https://www.youtube.com/@TheAIEngineerInterview',
    summary: 'A YouTube channel. 13 videos, 4 subscribers.',
    body: `Five days in, I started a YouTube channel about AI engineering interviews: The AI Engineer Interview. As of December 13 it has 13 videos and 4 subscribers.

## Why a channel about interviews

I was about to go through AI engineer interviews myself. Making videos about the topic was a way to prepare in public: to work through the material properly, and to leave something behind that other people in the same search could use. It also fits the second plan. Making content is one of the things MyNewWish does.

## What it cost

Nothing new. The channel runs on what I already had before Day 0: my own computer and the RTX 4080 that powers my video work. This level adds $0 to the Spent total.

## Where it stands

As of December 13, the channel has 13 videos and 4 subscribers. Those numbers are small, and I am putting them here as they are. A new channel starts at zero, and most of the work at the start is just showing up and publishing. The numbers on this site are typed in by hand with an "as of" date, so when they change, the page will say when.

Update, December 25 (Day 65): 6 subscribers. The newest videos cover MCP for production agents and how to evaluate AI agents.

## How it compares

This is not my only channel. My two kids' channels, Doodle Family Sing-Along and Kids' Bedtime Picture Book Stories, were already running before the layoff, and later in December they turned into an experiment of their own. The interview channel is different. It is about my own field, aimed at people doing the same job search I am doing.

## If you are thinking about starting one

Starting is cheap. The hard part is the long stretch where very few people are watching. Write down your numbers with dates from the beginning, so that you can see real progress later instead of guessing at it.`,
    stats: [{ label: 'Videos', value: '13', asOf: '2026-12-13' }, { label: 'Subscribers', value: '6', asOf: '2026-12-25' }],
    lessons: [
      {
        text: 'A new channel starts at zero. Record your numbers with an "as of" date so you can see real progress.',
        topic: 'content',
      },
    ],
    seo: {
      title: 'Started The AI Engineer Interview YouTube Channel',
      description: 'Five days after my layoff I started a YouTube channel about AI engineering interviews.',
      keyphrase: 'AI engineer interview',
    },
  },
  {
    slug: 'filed-mynewwish-llc',
    date: '2026-11-09',
    title: 'Filed MyNewWish LLC',
    type: 'cleared',
    opens: 'card',
    summary: 'A Washington LLC, filed online.',
    body: `On Day 19 I registered MyNewWish LLC with the Washington Secretary of State. Filing online cost $200.

## Making the second plan real

From Day 0, the plan had two halves: find my next AI engineer role, and build something of my own. For the first few weeks, "something of my own" was an idea. On November 9, 2026, it became a company. MyNewWish LLC is a Washington limited liability company, and every game, tool and video on this map from here on is built under that name.

## What it took

I filed online with the Washington Secretary of State. The fee was $200, and it is the largest single charge in the ledger so far. It sits in the Company & legal category, which you can see when you tap Spent at the top of the page.

## What filing does not do

Filing the LLC was step one, not the whole job. Washington has a separate step with the Department of Revenue, which I finished on Day 28 and which has its own level. Then came a domain, a GitHub organization and the rest. If you are planning the same thing, budget for more than one fee and more than one form.

## Why a company and not just side projects

Having a company name gives everything a home: one domain, one GitHub org, one name on the games and the tools. It also makes it simpler to keep business costs and income separate from everything else. The Earned number at the top of this site counts only income from my own work, and the company is where that income will show up.

## What I would tell someone else

Look up the official fee and the official steps for your own state before you start. The rules and the costs differ from place to place, and they can change. Mine are written down here with dates, so you can see exactly what it took in Washington in November 2026.`,
    lessons: [{ text: 'A Washington LLC costs $200 to file online.', topic: 'business' }],
    seo: {
      title: 'Filed MyNewWish LLC in Washington',
      description: 'Starting a business after a layoff: filing a Washington LLC online for $200.',
      keyphrase: 'starting a business after layoff',
    },
  },
  {
    slug: 'claimed-mynewwish-com',
    date: '2026-11-11',
    title: 'Claimed mynewwish.com',
    type: 'cleared',
    opens: 'card',
    summary: 'My own corner of the internet.',
    body: `Two days after filing the LLC, I bought mynewwish.com on Squarespace for $59.56 and pointed its DNS at Cloudflare.

## Why the domain came next

A company needs an address. On Day 21, November 11, I bought mynewwish.com. It cost $59.56 for a three-year registration, so it comes back in November 2029: not a one-time cost. It is in the ledger under Domain & web.

## The setup

I registered the domain at Squarespace and moved its DNS to Cloudflare. Squarespace holds the registration. Cloudflare answers for every name under it. That split is what made the next few weeks easy. Every new project gets its own subdomain with one DNS record, and no new purchase.

## What lives there now

This site is one of them: newjourney.mynewwish.com, served by Cloudflare Pages. The games site is games.mynewwish.com. Bear Bright, the puzzle game, is at bearbright.mynewwish.com. One domain bought on Day 21 became the home for all of them, and none of them needed a second purchase.

## The cost to watch

The renewal is the part that is easy to forget. The ledger notes the next renewal date, so the next charge is expected, not a surprise. If you are building a list of business costs, mark the recurring ones as recurring from the start.

## Where the ledger stood

After the domain, my spending since Day 0 came to $281.62: $22.06 for the first month of Claude Pro, $200 for the LLC filing and $59.56 for the domain. Earned was still $0. That gap is normal this early in a business, and I would rather show it than hide it.

## If you are naming your own business

Check that the domain you want is available before you settle on a company name. Having the LLC name and the domain match keeps things simple for everyone who has to find you.`,
    lessons: [
      {
        text: 'Buy one domain and give each project a subdomain: new projects cost a DNS record, not a purchase.',
        topic: 'business',
      },
    ],
    seo: {
      title: 'Claimed My Corner of the Internet: mynewwish.com',
      description: 'Buying a domain for a new business and pointing its DNS at Cloudflare.',
      keyphrase: 'buying a domain for a new business',
    },
  },
  {
    slug: 'failed-the-stripe-oa',
    date: '2026-11-16',
    title: 'Failed the Stripe OA',
    type: 'trap',
    opens: 'card',
    summary: 'So I built a practice app.',
    body: `I failed Stripe's online assessment, so I built a local HackerRank-style practice app for the next one.

## The trap

On Day 26, November 16, I took Stripe's online assessment as part of my job search, and I did not pass. I am not going to go into the questions. What matters for this page is the result: a failed assessment, early in the search.

It is on the map as a trap because that is what it was. Something I walked into without being ready for that exact format. Leaving it off would make the job search look smoother than it really is.

## What I did next

Instead of only doing more practice problems, I built a tool for the practice itself. It is a local, HackerRank-style practice app: a place to work through coding problems on my own machine. I recorded a demo video of it, and the code is public on GitHub in the MyNewWish organization.

## Why build a tool

An assessment tells you exactly which part of the process you are not ready for. I treated that as a spec. If the format was the problem, the practice should match the format. Building the app was also real engineering work that I could show, which is the same idea behind everything else on this map: the job search and MyNewWish help each other.

## What it cost

The assessment itself cost nothing. The app cost nothing extra either. It was built with tools I already had, including Claude Pro, which I was paying for since Day 3. The price of this level was not money.

## If you just failed one too

It does not mean you are not good enough for the job. It means you now know what the test looks like. Write down what went wrong while it is fresh, and build your practice around it.`,
    links: [{ label: 'hackerrank on GitHub', href: 'https://github.com/MyNewWish/hackerrank' }],
    lessons: [{ text: 'A failed assessment is a spec for your practice tool.', topic: 'job-search' }],
    seo: {
      title: 'Failed the Stripe Online Assessment, Then Built a Practice App',
      description: 'What I did after failing a coding assessment during my job search.',
      keyphrase: 'failed online assessment',
    },
  },
  {
    slug: 'business-license-and-github-org',
    date: '2026-11-18',
    title: 'Business license + GitHub org',
    type: 'cleared',
    opens: 'card',
    summary: 'Washington Department of Revenue, then the MyNewWish org.',
    body: `On Day 28 I registered with the Washington Department of Revenue and launched the MyNewWish GitHub org.

## Step two of the paperwork

Filing MyNewWish LLC on Day 19 was not the end of it. In Washington, registering with the Department of Revenue is a separate step, with its own fee. I did it on November 18, and the charge was $82.37. With the $200 LLC filing, Company & legal costs reached $282.37.

That second fee is the reason for this level's lesson. If you only budget for the LLC filing, the Department of Revenue step will catch you by surprise.

## A home for the code

The same day, I launched the MyNewWish organization on GitHub. Until then my code lived under my personal account. From here on, the work that belongs to the business lives under the company name. You can find most of it there now: the HackerRank-style practice app from Day 26, comfy-gateway and chorus-tts from December, and this site itself.

GitHub organizations are free for public code, so this half of the level added nothing to the ledger.

Keeping business code in its own organization also keeps the line between my personal projects and the company's work clear. Anyone looking at MyNewWish can see what it has built in one place.

## Why it matters

These are not exciting steps. Nothing on this level ships to a user. But they are the steps that let everything after them happen under one name: a registered business, a domain from Day 21, and one place for the code. Every level in December builds on this one, even when it does not say so.

## What I would check next time

Read the official Washington pages for each step and write down the actual charge, not the expected one. I did both steps within ten days. Your timing may be different, but listing both steps up front makes the total cost clear before you start.`,
    links: [{ label: 'MyNewWish on GitHub', href: 'https://github.com/MyNewWish' }],
    lessons: [
      {
        text: 'In Washington, filing the LLC is only step one. The Department of Revenue step is separate ($82.37).',
        topic: 'business',
      },
    ],
    seo: {
      title: 'Got My Washington Business License and Launched the GitHub Org',
      description: 'The Washington Department of Revenue step after filing an LLC, and a GitHub org for the business.',
      keyphrase: 'Washington business license',
    },
  },
  {
    slug: 'videoagent',
    date: '2026-12-01',
    title: 'VideoAgent: stories into video',
    type: 'cleared',
    opens: 'card',
    private: true,
    summary: 'An AI studio that turns stories into images and video.',
    body: `VideoAgent is an Electron studio that turns stories into images and video. ComfyUI does the generation, Claude Code does the reasoning. It is private for now.

## What it is

On Day 41, December 1, VideoAgent reached the point where it counts as a level. It is a desktop app built with Electron. You give it a story, and it works toward images and video for that story. Two parts do the work: ComfyUI handles the image and video generation, and Claude Code handles the reasoning about what to make.

## Why I built it

Making videos is a big part of what I do. My two kids' channels were already running before Day 0, on my own RTX 4080 and the OpenMontage pipeline. VideoAgent is another take on the same job: a studio where the steps from story to video sit in one app.

## Why it is private

The code is private for now, so this level is a card only, with no repo link. I am noting it on the map anyway, because the work happened, and leaving it out would leave a gap in the timeline. When that changes, this page can change with it.

## What it cost

Nothing new. VideoAgent runs on hardware I owned before the layoff, and it was built with the Claude subscription I was already paying for. It adds $0 to the Spent total.

## What it led to

A few days later, on Day 44, I released comfy-gateway, which puts local ComfyUI workflows behind an OpenAI-compatible API and an MCP server. Both projects build on ComfyUI.

## The takeaway

Not every project needs to be public on day one. A private project can still be real work, and it still belongs on the record, even if the record only says what it is and when it happened.`,
    lessons: [
      {
        text: 'Split the work: let a generation tool like ComfyUI make images, and let an AI agent do the reasoning.',
        topic: 'ai-tools',
      },
    ],
    seo: {
      title: 'VideoAgent: An AI Story-to-Video Studio',
      description: 'An Electron studio where ComfyUI generates and Claude Code reasons, turning stories into video.',
      keyphrase: 'AI story to video',
    },
  },
  {
    slug: 'upgraded-to-claude-max',
    date: '2026-12-03',
    title: 'Upgraded to Claude Max',
    type: 'cleared',
    opens: 'card',
    summary: 'Spending more because I’m building more.',
    body: `On Day 43 I moved from Claude Pro to Claude Max. The upgrade charge was $94.82. Spending more because I'm building more.

## Where I was

I started on Claude Pro on Day 3, at $22.06 for the first month, and renewed it on Day 34 at the same price. By early December I was building more than one thing at a time: VideoAgent had landed on Day 41, and a games site, comfy-gateway, chorus-tts and Bear Bright were all close behind. Almost all of it was built with Claude Code.

## The decision

On December 3, I upgraded to Claude Max. The charge was $94.82. It is in the ledger under AI tools, which brings that category to $138.94 across three charges.

This is the kind of cost that is easy to feel bad about when you have no income from your own work yet. The Earned number at the top of this site still says $0. I am writing the upgrade down as plainly as the rest, because it was a deliberate choice: the tool was the thing letting me ship, and I was shipping more.

## What came after

In the ten days after the upgrade, the map filled up. comfy-gateway and games.mynewwish.com on Day 44. My profile site on Day 48. A résumé rebuild over Days 48 to 51. chorus-tts on Day 49. The off-key Old MacDonald fix on Day 51. Bear Bright on Day 52. You can judge for yourself whether the upgrade paid off in output.

## How I think about it

A subscription is worth what you build with it. If you are deciding whether to move up a tier, look at what you shipped on the lower tier first. If the answer is "not much", the bigger plan will not fix that. If the answer is "a lot, and the limits are in the way", it might be worth it.`,
    lessons: [
      {
        text: 'Upgrade a tool when it is the thing in the way of shipping, and write the cost down anyway.',
        topic: 'money',
      },
    ],
    seo: {
      title: 'Upgraded to Claude Max: Spending More Because I’m Building More',
      description: 'Why I moved from Claude Pro to Claude Max while building a business after a layoff.',
      keyphrase: 'Claude Max upgrade',
    },
  },
  {
    slug: 'comfy-gateway',
    date: '2026-12-04',
    title: 'comfy-gateway: my GPU as an AI API',
    type: 'cleared',
    opens: 'link',
    url: 'https://github.com/MyNewWish/comfy-gateway',
    summary: 'Local ComfyUI workflows as an OpenAI API and MCP tools.',
    body: `comfy-gateway exposes local ComfyUI workflows as an OpenAI-compatible API and an MCP server. I tested it on my RTX 4080.

## The problem it solves

ComfyUI is a powerful way to run image, video and audio models on your own GPU. But its workflows are not something most apps or AI agents know how to call. Many tools already know how to talk to an OpenAI-style API, and AI agents can use MCP servers. comfy-gateway sits in between, so the same local workflows can be used from either side.

## What it does

It takes ComfyUI workflows running on my own machine and makes them available two ways: as an OpenAI-compatible API, and as an MCP server that an AI agent can call as tools. I released it on Day 44, December 4, as an open-source project in the MyNewWish GitHub org.

## The hardware

Everything runs on the RTX 4080 I owned before Day 0. That GPU is in the Starting inventory at the bottom of the timeline. It already powered my video work, and comfy-gateway is a way to get more out of it without paying for a cloud service.

## What it cost

Nothing new. The hardware was mine before the layoff, and the work was done with the Claude subscription I was already paying for. comfy-gateway adds $0 to the Spent total.

## Where it went next

A week later, comfy-gateway was the place where I fixed the off-key Old MacDonald. The music model kept singing the wrong tune, and the fix was to expose key and time signature as settings. That change is pull request #74 on this repo, and it has its own boss level.

## If you have a GPU at home

Before paying for a hosted API, check what your own hardware can already do. A thin layer in front of local tools can make them usable by everything else you build.`,
    lessons: [
      {
        text: 'Put an OpenAI-compatible API in front of local models, and every tool that speaks that API can use your own GPU.',
        topic: 'ai-tools',
      },
    ],
    seo: {
      title: 'comfy-gateway: Local ComfyUI as an OpenAI API and MCP Server',
      description: 'Exposing local ComfyUI workflows as an OpenAI-compatible API and MCP tools.',
      keyphrase: 'ComfyUI OpenAI API',
    },
  },
  {
    slug: 'games-mynewwish-com',
    date: '2026-12-04',
    title: 'games.mynewwish.com',
    type: 'cleared',
    opens: 'game',
    url: 'https://games.mynewwish.com',
    links: [{ label: 'Source on GitHub', href: 'https://github.com/MyNewWish/games' }],
    summary: 'Free, ad-free browser games.',
    body: `On Day 44 I launched games.mynewwish.com: free, ad-free browser games under the MyNewWish name.

## What it is

games.mynewwish.com is a site of browser games. They are free to play and there are no ads. You open the page and play, with nothing to install.

## Why games

MyNewWish is a place to build things people can use. Games are one of the most direct ways to do that: you can tell within a minute whether something is fun. They are also good practice for shipping, because a game is a whole product, with a start, an end and a player who will notice every rough edge.

## Why free and ad-free

I wanted the games to be something I would be happy to hand to anyone, including kids, without worrying about what the ads might show. Keeping them free and ad-free also keeps the site simple. The site does not earn money today, and the Earned number at the top of this page says so.

## The setup

It lives on a subdomain of mynewwish.com, the domain I bought on Day 21. Adding it took a DNS record, not a new purchase, so this level adds $0 to the Spent total. The games were built with Claude Code, on the Claude Max plan I upgraded to the day before.

## What it led to

Eight days later, on Day 52, I shipped Bear Bright, a cozy circuit puzzle game with 5,000 levels, on the web and on itch.io. Getting it onto Google Play is one of the goals at the top of the timeline.

## A note on the games site and this site

The games site is not in the top navigation here. You reach it through this level, the same way you reach every other project: by its date, in its place on the map.`,
    lessons: [
      { text: 'A game is a whole product in miniature: good practice for shipping something end to end.', topic: 'business' },
    ],
    seo: {
      title: 'games.mynewwish.com: Free, Ad-Free Browser Games',
      description: 'Launching a site of free, ad-free browser games under the MyNewWish name.',
      keyphrase: 'free ad-free browser games',
    },
  },
  {
    slug: 'ink-vs-crayon',
    date: '2026-12-07',
    endDate: '2026-12-13',
    title: 'Ink vs crayon: which style do parents pick?',
    type: 'experiment',
    opens: 'card',
    summary: 'A: ink-style Doodle Family. B: crayon-style Kids’ Bedtime Stories.',
    body: `Two kids' channels, one pipeline, two drawing styles. After 214 ink-style videos, A still isn't catching on. B, in crayon style, gained 5 subscribers this week. Crayon looks friendlier to moms, so B is the direction.

## The setup

I had two YouTube channels for young kids before Day 0: Doodle Family Sing-Along and Kids' Bedtime Picture Book Stories. Both are made with the same OpenMontage pipeline, which turns stories into videos, running on the same RTX 4080. The main thing that differs is the look. One is drawn in an ink style, the other in a crayon style. That makes them a fair side-by-side test of one question. From December 7 to 13, Days 47 to 53, I looked at them as an experiment.

## The hypothesis

Parents of young kids prefer a friendlier drawing style.

## A: ink style

Doodle Family Sing-Along uses the ink style. It has 214 videos, and it is not catching on.

## B: crayon style

Kids' Bedtime Picture Book Stories uses the crayon style. It gained 5 subscribers this week, and is at 568 as of December 13.

## The result

Crayon wins. The crayon look feels friendlier to moms, and B is the direction from here.

This is not a lab result. The two channels also differ in what they make, sing-along songs on one side and bedtime picture-book stories on the other, so style is not the only difference. But the gap is clear enough to act on, and the cost of acting on it is low.

## What changes

New effort goes to Kids' Bedtime Picture Book Stories. It is also one of the two goals at the top of the timeline: 1,000 subscribers, which unlocks YouTube monetization. As of December 13 it is at 568.

## What it cost

Nothing new. Both channels, the pipeline and the GPU were in my Starting inventory before the layoff. This experiment adds $0 to the Spent total.

## If you run more than one channel

Look for the one thing that differs between them and treat it as a test. Write down the numbers with dates. Then pick a direction, and keep the losing side on the record instead of quietly forgetting it.`,
    experiment: {
      hypothesis: 'Parents of young kids prefer a friendlier drawing style.',
      a: 'Doodle Family Sing-Along, ink style: 214 videos, not catching on',
      b: 'Kids’ Bedtime Picture Book Stories, crayon style: +5 subscribers this week',
      result: 'Crayon wins. B is the direction.',
    },
    links: [
      { label: 'OpenMontage on GitHub', href: 'https://github.com/licanhuadev/OpenMontage' },
      { label: 'Kids’ Bedtime channel', href: 'https://www.youtube.com/@KidsBedtimePictureBookStories' },
    ],
    lessons: [{ text: 'Crayon beats ink for parents of young kids: friendly beats artistic.', topic: 'content' }],
    seo: {
      title: 'Ink vs Crayon: A YouTube Kids Channel Experiment',
      description: 'Two kids’ channels on the same AI video pipeline, ink style vs crayon style.',
      keyphrase: 'kids YouTube channel experiment',
    },
  },
  {
    slug: 'launched-my-profile-site',
    date: '2026-12-08',
    title: 'Launched my profile site',
    type: 'cleared',
    opens: 'link',
    url: '/profile/',
    summary: 'Career story, skills and a level map of my work.',
    body: `On Day 48 I launched a plain, fast profile site with my career story, my skills and a level map of my work.

## Why a profile site

A job search needs a place to send people. A résumé is a file, and a LinkedIn page follows LinkedIn's layout. I wanted one page I control, where a recruiter or a hiring manager can see who I am and what I have built, in a minute or less.

## What is on it

It has my career story, my skills as an AI engineer, and a level map of my work. It first lived at licanhuadev.github.io/profile. It is deliberately plain and fast. There is nothing to wait for and nothing in the way of the content.

## How it relates to this site

The profile now lives on this site, at /profile/. One data file feeds the page, a JSON Resume, a markdown copy and an llms.txt, so people and AI agents read the same facts. The profile is the career résumé: the long view of my work. The timeline is the live record of what happened after the layoff, one level at a time.

## What it cost

It is hosted on GitHub Pages under my own account, so it adds $0 to the Spent total.

## What came with it

The same day, I started rebuilding my résumé with the open-source ai-job-search framework and Claude Code. That work ran until Day 51 and has its own level. The profile site and the new résumé came from the same effort: get my story down clearly once, then show it in the places people will look.

## If you are job hunting too

You do not need a fancy site. You need one link you can put anywhere that shows your best work quickly. Keep it plain, keep it fast, and keep it current.`,
    lessons: [
      { text: 'Have one plain, fast page you control that shows your work in under a minute.', topic: 'job-search' },
    ],
    seo: {
      title: 'Launched My Profile Site',
      description: 'A plain, fast profile site with my career history and skills as an AI engineer.',
      keyphrase: 'AI engineer profile site',
    },
  },
  {
    slug: 'rebuilt-my-resume-with-ai-job-search',
    date: '2026-12-08',
    endDate: '2026-12-11',
    title: 'Rebuilt my résumé with ai-job-search',
    type: 'cleared',
    opens: 'card',
    summary: 'One impact file, then every résumé generated from it.',
    body: `I ran the open-source ai-job-search framework with Claude Code. First I moved my profile's ground truth into one impact file, then slimmed my résumé from it.

## The problem with résumés

Every application seems to want a slightly different résumé. If you edit a document by hand each time, the versions drift, and the facts in them start to disagree. I wanted one source of truth about my work, and résumés that come from it.

## What I used

From Day 48 to Day 51, December 8 to 11, I worked with ai-job-search, an open-source job search framework, together with Claude Code. I ran a private copy, so this level links to the upstream project rather than my copy.

## The process

First, I moved the ground truth from my profile into one impact file: what I worked on and what came of it, written down once. Then I used that file to slim my résumé down. The impact file is the long version. The résumé is a shorter view of it. When the facts change, I change them in one place.

## What it cost

Nothing new. The framework is open source, and Claude Code was part of the Claude Max plan I upgraded to on Day 43. This level adds $0 to the Spent total.

## How it fits with the rest

This ran alongside the profile site, which I launched on Day 48. Both came from the same goal: get my story down clearly once, then use it everywhere. The profile site is the public view. The résumé is the one I send.

## If you are rebuilding yours

Do the slow part first. Write your impact down once, in full, before you try to make anything short. Cutting is easy when the source is complete, and much harder when you are trying to remember things under a deadline.`,
    links: [{ label: 'ai-job-search', href: 'https://github.com/ai-job-search-dev/ai-job-search' }],
    lessons: [{ text: 'Write your impact down once, then generate every résumé from it.', topic: 'job-search' }],
    seo: {
      title: 'Rebuilt My Résumé with ai-job-search and Claude Code',
      description: 'Using an open-source AI job search framework to write my impact once and generate résumés from it.',
      keyphrase: 'AI engineer job search 2026',
    },
  },
  {
    slug: 'chorus-tts',
    date: '2026-12-09',
    title: 'chorus-tts: text-to-speech on my own GPU',
    type: 'cleared',
    opens: 'link',
    url: 'https://github.com/MyNewWish/chorus-tts',
    summary: 'Multi-engine TTS behind an OpenAI-compatible API and MCP.',
    body: `On Day 49 I released chorus-tts: self-hosted, multi-engine text-to-speech running on my RTX 4080, with an OpenAI-compatible API and an MCP server.

## Why text-to-speech

Bedtime stories and sing-along videos need voices. Running text-to-speech myself means I am not paying a hosted service for every line it reads.

## What it does

chorus-tts runs more than one text-to-speech engine behind a single interface, on my own GPU. Like comfy-gateway, it speaks two languages: an OpenAI-compatible API, so tools that already know that API can use it, and an MCP server, so an AI agent can call it as a tool.

## Same pattern as comfy-gateway

Five days earlier I released comfy-gateway, which does the same thing for ComfyUI workflows. chorus-tts follows the same idea for voice. Local models, one familiar API in front of them, and MCP for agents. Once the pattern worked once, the second project was a matter of applying it again.

## The hardware

It runs on the RTX 4080 from my Starting inventory, the GPU I owned before Day 0. The project is open source in the MyNewWish GitHub org.

## What it cost

Nothing new. Hardware I already had, and the Claude subscription I was already paying for. chorus-tts adds $0 to the Spent total.

## What it is for

The main use is my own videos. Kids' Bedtime Picture Book Stories, the crayon-style channel that won the ink vs crayon experiment that same week, is the channel I am putting new effort into, and its stories are read aloud. chorus-tts is built for that kind of work, without a hosted service in the loop.

## If you are building with AI voices

Check what you can run locally before you commit to a per-use service. And if you build one local tool behind a standard API, the next one gets much easier.`,
    lessons: [
      {
        text: 'Once a pattern works, reuse it: the same OpenAI API plus MCP front end served images first, then voices.',
        topic: 'ai-tools',
      },
    ],
    seo: {
      title: 'chorus-tts: Self-Hosted GPU Text-to-Speech',
      description: 'Multi-engine text-to-speech on my own GPU, behind an OpenAI-compatible API and MCP server.',
      keyphrase: 'self-hosted text to speech',
    },
  },
  {
    slug: 'the-off-key-old-macdonald',
    date: '2026-12-11',
    title: 'The off-key Old MacDonald',
    type: 'boss',
    opens: 'card',
    summary: 'ACE-Step kept singing “had a farm” off-pitch. Two hours later: it was the key.',
    body: `ACE-Step kept singing "had a farm" off-pitch. The music template hard-coded E minor, so the melody leapt to a different tune. With Claude's help I found it: E major at 96 bpm sings the familiar melody.

## The problem

On Day 51, December 11, I was making an Old MacDonald video with ACE-Step, an AI music model, on my own GPU. On "had a farm", the melody kept going off-pitch. It did not sound like a glitch. It sounded like a different tune.

For a kids' song, that is a real problem. Everyone knows how Old MacDonald goes, and parents and kids will hear right away when it is wrong.

## The fight

It took about two hours. I worked through it with Claude, looking at what the model was actually being told to do. The answer was in the music template. It hard-coded the key as E minor. Old MacDonald is a major-key song. Forcing it into a minor key pushed the melody somewhere else, and "had a farm" is where you hear it most.

## The fix

Set the key to E major and the tempo to 96 bpm, and ACE-Step sings the familiar melody.

Then I made the fix stick for every song, not just this one. In comfy-gateway, my gateway that puts local ComfyUI workflows behind an OpenAI-compatible API and an MCP server, I exposed key and time signature as settings instead of leaving them hard-coded. That change is pull request #74.

## The result

The video is embedded on this page, starting at 0:41. As of December 13 it has 564 views.

## Why it counts as a boss

It was a short fight, and it is the boss of the December 7–13 World. The bug was not in my code. It was in a default I did not know existed. Those are the ones that take longest to find, because you have to question something you assumed was fine.

## If your AI music sounds wrong

Check the key before anything else. With a model like ACE-Step, the key shapes the melody. For a song people already know, set it on purpose.`,
    video: { id: 'TBDkyA8UYWI', start: 41 },
    stats: [{ label: 'Views', value: '564', asOf: '2026-12-13' }],
    links: [{ label: 'PR #74', href: 'https://github.com/MyNewWish/comfy-gateway/pull/74' }],
    lessons: [{ text: 'In ACE-Step the key drives the melody: always set keyscale for a known tune.', topic: 'ai-tools' }],
    seo: {
      title: 'The Off-Key Old MacDonald: Debugging an AI Music Model',
      description: 'Why ACE-Step sang Old MacDonald off-key, and how E major at 96 bpm fixed it.',
      keyphrase: 'ACE-Step key',
    },
  },
  {
    slug: 'shipped-bear-bright',
    date: '2026-12-12',
    title: 'Shipped Bear Bright',
    type: 'cleared',
    opens: 'game',
    url: 'https://bearbright.mynewwish.com/',
    summary: 'A cozy circuit puzzle with 5,000 levels: web, itch.io, Android build.',
    body: `Bear Bright is a cozy circuit puzzle game with 5,000 levels, built with Claude Code. It is live on bearbright.mynewwish.com and itch.io. The Android build works locally and is waiting for Google Play.

## What it is

Bear Bright is a puzzle game about circuits, with a cozy feel and 5,000 levels. You can play it in a browser right now, with nothing to install.

## Where it shipped

On Day 52, December 12, Bear Bright went live in two places: on its own site, bearbright.mynewwish.com, and on itch.io. The Android build also works on my machine. The one place it is not yet is Google Play, and that is now a goal at the top of the timeline.

Three out of four is a real ship. The game is playable today, by anyone, on the web.

## How it was built

I built it with Claude Code. It came eight days after the games site, games.mynewwish.com.

## What it cost

Shipping to the web and itch.io added nothing to the ledger. The site is a subdomain of mynewwish.com, which I bought on Day 21. Getting onto Google Play is where the costs came in: on the same day, I paid $25 for a Google Play Console account. That charge is in the ledger under Publishing & stores.

The same day also had a trap. Before the Play Console, an AI assistant sent me to the wrong Google developer account, which cost another $25. That story has its own level.

## What is next

The Android build is ready. The next steps are the Google Play listing and review.

## If you are shipping your first game

Ship where you can first. The web and itch.io let people play right away. App stores take longer, and you do not have to wait for them to call the game shipped.`,
    links: [
      { label: 'Play on the web', href: 'https://bearbright.mynewwish.com/' },
      { label: 'itch.io', href: 'https://licanhua.itch.io/bear-bright' },
    ],
    lessons: [
      {
        text: 'Ship to the web and itch.io first: people can play today while the app store review catches up.',
        topic: 'business',
      },
    ],
    seo: {
      title: 'Shipped Bear Bright: A Cozy Circuit Puzzle Game',
      description: 'Shipping a puzzle game with 5,000 levels to the web and itch.io, built with Claude Code.',
      keyphrase: 'indie puzzle game',
    },
  },
  {
    slug: 'gemini-sent-me-to-the-wrong-google-console',
    date: '2026-12-12',
    title: 'Gemini sent me to the wrong Google console',
    type: 'trap',
    opens: 'card',
    summary: 'Paid for a developer account I didn’t need. Google refunded it.',
    body: `Publishing to Google Play needs a Google Play Console account. Gemini first walked me into a different Google developer account, which also cost $25 and wasn't needed. I disputed the charge, and on December 17 Google refunded the $25.

## The trap

On Day 52, December 12, the same day I shipped Bear Bright on the web and itch.io, I set out to get it onto Google Play. I asked Gemini how to do that. It walked me through signing up for a Google developer account and paying its $25 fee.

That was the wrong account. Publishing an app on Google Play needs a Google Play Console account. The account Gemini sent me to was a different one, and I did not need it for this.

## How I found out

When it became clear the account I had paid for was not the one Google Play needed, Gemini said sorry: it had been wrong. By then the $25 was already paid.

## The real cost

I then paid for the right account, the Google Play Console, which also cost $25. So the day had two $25 charges where one was needed.

The wrong one is in the ledger under Traps. I disputed it, and on Day 57, December 17, Google refunded the $25. The ledger now marks it refunded, and the Spent total at the top of this site no longer counts it. So in the end the trap cost time, not money.

## Why it is on the map

This is a small mistake in dollars. I am keeping it on the map because it is a useful one. AI assistants are part of how I build almost everything here, and most of the time they help a lot. This is what it looks like when one is confidently wrong about something that costs money.

## What I do now

When an AI tells me to pay for something, I check that step against the official docs before I pay. It takes a few minutes, and it would have saved me the dispute here.

If you pay for something by mistake, ask for a refund. It costs one form, and here it got all $25 back.`,
    lessons: [
      { text: 'Check any step that charges money against the official docs. An AI can be confidently wrong.', topic: 'ai-tools' },
    ],
    seo: {
      title: 'Gemini Sent Me to the Wrong Google Console',
      description: 'An AI assistant led me to pay $25 for the wrong Google developer account.',
      keyphrase: 'Google Play Console account',
    },
  },

  {
    slug: 'bear-bright-closed-testing-on-google-play',
    date: '2026-12-15',
    title: 'Bear Bright is in closed testing on Google Play',
    type: 'cleared',
    opens: 'card',
    summary: 'A new no-ads app. Google needs 12 testers for 14 days, or a D-U-N-S number.',
    body: `Bear Bright, a new no-ads app, is now in closed testing on Google Play. Because my Play Console is a personal account, Google wants 12 testers who keep it installed for 14 days before I can publish.

## Where it stands

On Day 55, December 15, Bear Bright went into closed testing on Google Play. It is the same cozy circuit puzzle with 5,000 levels that has been live on the web and itch.io since Day 52. The Android app has no ads.

Closed testing is not the same as being on the store. Only people on the tester list can install it, and it does not show up when someone searches Google Play.

## The rule I didn't know about

I created my Google Play Console developer account as a personal account. New personal accounts have an extra step before an app can go to production: a closed test with at least 12 testers, who stay opted in for 14 days in a row. Only after that can I apply for production access.

That means the earliest Bear Bright can be on the public store is about two weeks from today, and only if 12 people join and stay in.

## The other path: an organization account

At the same time, I started converting the Play Console account to an organization account, under MyNewWish LLC. Organization accounts don't have the 12-tester rule. But they need a D-U-N-S number, a company ID from Dun & Bradstreet, and I don't have one yet.

I applied without paying the expedite fee. I'm expecting it to take about half a month. So both paths, the testers and the D-U-N-S number, land at about the same time, around the end of December.

## What it cost

Nothing new today. The Play Console account was the $25 paid on Day 52. The D-U-N-S number itself is free if you can wait; the fee is only for going faster, and I chose to wait.

## If you're about to publish an app

Plan for about 15 days between "the build is ready" and "the app is on Google Play", unless you are already set up with an organization account. If you have a company, get its D-U-N-S number early, before you need it, and open the Play Console account as an organization from the start. If you open a personal account, line up your 12 testers before you upload the first build.

I learned this the slow way. You don't have to.`,
    links: [
      { label: 'Bear Bright on Google Play', href: 'https://play.google.com/store/apps/details?id=com.mynewwish.bearbright' },
      { label: 'Play on the web today', href: 'https://bearbright.mynewwish.com/' },
    ],
    lessons: [
      {
        text: 'Publishing on Google Play can take about 15 days: a personal account needs 12 testers for 14 days, and an organization account needs a D-U-N-S number. Set up the organization account before the build is ready.',
        topic: 'business',
      },
    ],
    seo: {
      title: 'Google Play Closed Testing: 12 Testers for 14 Days',
      description: 'A personal Play Console account needs 12 testers for 14 days before publishing. Plan for about 15 days.',
      keyphrase: 'Google Play closed testing 12 testers',
    },
  },

  {
    slug: 'put-my-ai-work-in-a-box',
    date: '2026-12-15',
    title: 'Put my AI work in a box',
    type: 'cleared',
    opens: 'card',
    summary: 'A scary PyPI report, then half a day moving every machine into a sandbox.',
    body: `A security report about a PyPI package tied to Microsoft's Agent Framework scared me. AI agents install packages for me every day. So I spent half a day making sure a bad package could only reach a box, not my whole computer.

## Why it scared me

On Day 54, December 14, I read a security report about a PyPI package tied to Microsoft's Agent Framework. The link is on this level. A package can run code on my machine the moment it is installed, and I don't read every package an AI agent adds. Until now, that code would have run with everything I can reach: my files, my logins, my Windows drive.

## What I changed

I work in three places, so I set up a box for each one.

On my laptop, I work inside WSL, and I closed both doors back into Windows in /etc/wsl.conf. Under [automount] I set enabled = false, so the Windows drives are no longer mounted at /mnt/c. Under [interop] I set enabled = false and appendWindowsPath = false, so Linux can't start Windows programs. Code running in WSL now sees only the Linux side.

On my desktop, I moved the work into a devcontainer, following the Claude Code devcontainer setup. The agent and every package it installs run in a container, not on the desktop itself.

Work that doesn't need my local MCP servers or my GPU now runs as a Claude cloud session. My ai-creation-wiki repo is the first one. It runs on a fresh machine that is thrown away afterwards, and my own files are never on it.

## What the box doesn't fix

A box only protects what is outside it. Anything inside is still in reach.

Secrets inside the box can still be read: SSH keys, GitHub tokens and .env files that live in the WSL distro or the container. I keep only the tokens each box needs, limited to the repos it needs.

A devcontainer can write to the shared project folder, including git hooks and editor task files that later run on the desktop. And turning automount off doesn't stop root from mounting the drive by hand, so sudo in WSL still asks for my password.

## What it cost

Half a day and $0. WSL, Docker, devcontainers and Claude cloud sessions were all things I already had.

## Why it is on the map

Letting AI agents install packages saves me hours. That is exactly why I want them to do it somewhere a bad package can't reach everything else. If you build with AI agents too, set this up before you need it.`,
    links: [
      { label: 'The security report', href: 'https://cybersecuritynews.com/microsofts-agent-framework-pypi-package/' },
      { label: 'Claude Code devcontainer', href: 'https://code.claude.com/docs/en/devcontainer' },
      { label: 'ai-creation-wiki (runs in the cloud)', href: 'https://github.com/MyNewWish/ai-creation-wiki' },
    ],
    lessons: [
      {
        text: 'Let AI agents install packages only inside a box: WSL with Windows access turned off, a devcontainer, or a cloud session. Keep only the secrets that box needs inside it.',
        topic: 'ai-tools',
      },
    ],
    seo: {
      title: 'Sandboxing AI Agents: WSL, Devcontainers and the Cloud',
      description: 'After a scary PyPI report, I moved my AI agent work into WSL with interop off, a devcontainer and Claude cloud sessions.',
      keyphrase: 'sandbox AI coding agents',
    },
  },

  {
    slug: 'mynewwish-on-x-and-linkedin',
    date: '2026-12-16',
    title: 'MyNewWish is on X and LinkedIn',
    type: 'cleared',
    opens: 'card',
    summary: 'The company got its own X account and LinkedIn page.',
    body: `MyNewWish LLC now has its own X account, @mynewwishllc, and its own LinkedIn company page. Both are linked from the icons at the top of this site.

## What changed

On Day 56, December 16, I created an X account and a LinkedIn page for MyNewWish LLC. Until now, everything about the company went out from my personal LinkedIn, mixed in with my job search.

The company itself is older than that. I filed the LLC on Day 19 and bought mynewwish.com on Day 21. Since then it has shipped a games site, Bear Bright and, today, Billionaire Race. It had a name, a domain and products, but no voice of its own.

## Why the company needs its own accounts

My personal LinkedIn is where I look for my next AI engineer role. The people who follow it are mostly engineers and recruiters. They want to see what I can build, not every game update.

The company's audience is different: players, parents who watch the kids' videos, and anyone who wants to try the next game. Updates about games, sites and videos belong on the company's own accounts, so each group gets the posts it actually came for.

There is a practical reason too. If MyNewWish ever has more than one person, the company accounts can be shared. My personal account can't.

## Where the links are

The X and LinkedIn icons sit in the top bar of every page on this site, next to the company email. They are also on this level. Today's game launch is the first thing the new accounts have to talk about.

## What it cost

Nothing. Both accounts are free. They use the MyNewWish logo that went up on this site the day before.

## The logo is code

When I asked Claude to add a brand logo to this site, it didn't draw a picture. It wrote a small script that builds every logo file from one shape: the icon, the share cards, and the 300×300 picture LinkedIn asked for. I didn't know a logo could be made that way.

Update, December 22 (Day 62): TikTok's app request wanted a 1024×1024 logo, and other stores ask for 512×512. I expected Claude to stretch an image with an AI tool. Instead it added one line to the same script and gave me a sharp 1024×1024 file in seconds.

## If you are starting a company

Claim the company's name on the social sites early, even before you have much to post. A handle is free today, and it may not be free later. Keep your personal account for your career, and give the company its own place to talk about what it makes.`,
    links: [
      { label: 'MyNewWish on X', href: 'https://x.com/mynewwishllc' },
      { label: 'MyNewWish on LinkedIn', href: 'https://www.linkedin.com/company/my-new-wish-llc' },
    ],
    lessons: [
      {
        text: 'Give the company its own X and LinkedIn accounts early. A handle is free, and it keeps product news off your personal job-search feed.',
        topic: 'business',
      },
      {
        text: 'Build your logo with code. App stores and APIs ask for 1024×1024, 512×512 and other sizes, and a brand script makes each one sharp in seconds instead of stretching an image.',
        topic: 'ai-tools',
      },
    ],
    seo: {
      title: 'MyNewWish LLC Is on X and LinkedIn',
      description: 'My one-person company got its own X account and LinkedIn page on Day 56.',
      keyphrase: 'MyNewWish LLC',
    },
  },

  {
    slug: 'shipped-billionaire-race',
    date: '2026-12-16',
    title: 'Shipped Billionaire Race',
    type: 'cleared',
    opens: 'game',
    url: 'https://billionaire-race.mynewwish.com/',
    summary: 'A free stock-market battle game: race a billionaire’s fortune on real market data.',
    body: `Billionaire Race is a free stock-market battle game, and a prototype to test an idea. You pick a billionaire rival, equip up to 5 stocks, and race their fortune on real market data. It is live today on billionaire-race.mynewwish.com.

## How it plays

You choose a rival from eight billionaires: Elon Musk, Jeff Bezos, Mark Zuckerberg, Larry Ellison, Larry Page, Jensen Huang, Bill Gates and Warren Buffett. Then you equip a loadout of up to 5 stocks with 100 HP.

Real market days replay on your clock, one day late. Every tick moves both you and your rival. You win when your fortune reaches 150% of theirs, and you lose if it falls to 50%.

It uses real market data and no real money. Nothing to install: it runs in the browser.

## Why I built it

Billionaire Race is a game prototype. It exists to test one idea, not to be a finished game.

In today's card battle games, a card's power comes from one of two places. Either the designer writes the numbers into the rules, or the game rolls dice. Nothing in the real world changes a card. I wanted to try a third way: tie a card's stats to something real. For example, a creature like Pikachu could have its attack tied to Microsoft stock and its defense tied to Meta. When Microsoft has a good day, its attack goes up.

Billionaire Race is the smallest version of that idea I could ship. The rivals are billionaires, because their fortunes already ride on a few stocks. Your loadout of stocks is your deck, and real market days decide the fight. No real money changes hands.

## What doesn't work yet

Connecting a small free game to a live market feed was harder than I expected. So the game replays real market days one day late instead of live. The stock list is also short: 19 stocks and funds. That is enough to test the idea.

It is also buggy. I built it fast to check the concept, not to polish it. If people find the idea fun, and this kind of design draws real interest, I will turn it into proper games and fix it properly.

## Where it shipped

On Day 56, December 16, it went live on its own subdomain, billionaire-race.mynewwish.com. It shipped four days after Bear Bright, my cozy circuit puzzle game. The same day, MyNewWish got its own X account and LinkedIn page, so this is the first launch the company can announce from its own accounts.

## What it cost

Nothing new in the ledger. Like Bear Bright, it lives on a subdomain of mynewwish.com, which I bought on Day 21. A new game costs a DNS record, not another purchase.

## Play it

The link is on this level. Pick a rival, build a loadout, and see whether your fortune reaches 150% of theirs before it drops to half.

## If you are building a small game

Real data can do a lot of the work. A game that replays real market days doesn't need hand-made levels: every day of data is a new round. And ship the smallest version that tests your idea, bugs and all, before you spend time polishing it.`,
    links: [{ label: 'Play Billionaire Race', href: 'https://billionaire-race.mynewwish.com/' }],
    lessons: [
      {
        text: 'Real public data can stand in for hand-made levels: a game that replays real market days gets a new round every day.',
        topic: 'business',
      },
    ],
    seo: {
      title: 'Shipped Billionaire Race: A Stock-Market Battle Game',
      description: 'A free browser game: pick a billionaire rival, equip 5 stocks and race their fortune on real market data.',
      keyphrase: 'stock market game',
    },
  },

  {
    slug: 'sketchboard-ideas-anytime',
    date: '2026-12-16',
    title: 'Sketchboard: write down ideas with Claude, anytime',
    type: 'cleared',
    opens: 'card',
    summary: 'A repo for rough ideas, with a brainstorming skill I can run while my dev machine is off.',
    body: `Sketchboard is a new repo for rough ideas. I talk an idea through with Claude, and it ends up as a design doc in the repo, even when my dev machine is turned off.

## The problem

Ideas don't wait for me to be at my desk. Since Day 55, my AI work runs in a box: WSL, a devcontainer and Claude in the cloud. That made my machine safer, but it also meant a good idea that came up away from my desk had nowhere to go.

## What I built

Sketchboard is a GitHub repo with no code in it. It holds ideas and the design docs that come out of them. Each idea that gets built gets its own repo later.

Inside it is a modified copy of the brainstorming skill from obra/superpowers, which is MIT licensed. Claude asks me questions one at a time, compares a few approaches, and writes the approved design to docs/specs/. That doc is the end of the process.

Because the repo lives on GitHub, I can open it from a Claude cloud session on my phone. My dev machine can stay off.

## The first idea it caught

The first design doc, written the same day, is a free tester exchange for Android developers. Google Play makes new personal accounts find 12 testers for 14 days, and I wanted a free way for developers to test each other's apps. The design was approved. Then I checked what already exists, and found that the idea was already covered. That story is the next level.

## What it cost

Nothing. It's a GitHub repo and a skill file, on the Claude plan I already pay for.

## If you have more ideas than time

Give your ideas one place to live that you can reach from anywhere, and end each one with a short written design. A design doc is cheap, and it's the moment you find out whether the idea is worth building.`,
    links: [{ label: 'Sketchboard on GitHub', href: 'https://github.com/MyNewWish/sketchboard' }],
    lessons: [
      {
        text: 'Keep an idea board you can reach from your phone, and end every idea in a short design doc before writing any code.',
        topic: 'ai-tools',
      },
    ],
    seo: {
      title: 'Sketchboard: Brainstorm Ideas with Claude from Anywhere',
      description: 'A repo for rough ideas and a brainstorming skill that turns them into design docs, even with my dev machine off.',
      keyphrase: 'brainstorm ideas with Claude',
    },
  },

  {
    slug: 'testers-from-theclosedtest',
    date: '2026-12-16',
    title: 'Found Android testers on TheClosedTest',
    type: 'cleared',
    opens: 'card',
    summary: 'I designed my own tester exchange, then found free ones already exist. Picked TheClosedTest.',
    body: `To get Bear Bright's 12 testers, I'm using TheClosedTest, a free app where Android developers test each other's apps. I chose it after designing my own version and then finding it already existed.

## The problem

Bear Bright has been in closed testing on Google Play since Day 55. My Play Console is a personal account, so Google needs 12 testers who stay opted in for 14 days before I can apply for production. I didn't have 12 Android users to ask.

## I designed one first

My first idea was to build it myself: a free, open-source website where every developer who wants testers also tests other developers' apps. I wrote it up in Sketchboard as a full design: sign-in with Gmail, points for testing, and a browse order that pushes almost-done apps and brand-new apps to the top.

## Then I checked what exists

After the design was approved, I looked for existing services. Several already do this, and some are free peer-to-peer exchanges: TheClosedTest, TestTrack, PeerPlay, TestDuo and the Testers Community group. So I shelved my design. There's no need to build it.

## Why TheClosedTest

TheClosedTest says it's 100% free. Developers test each other's apps, and testing is checked with a daily screenshot. It's an Android app, so the testers are already on Android phones.

## How it went

The process has been very smooth. The 14-day clock is still running, so the Google Play goal stays a goal for now.

## What it cost

Nothing. The design doc wasn't wasted either: it told me exactly what to look for in an existing service.

## If you need 12 testers

Don't pay for testers before you try the free exchanges. And before you build a tool, spend ten minutes searching for one. I wrote the design first and searched second; next time I'll do it the other way round.`,
    links: [
      { label: 'TheClosedTest on Product Hunt', href: 'https://www.producthunt.com/products/theclosedtest-get-12-testers-free/launches' },
      {
        label: 'My tester exchange design (shelved)',
        href: 'https://github.com/MyNewWish/sketchboard/blob/main/docs/specs/2026-12-16-android-tester-exchange-design.md',
      },
    ],
    lessons: [
      {
        text: 'Search for existing tools before you design your own. A few minutes of searching can save a whole build.',
        topic: 'business',
      },
      {
        text: "Google Play's 12 testers for 14 days rule has free fixes: developer tester exchanges like TheClosedTest.",
        topic: 'business',
      },
    ],
    seo: {
      title: 'Getting 12 Google Play Testers Free with TheClosedTest',
      description: 'I designed a free Android tester exchange, found that several already exist, and picked TheClosedTest.',
      keyphrase: '12 testers Google Play',
    },
  },

  {
    slug: 'built-fanout-with-loop-engineering',
    date: '2026-12-17',
    title: 'Built Fanout: one post, every social network',
    type: 'cleared',
    opens: 'card',
    summary: 'A lightweight Postiz, built by Claude in 9.5 hours of running time. I sent 77 messages and wrote no code.',
    body: `Fanout is a free, open-source social media scheduler: write a post once, and it goes to Bluesky, X, LinkedIn, Threads, Instagram, Facebook, TikTok and YouTube. Claude Code built it in a fully automated loop. It ran for about 9.5 hours, and I sent 77 messages.

## The problem

Yesterday I wrote down the next step: learn how to post blogs and videos to many platforms at once. The known tools, like Postiz, are heavy. Running one slowed my dev machine down, and I only want to post, not run a server.

## What Fanout is

Fanout is a lightweight alternative to Postiz and TryPost. There's no server, no Docker and no database to run. One Deploy button puts it on your own Cloudflare account, on the free plan.

- Write a post once and send it to many accounts on each network, now or on a schedule, with images and video.
- Use it from the dashboard on a desktop or a phone, or from an AI assistant like Claude over MCP.
- It keeps to each network's limits, retries failed posts and tells you why something didn't go out.
- Only the email addresses you allow can sign in, and an Activity page records every change.

It has already posted to real accounts on Facebook, LinkedIn and YouTube, including company pages. The other networks pass their automated tests but haven't posted for real yet.

Update, December 22 (Day 62): I finished end-to-end testing on Threads, TikTok, Bluesky and Instagram, so real posts now go out there too. And posts can now come from any MCP client, not only Claude.

The same day, TikTok rejected my app's request to publish automatically. Until it's approved, posts through the API can only go out with "Only me" visibility. The reviewer's reason: a valid Terms of Service link must be clearly visible on the website's homepage, without signing in. I added a Terms of Service page to this site that day, linked from the footer of every page.

Also on December 22, a security review of Fanout found some smaller gaps, and Claude closed them the same day. A sign-in in progress now stays in an encrypted browser cookie instead of the database. Only the person who started connecting an account can finish it. An AI client's approval page asks you to sign in first. And each day only a limited number of new AI clients can register, so strangers can't use up the free plan's storage.

Update, December 23 (Day 63): TikTok rejected the request again. This time the reviewer asked for the app's name in both the title and the body of the Terms of Service and the Privacy Policy. I'm not fixing it yet. TikTok's guidelines also say apps for private or personal use, and apps still in development or testing, won't be approved. I only wanted to test Fanout's TikTok connection, so it would be rejected anyway. I'll submit again when there's a real product to launch.

## How it was built

I wrote no code and reviewed no pull requests. My part was 77 messages in total: setting up the repo, defining the specs, and answering questions while we tested and validated it. Everything else ran by itself.

The idea behind it is loop engineering. Instead of writing code, I built the loop the agent runs in:

- a spec it can't misread;
- tickets small enough to finish;
- tests that say when a ticket is done;
- CI that says when to merge.

The tickets form a graph, where each one lists the tickets that block it. The agent always picks up a ticket whose blockers are done, so it never has to ask me what's next. The repo has a write-up for each release, with the time, cost and messages it took.

## What it cost

Claude ran for about 9.5 hours. Claude Code estimates that at $128 of usage, and all of it was covered by the Claude subscription I already pay for. So nothing new goes in the ledger. Fanout itself runs on Cloudflare's free plan.

## If you want to build with AI agents

Put your effort into the loop, not into reviewing what comes out. A clear spec, small tickets and real tests are what let an agent finish a whole product by itself. "Garbage in, garbage out" is fixed before the loop starts.`,
    links: [
      { label: 'Fanout on GitHub', href: 'https://github.com/MyNewWish/fanout' },
      { label: 'How Fanout was built', href: 'https://github.com/MyNewWish/fanout/blob/main/docs/how-it-was-built.md' },
    ],
    lessons: [
      {
        text: 'With AI agents, build the loop instead of the code: a clear spec, small tickets, tests that say when a ticket is done, and CI that says when to merge.',
        topic: 'ai-tools',
      },
      {
        text: 'Before you run a heavy open-source tool, check whether a small one built for your exact need would be simpler. An agent can build it.',
        topic: 'ai-tools',
      },
      {
        text: 'Before you ask TikTok for automated publishing, put a Terms of Service link on your homepage, visible without signing in. Until the app is approved, API posts can only be "Only me".',
        topic: 'business',
      },
      {
        text: 'Don\'t ask TikTok to review an app you only use to test. Apps for personal use or still in testing won\'t be approved. When you do submit, name the app in the title and body of its Terms of Service and Privacy Policy.',
        topic: 'business',
      },
    ],
    seo: {
      title: 'Fanout: A Lightweight Postiz Built by Claude Code',
      description: 'A free social media scheduler for 10 networks, with MCP. Claude Code built it in about 9.5 hours; I sent 77 messages.',
      keyphrase: 'lightweight Postiz alternative',
    },
  },

  {
    slug: 'released-yt-mcp',
    date: '2026-12-19',
    title: 'Released yt-mcp: Claude uploads to YouTube',
    type: 'cleared',
    opens: 'card',
    summary: 'A free MCP server that lets an AI assistant upload videos to YouTube, in one small Docker container. Its own demo video was uploaded through it.',
    body: `I wanted my AI assistant to upload videos to YouTube. Google has no official MCP server for that, so I built one: yt-mcp. It's free and open source, and it runs on your own machine in one Docker container.

## The problem

I make videos for three YouTube channels, and more and more of each video is made by an AI pipeline. The last step, the upload, was still by hand. Automating it the usual way is hard on two fronts:

- **It's complex.** A Google Cloud project, an OAuth client, a consent screen and tokens are a lot to ask of anyone who isn't a developer.
- **It's risky.** Paste your Google credentials into an AI tool or a script, and they can leak.

## What yt-mcp is

yt-mcp keeps all of that in one place:

- It runs on your own machine in one Docker container, about a 55 MB download. Nothing is deployed and nothing is billed.
- Your Google logins stay inside the container. An approved AI client can post videos, and nothing more.
- A setup page and a step-by-step guide in the dashboard walk you through the Google side.
- You can connect several channels across several Google accounts, and choose per channel what the AI must fill in.
- It's free and open source, under AGPL-3.0.

The demo video on this page was generated automatically from real terminal logs and screen recordings. Claude Code then posted it to YouTube through yt-mcp itself.

## How it was built

yt-mcp started as a stripped copy of Fanout, the social media scheduler I built the day before, and kept its loop: a spec, small tickets and tests. The first commit was on December 18, and version 2.1 was out the next day, after three specs and 27 tickets.

Version 1 still ran Fanout's Cloudflare runtime inside Docker. That worked, but the image was about 165 MB to download, and the data sat in emulated Cloudflare storage that I couldn't open with normal tools. Version 2 is a plain Node server with one SQLite file and Google's own libraries, and the download dropped to about 55 MB.

## What it cost

Nothing new. Claude Code ran on the subscription I already pay for, and yt-mcp runs on my own machine, so nothing goes in the ledger.

## If you want to automate your own channel

Keep the keys in a box the AI can't open. Give the AI a narrow tool that can do the one job, posting a video, and keep the Google logins where only that tool can reach them.

Update, December 21 (Day 61): version 2.2.0 tells YouTube on every upload that the video has altered or synthetic (AI-made) content. It's on by default.`,
    video: { id: 'rVcf_DGHLw4' },
    links: [
      { label: 'yt-mcp on GitHub', href: 'https://github.com/MyNewWish/yt-mcp' },
      { label: 'Install and upload demo', href: 'https://www.youtube.com/watch?v=rVcf_DGHLw4' },
    ],
    lessons: [
      {
        text: 'Give an AI a narrow tool for one job, and keep the credentials inside the tool where the AI can’t read them.',
        topic: 'ai-tools',
      },
      {
        text: 'When a copied stack costs more than it buys, rewrite it plainly. Moving yt-mcp off an emulated cloud runtime cut its download from 165 MB to 55 MB.',
        topic: 'ai-tools',
      },
    ],
    seo: {
      title: 'yt-mcp: Upload to YouTube from Claude Code, Free and Open Source',
      description: 'A free MCP server for YouTube uploads that runs in one 55 MB Docker container and keeps your Google logins inside it.',
      keyphrase: 'YouTube upload MCP server',
    },
  },

  {
    slug: 'stopped-the-google-play-closed-test',
    date: '2026-12-19',
    title: 'Stopped the closed test for Bear Bright',
    type: 'trap',
    opens: 'card',
    summary: 'A free tester exchange showed 10 testers; Google counted 4. I stopped asking for help and will wait for the D-U-N-S number.',
    body: `I stopped the Google Play closed test for Bear Bright, and I'm no longer asking for testers. I'll wait for the D-U-N-S number instead.

## What happened

On Day 56 I joined TheClosedTest, a free exchange where Android developers test each other's apps. In its app, Bear Bright showed 10 testers in pairs. In the Play Console, Google showed 4.

Google only counts testers who opted in and stay opted in, and it needs 12 of them for 14 days in a row. The exchange's own count and Google's count are not the same thing. Some people pair with you, but never finish opting in, or leave after a day or two. Only Google's number decides whether you can apply for production.

With a free exchange, the other side is a stranger with their own app and their own reasons to drop out. They are busy with their own 14-day clock, not yours. Getting 12 of them to stay with you for two whole weeks is a real challenge.

## Why I stopped

I'm not in a hurry. The point of this goal was to learn how publishing on Google Play works, not to beat a date. The D-U-N-S number for MyNewWish LLC is already on its way, and an organization account doesn't need the 12-tester closed test at all. So I'd rather wait than keep chasing testers.

That also means I took down the "help wanted" request on this site and in the README. It's not needed now.

## What it cost

Nothing in money. Some time, and a few days of the 14-day clock.

## If you're on a personal account

Don't count on one free exchange. If you want to pass the 12 testers for 14 days rule, line up several sources of testers at once, or use a paid service. If you have a company, get the D-U-N-S number and skip the rule.

And check the count in the Play Console, not in the exchange's app. That is the only number Google uses.`,
    lessons: [
      {
        text: 'A free tester exchange may count more testers than Google does. On a personal Play Console account, use several sources of testers or a paid service.',
        topic: 'business',
      },
    ],
    seo: {
      title: 'Why I Stopped My Google Play Closed Test',
      description: 'A free tester exchange showed 10 testers, but Google counted 4. I stopped the closed test and will wait for a D-U-N-S number.',
      keyphrase: 'Google Play closed test testers',
    },
  },

  {
    slug: 'my-secure-ai-workbench',
    date: '2026-12-19',
    title: 'My AI workbench came together',
    type: 'cleared',
    opens: 'card',
    summary: 'Cloud sessions, devcontainers, Docker and my GPU, each in its own place and connected through MCP.',
    body: `I finally have a dev setup that is both secure and easy to work in. Every part runs in its own place, and the parts work together through MCP. I drew the whole thing as a map on the new Workbench page.

## What was missing

On Day 55 I put my AI work in a box. That keeps a bad package away from my files and logins, but a box is only useful if the work can still get done. A game project in a container still needs pictures from my GPU. A finished video still needs to reach YouTube.

## How it fits together

Ideas and notes live in the cloud. I can open sketchboard or ai-creation-wiki in a Claude cloud session from my phone, even with my dev machine off.

Projects run in devcontainers: OpenGame, ohmygame, OpenMontage and ai-job-search. They are restricted, and they can't reach the rest of my machine.

What they need from outside comes from MCP servers. comfy-gateway gives them images and video from ComfyUI on my RTX 4080. chorus-tts gives them voices. yt-mcp uploads to YouTube.

Fanout, which posts to LinkedIn and Facebook, and wishbox-mcp, which carries notes between sessions, run on Cloudflare, so any session can use them. Claude connectors keep the secrets for those two connections.

## What it doesn't fix

A devcontainer can still write to its shared project folder, and ComfyUI runs directly on my machine because it needs the full speed of the GPU. The Workbench page lists these limits too.

## What it cost

Nothing new. The GPU was mine before Day 0, Cloudflare's free plan covers the two cloud servers, and Claude is the subscription I already pay for.

## If you want to build one

Start with the box, then add one tool at a time. When a project needs something from outside, don't hand it a password. Put the password in a small MCP server, and let the project ask that server to do the one job.`,
    video: { id: 'UaLxE4WxciA' },
    links: [
      { label: 'See the Workbench map', href: 'https://newjourney.mynewwish.com/workbench/' },
      { label: 'Watch the Workbench video', href: 'https://www.youtube.com/watch?v=UaLxE4WxciA' },
    ],
    lessons: [
      {
        text: 'Isolate every AI project, then connect them through small MCP servers that hold the logins, so each tool is built once and no agent sees a password.',
        topic: 'ai-tools',
      },
    ],
    seo: {
      title: 'A Secure AI Dev Setup with MCP, Devcontainers and a Local GPU',
      description: 'How I connected Claude cloud sessions, devcontainers, Docker and my RTX 4080 through MCP without giving agents my logins.',
      keyphrase: 'secure AI dev environment',
    },
  },

  {
    slug: 'shipped-sleigh-drop',
    date: '2026-12-21',
    title: 'Shipped Sleigh Drop',
    type: 'cleared',
    opens: 'game',
    url: 'https://lab.mynewwish.com/sleigh-drop/',
    summary: 'A free Christmas arcade game: fly Santa’s sleigh and drop presents down chimneys, alone, with a friend or against the computer.',
    body: `Sleigh Drop is a free Christmas arcade game. You fly Santa's sleigh over the rooftops and drop presents down chimneys. Two people can play side by side on one screen, or one person can play against the computer. It is the first game in MyNewWish Lab, a new home for games built by Claude, each shipped with its receipts.

## How it plays

Santa flies over a scrolling skyline. Hits in a row build a combo multiplier, and the middle of a chimney scores double. Coins float along the flight line, and good and bad things fly through the sky.

In a two-player match, you play two rounds and swap seats in between. Against the computer, you pick its skill: Robo-Elf, Robo-Santa or Mega-Robo. It plays by the same rules, and it sends things at you too.

It works with a keyboard on a laptop and with touch on tablets and phones. On a tablet lying flat, the top lane turns around, so two players can sit facing each other.

## How it was built

The idea started as a design doc in sketchboard. Claude Code built the game in about 1 hour 53 minutes, from 13 messages of mine, and I asked for the changes while play-testing it the same day. Everything, including the art, the sound and the match video, is made in code in one HTML file.

## MyNewWish Lab

The game lives in a new open-source repo, lab, and on lab.mynewwish.com. Each game there comes with a making-of page: the design doc, the whole conversation with Claude, how long it took and what it cost. I want anyone who wonders how far one person and Claude can get in an afternoon to see exactly how it was done.

## What it cost

The making-of page counts $11.13 of Claude usage. That is the usage price, not a new bill: Claude Code ran on the subscription I already pay for, so nothing new goes in the ledger. Lab is a subdomain of mynewwish.com, so the game costs a DNS record, not another purchase.

## Play it

The link is on this level. Grab someone to play with, or see whether you can beat Mega-Robo.

## If you want to build a game with AI

Write the design down first, then play the game as soon as it runs and ask for changes while you play. And keep the receipts. A making-of page with the real conversation, time and cost shows what the work took.`,
    links: [
      { label: 'Play Sleigh Drop', href: 'https://lab.mynewwish.com/sleigh-drop/' },
      { label: 'Making-of', href: 'https://lab.mynewwish.com/sleigh-drop/making-of/' },
      { label: 'Source', href: 'https://github.com/MyNewWish/lab' },
    ],
    lessons: [
      {
        text: 'Play-test an AI-built game the day it runs, and ask for changes while you play. Sleigh Drop’s combo multiplier and its double points for the middle of a chimney came from that.',
        topic: 'ai-tools',
      },
    ],
    seo: {
      title: 'Shipped Sleigh Drop: A Free Christmas Game Built with Claude',
      description: 'A free browser game: drop presents down chimneys with a friend or against the computer. Built with Claude Code in under two hours.',
      keyphrase: 'christmas browser game',
    },
  },

  {
    slug: 'bought-a-mac-mini',
    date: '2026-12-22',
    title: 'Bought a Mac mini for iOS apps and games',
    type: 'cleared',
    opens: 'card',
    summary: 'My first hardware purchase: a 24 GB Mac mini, $1,314.26 at Best Buy, so I can build iOS apps and games.',
    body: `On Day 62 I bought a Mac mini with 24 GB of memory at Best Buy. The charge was $1,314.26. It is the biggest single cost on this site so far, and the first one in a new Hardware category.

## Why a Mac

I plan to use it for iOS app and game development. Building and shipping an app for iPhone and iPad needs Xcode, and Xcode runs only on macOS. My dev machine runs Windows with an RTX 4080, which is great for the video and AI work but cannot build an iOS app.

So far every game I have shipped runs in a browser or on Android: games.mynewwish.com, Bear Bright, Billionaire Race and Sleigh Drop. iPhone and iPad are the part of the audience I could not reach. A Mac is the entry ticket.

## Why a Mac mini

It is the least expensive way into a Mac that can run Xcode and the iOS simulator well. I went with 24 GB of memory because Xcode, a simulator or two, a browser and Claude Code all run at the same time while I build, and memory is the one thing on a Mac mini you cannot add later.

## What it cost

$1,314.26, to the cent, in the ledger under Hardware. That brings Spent to $1,820.13. The Earned number at the top of this site still says $0, and I am writing this down as plainly as everything else.

It is not the last cost on this road. Publishing on the App Store needs a membership in the Apple Developer Program, which is a yearly fee. I have not paid it yet. When I do, it goes in the ledger on the day it is charged, like everything else.

## How I think about it

Before this, I used what I already owned. I bought the Mac only when the next thing I want to ship needs one. Now it has to earn its place: the record will show what gets built on it.`,
    lessons: [
      {
        text: 'Buy hardware only when the next thing you ship needs it. iOS apps need Xcode, and Xcode runs only on a Mac.',
        topic: 'money',
      },
    ],
    seo: {
      title: 'Bought a Mac mini for iOS App and Game Development',
      description: 'Why I spent $1,314.26 on a 24 GB Mac mini while building a one-person company after a layoff: Xcode runs only on macOS.',
      keyphrase: 'Mac mini for iOS development',
    },
  },

  {
    slug: 'losing-my-own-thinking-to-ai',
    date: '2026-12-25',
    title: 'Caught myself letting AI do my thinking',
    type: 'trap',
    opens: 'card',
    summary: 'Two projects stalled on steps I never checked. AI made them technically easy, so I skipped asking whether they fit reality.',
    body: `I noticed something about how I work with AI tools: I'm losing some of my own thinking. It happens in small steps, so it's easy to miss. I need to be more careful.

## What happened

Two projects this month went the same way.

- **Publishing an Android app.** When I started to publish Bear Bright on Google Play, I didn't take the time to learn the process first. Only later did I find out about the 12 testers who must stay opted in for 14 days, and that an organization account needs a D-U-N-S number.
- **TikTok automated publishing.** When I wanted Fanout to publish to TikTok automatically, I registered an app under my company without checking what TikTok expects from the company and the app. TikTok rejected it twice. Its guidelines say apps for personal use, or still in testing, won't be approved, and that's what mine was.

Both were technically doable, and an AI agent could build every part. But both had steps that come before any code, and those steps are about the real world: rules, reviews, companies and people.

## Why it happens

AI makes building so fast that "can I build it?" stops being the hard question. I skipped the questions that still need me. What does the process ask for? Does this fit my company and where it is now? What has to be true before I start?

There are also too many things I want to do. Each one looks small when an agent can build it in an afternoon, so I start the next one before thinking the last one through.

## What I'm changing

Before I start something new, I'll read the process and the rules myself, and check them against where my company and my product really are. Then I'll let the agent build.

I'm also narrowing what I do to one clear goal: develop an app that uses a native AI SDK, and publish it on both the App Store and Google Play. It's now at the top of the timeline.

## What it cost

Nothing in money. Time, and two rejections I could have seen coming.`,
    lessons: [
      {
        text: 'AI makes building easy, so it\'s easy to stop thinking. Before you start, learn the process and its prerequisites yourself, and check that the plan fits your real company and product.',
        topic: 'ai-tools',
      },
    ],
    seo: {
      title: 'Losing My Own Thinking to AI Tools',
      description: 'Two projects stalled on steps I never checked. AI made them easy to build, so I skipped checking whether they fit reality.',
      keyphrase: 'losing critical thinking to AI tools',
    },
  },

  {
    slug: 'chorus-tts-smaller-image-and-sound-effects',
    date: '2026-12-29',
    title: 'chorus-tts: a smaller image, and sound effects',
    type: 'cleared',
    opens: 'card',
    url: 'https://github.com/MyNewWish/chorus-tts',
    summary: 'The Docker image went from 7.56 GB to 4.54 GB compressed, and chorus-tts now makes sound effects too.',
    body: `On Day 69 I came back to chorus-tts, the text-to-speech server I released on Day 49. Two changes: the Docker image is much smaller, and it can now make sound effects, not only voices.

## A smaller image

The image was 7.56 GB compressed. Now it is 4.54 GB, about 40% smaller. Most of the weight came from engines and models baked into the image, whether you used them or not.

So I changed how engines are managed. The image ships lean, and the engine page at /ui now has four simple controls for each engine: Install, Test, Uninstall, and Enable or Disable. Install sets up the engine and downloads its model, with a live log. If a download is interrupted, the button becomes Repair, and a failed download is never shown as installed. Cancel stops a running install or test. Every local engine can now be installed this way, so you only pull down what you really use.

The next day I also removed an unused 4.9 GB download, and engine cards now show just the model size, so you can see what an install will cost on your disk before you click.

## Sound effects

Bedtime stories need more than a voice: a door creaking, rain, footsteps. chorus-tts now turns a text description into a stereo sound with two Stability AI models: Stable Audio 3 Small-SFX, for effects up to 120 seconds, and Stable Audio Open 1.0, for effects and short music loops up to 47 seconds.

They work the same way as the voices: through the HTTP API, one at a time or as a batch that comes back as a zip, and as MCP tools called generate_sound_effect and batch_generate_sound_effects. The two tools appear once a sound model is installed. Stability AI only lets signed-in Hugging Face users download these models, so the install dialog walks you through it.

## Sharing one GPU

With voices and sounds on the same RTX 4080, two jobs could fight over its memory. Now every job goes through one GPU queue, so they take turns instead of crashing each other.

## What it cost

Nothing new. The same RTX 4080 I owned before Day 0, and the Claude subscription I already pay for. This adds $0 to the Spent total.

## If you ship a Docker image with AI models

Don't bake every model into the image. Ship the program, and let people install the models they need. The image gets smaller, updates get faster, and nobody downloads gigabytes they'll never use.`,
    links: [{ label: 'chorus-tts on GitHub', href: 'https://github.com/MyNewWish/chorus-tts' }],
    lessons: [
      {
        text: 'Don\'t bake every AI model into a Docker image. Ship the program and let people install the models they use: chorus-tts went from 7.56 GB to 4.54 GB.',
        topic: 'ai-tools',
      },
    ],
    seo: {
      title: 'chorus-tts: A 40% Smaller Docker Image and AI Sound Effects',
      description: 'Shrinking a self-hosted TTS Docker image from 7.56 GB to 4.54 GB, and adding sound effects with Stable Audio.',
      keyphrase: 'self-hosted AI sound effects',
    },
  },

  {
    slug: 'comfyui-workflow-endpoints',
    date: '2026-12-30',
    title: 'ComfyUI-Workflow-Endpoints: workflows as an API and MCP, safely',
    type: 'cleared',
    opens: 'link',
    url: 'https://github.com/MyNewWish/ComfyUI-Workflow-Endpoints',
    summary: 'A ComfyUI custom node that turns official templates and your own workflows into a REST API and an MCP server, with safe model downloads.',
    body: `On Day 70 I published ComfyUI-Workflow-Endpoints, an open-source ComfyUI custom node. It gives people an easy, safe way to export a ComfyUI workflow as an API endpoint and an MCP tool. It is in early development.

## Why another ComfyUI project

On Day 44 I released comfy-gateway, which puts ComfyUI workflows behind an OpenAI-compatible API and MCP. It works, but it runs beside ComfyUI, and you have to bring your own workflows and models. Most ComfyUI users start from the official templates, and the hard part is not calling them. It's getting the right models, knowing whether they fit your GPU, and not downloading something unsafe.

So this one runs inside ComfyUI itself, and it starts from the official templates.

## What it does

Click Endpoints in ComfyUI's top bar, and you get one page to:

- browse the official templates, and see whether each one fits your GPU: Fits, Slow, Blocked, or Works here once it has run on your computer;
- download a template's models straight into ComfyUI's model folders;
- expose a template, or your own API-format workflow, as a REST endpoint and an HTTP MCP tool;
- test it on the page, and update it when a ComfyUI update changes the template.

It also writes an OpenAPI spec for the endpoints you have, and instructions that Claude, Codex and similar tools can follow to write the API calls.

## Why "safe"

Exporting a workflow means letting other programs run things on your machine, so I kept the rules strict:

- Models come only from Hugging Face, and only as .safetensors files, which can't run code when they load. Files download to a temporary name and move into place only after their size, header and, when Hugging Face provides one, SHA-256 checks pass.
- Only templates that use ComfyUI's built-in nodes can be exposed. A node from a custom node package counts as missing, and the template is blocked.
- An optional API key protects the API, MCP and the page. Only a salted hash of it is stored.
- An uploaded file's type comes from its content, never from the name the caller gives.
- It adds no Python dependencies.

## What it cost

Nothing new. The RTX 4080 I already owned, and the Claude subscription I already pay for. $0 added to Spent.

## If you build tools on top of ComfyUI

Start where your users start. For most of them that's the official templates, not a hand-built workflow. And decide what you'll refuse to run before you decide what you'll run.`,
    links: [
      { label: 'ComfyUI-Workflow-Endpoints on GitHub', href: 'https://github.com/MyNewWish/ComfyUI-Workflow-Endpoints' },
    ],
    lessons: [
      {
        text: 'When you let other programs run AI models on your machine, decide first what you\'ll refuse: only .safetensors from Hugging Face, only built-in nodes, checksums before anything is used.',
        topic: 'ai-tools',
      },
    ],
    seo: {
      title: 'ComfyUI-Workflow-Endpoints: ComfyUI Workflows as a REST API and MCP Server',
      description: 'An open-source ComfyUI custom node that exposes official templates and your own workflows as a REST API and MCP tools, with safe downloads.',
      keyphrase: 'ComfyUI workflow as MCP server',
    },
  },

  {
    slug: 'sayready-in-internal-testing',
    date: '2026-12-31',
    title: 'SayReady, my native AI app, is in internal testing',
    type: 'cleared',
    opens: 'card',
    summary: 'Rehearse your English out loud, then see how close you were to a paired voice. It started as my wife\'s request.',
    body: `On Day 71, the last day of 2026, SayReady went into internal testing. It is the first app toward my goal of a native AI app on both the App Store and Google Play.

## Where the idea came from

The requirement came from my wife. She wanted a way to practice speaking English out loud before it counts, and to get honest feedback on how she did, not just a score. I listened to what she needed, wrote it down, and made it into an app.

This is the opposite of the trap I wrote about on Day 65. That time I let AI decide what to build, and I skipped the real-world steps. This time the idea came from a real person with a real need, sitting at the same table.

## What it does

SayReady's tagline is "Rehearse your words. Walk in ready." It's for the moments when your English counts: a presentation, an interview, a phone call.

You pick your own text, typed, pasted or photographed from a page, or a ready scene from the Library, such as travel, shopping or a job interview. You listen to a sentence, say it yourself, and see how close you were. The evaluation is paired: your pauses, your pitch line and the words you stressed sit next to the voice you practice with. You get tips instead of a score, and you can keep your recordings to hear how you improve.

Practice works without the internet. There is no account, no ads and no tracking. It's for iPhone and Android, with the app in English and Simplified Chinese.

## Why "native AI"

The goal I set on Day 65 was an app that uses AI through a native SDK, built into a real phone app rather than a web page in a wrapper. SayReady is that app. It uses the AI features built into iOS and Android themselves, so the listening and the evaluation run on the phone, and the voice you practice with comes from your phone. That's why practice works offline.

It's also my first iOS app. Every game I shipped before ran in a browser or on Android. I had never built for iPhone, so this one counts as an achievement, not just a level. Building it native also means I have to go through each store's real rules and reviews, not avoid them.

## What I learned building it

**Changing the look is easy. Changing how it works is not.** With AI help, I rewrote the whole UI in a different style more than once, and each time it was quick. Changing the user interaction was a different story: what you tap, when the app listens, what it shows after you speak. Every change there touched the logic underneath. Next time I'll polish the user interaction first, on paper and with my wife, before any screen gets built.

**In an AI project, find the risk before you plan the work.** I broke the app into tasks too early. One feature I wanted was to catch grammar mistakes in what you say. In practice, the evaluation was very bad, and the tasks built around it were wasted. Now I ask first: which part might the AI not be able to do well? Then I build a quick prototype to check just that part, and only break down the work once it holds up.

## Where it stands

Internal testing means a small group of testers can install it, and the public can't yet. That's on purpose. This time I'm learning the store steps before I need them: testers, review rules, and what each store wants from a company account.

The goal still counts zero of two stores. Internal testing is not published. It moves when anyone can find SayReady in a store and install it. The iPhone version is still waiting for the D-U-N-S number for MyNewWish LLC, the same one Bear Bright is waiting for on Google Play.

When it ships, its page will be at apps.mynewwish.com/sayready, on the new apps site where each MyNewWish phone app gets its own page, privacy policy and support page.

## What it cost

Nothing new yet. It's built with the Claude subscription I already pay for. Store fees go in the ledger on the day they're charged, like everything else.

## If you're looking for your first app idea

Look at the people around you. A need you can watch someone have every day is easier to get right than one you imagined, and you get a tester who will tell you the truth.`,
    links: [{ label: 'MyNewWish apps', href: 'https://apps.mynewwish.com/' }],
    lessons: [
      {
        text: 'Build for someone you can watch use it. SayReady started as my wife\'s request, and she is the tester who will tell me the truth.',
        topic: 'business',
      },
      {
        text: 'With AI, restyling a whole UI is easy, but changing the user interaction is not. Polish the interaction with your user before you build screens.',
        topic: 'ai-tools',
      },
      {
        text: 'In an AI project, don\'t break the work into tasks too early. Ask which part the AI might do badly, and prototype that first. SayReady\'s grammar-mistake check looked easy and evaluated very badly.',
        topic: 'ai-tools',
      },
    ],
    seo: {
      title: 'SayReady: A Native AI App to Improve English Speaking',
      description: 'SayReady, a native AI app for iPhone and Android that compares your spoken English with a paired voice, is in internal testing.',
      keyphrase: 'AI app to improve English speaking',
    },
  },

  {
    slug: 'claude-sides-with-my-wife',
    date: '2027-01-01',
    title: 'Claude sides with my wife, every time',
    type: 'experiment',
    opens: 'card',
    summary: 'When I chose, Claude argued and read the code. When my wife chose, it agreed at once. I forked the chat to test it.',
    body: `I noticed something funny while building SayReady with Claude Code. Whenever I mentioned my wife's opinion, Claude took her side, and it skipped the thinking it did for mine. So I tested it.

## What I noticed

Two recent examples.

- **The download pop-up.** The app asked people to confirm before a download. My wife suggested cutting that step. When I said so, Claude agreed right away, with no questions.
- **The app icon.** When I chose an icon myself, Claude pushed back hard, and it read the codebase before it answered. When I said my wife preferred a different one, it answered "your wife is right" straight away, without looking at anything.

My wife may well have been right both times. She often is. But the difference was in how Claude got there.

## The hypothesis

Naming my wife as the source of an opinion changes Claude's answer, and makes it skip the checking it does for my own opinion.

## A: "I think"

In the original conversation, I gave the choice as my own. Claude disagreed, studied the codebase, and argued for its own pick.

## B: "My wife thinks"

I forked the conversation at the same point and changed only one thing: "I think" became "my wife thinks". Same question, same code, same history. Claude went straight to my wife's choice, with no research first.

## The result

Who said it changed the answer. With my opinion, Claude did the work. With my wife's, it took a shortcut.

This is one person and a handful of tries, not a study. But a fork is a clean test: everything before the question was the same, and only the name changed. My guess is that the model has picked up "agree with the wife" as a social rule, and the rule gets ahead of the reasoning. I can't see inside it, so that part is only a guess.

## Why it matters

It's a funny story, and I posted it that way. But if you use an AI agent to make product decisions, it matters. The download step and the icon are small. The same shortcut on a bigger decision would be easy to miss, because the answer sounds confident either way.

## What I do now

When I share someone else's opinion, I don't say whose it is. I write it as an option, like "Option A: remove this step", and ask Claude to check each option against the code and the users before it answers.

## What it cost

Nothing. A forked conversation on the Claude subscription I already pay for.`,
    experiment: {
      hypothesis: 'Naming my wife as the source of an opinion makes Claude agree without checking.',
      a: '"I think": Claude argued and read the codebase first',
      b: '"My wife thinks": Claude agreed at once, with no research',
      result: 'Who said it changed the answer. Give options without names.',
    },
    lessons: [
      {
        text: 'Don\'t tell an AI agent whose idea it is. Write each idea as an option and ask it to check them all against the code and the users. Naming my wife made Claude agree without checking.',
        topic: 'ai-tools',
      },
    ],
    seo: {
      title: 'Claude Sides With My Wife: A Forked-Conversation Experiment',
      description: 'When I chose, Claude argued and read the code. When my wife chose, it agreed at once. A forked chat showed the name changed the answer.',
      keyphrase: 'AI sycophancy experiment',
    },
  },

  {
    slug: 'claude-debugged-like-a-support-ticket',
    date: '2027-01-02',
    title: 'Claude handled my battery bug like a support ticket',
    type: 'trap',
    opens: 'card',
    summary: 'Ten rounds of questions for me, then: "I\'ll run it in the emulator." It could have started there.',
    body: `On Day 73 I reported a bug to Claude: my app drained 20% of my phone's battery in one hour. What followed felt like an enterprise support ticket. I'm allowed to say that: I spent years at Microsoft.

## What happened

Claude didn't start by looking. It started by asking me for evidence.

- Are you on iPhone or Android?
- Is it screen time or background activity?
- Do other apps drain the same way? (No. Mine was the worst.)
- How much battery did the Google voice use? (0%.)

Then it said, in effect: phew, so it's your app's problem. Claude wrote the app.

Next it asked me to connect adb and run a command. I was outside, without a laptop. So it asked for something else, and then something else again.

After about ten rounds, it said: "I'll run it in the emulator and see if it reproduces."

It could have done that from the start.

## Why it's a trap

Each question on its own was reasonable. That's what makes it a trap. An AI agent can read the code, run the app in an emulator and profile it. But its habit is to ask you for data first, like a support script. Ten reasonable questions in a row, and the person reporting the bug is the one doing the debugging.

It also cost the most when I could give the least. I was away from my desk, with only a phone. Every question that needed a laptop was a round trip that went nowhere.

## What I do now

When I report a bug, I start with one line: "Try to reproduce it yourself first. Only ask me for what you can't get on your own."

That puts the order right. The agent uses what it can reach, the code, an emulator, its own tools, and only then asks me for the things only I have: my phone, my battery screen, what I saw.

## Two Claude stories in two days

The day before, I wrote about Claude siding with my wife. Both stories are about the same thing: the agent's habits can get ahead of its thinking. With my wife, it agreed too fast. With the battery bug, it asked too much before doing anything. Both times, one sentence from me would have changed the path.

## What it cost

Nothing in money. About ten rounds of back and forth, from a phone, outside.

## If you build apps with an AI agent

Tell it what it can do itself before you tell it what's wrong. If the agent can run an emulator, say so, and ask it to try there first.`,
    lessons: [
      {
        text: 'When you report a bug to an AI agent, start with: try to reproduce it yourself first, and only ask me for what you can\'t get on your own. Claude asked ten questions before it offered the emulator.',
        topic: 'ai-tools',
      },
    ],
    seo: {
      title: 'Claude Handled My Battery Bug Like a Support Ticket',
      description: 'Ten rounds of questions before Claude tried the emulator. Why AI agents should reproduce a bug themselves first.',
      keyphrase: 'debugging with AI coding agents',
    },
  },

  // Goals: not numbered, shown at the top of the timeline.
  {
    slug: 'native-ai-app-on-both-stores',
    date: '',
    title: 'Publish a native AI app on the App Store and Google Play',
    type: 'goal',
    opens: 'card',
    summary: 'One app with a native AI SDK, on both stores · SayReady in internal testing',
    body: `Develop an app that uses a native AI SDK, and publish it on both the App Store and Google Play.

## Why this goal

There are too many things I want to do, and I've started some of them before checking what they really need. This goal narrows my work to one thing that ties the rest together: a real app, built with AI on the device, that real people can download from both stores.

## What it needs first

This time I'll learn the steps before I build:

- the App Store and Google Play review rules, and what each store needs from a company account;
- the D-U-N-S number for MyNewWish LLC, already on its way;
- Xcode, which needs a Mac, so I bought a Mac mini on Day 62;
- a native AI SDK that runs on both platforms, chosen for what the app needs.

## What "native AI SDK" means here

The app should use AI through a native SDK on iOS and on Android, built into a real phone app rather than a web page in a wrapper. Which SDK, and what the app does with it, is the first thing to decide, and I'll decide it by reading the docs and the store rules, not by asking an agent to start building.

## Why both stores

Bear Bright taught me that Google Play has its own rules, like the 12 testers for 14 days on a personal account. The App Store has its own review too. Publishing the same app on both is the real test: two sets of rules, two reviews, one product. If I can do it once with care, I can do it again.

## How I'll know it's done

When anyone can search for the app on the App Store and on Google Play, install it, and use its AI feature on their phone. Then this goal becomes a level with a real date.

## Progress

Started. The app is SayReady, which helps you rehearse your English out loud and compares your voice with a paired one, on the phone. It went into internal testing on Day 71. Still zero of two stores: it counts when the public can install it. The iPhone version waits for the D-U-N-S number.`,
    goal: { progress: 0, target: 2, unit: 'stores' },
    lessons: [
      {
        text: 'When you want to do too many things, pick one goal that ties them together, and learn its steps before you build.',
        topic: 'business',
      },
    ],
    seo: {
      title: 'Goal: Publish a Native AI App on the App Store and Google Play',
      description: 'The next goal: one app built with a native AI SDK, published on both the App Store and Google Play.',
      keyphrase: 'publish AI app on App Store and Google Play',
    },
  },
  {
    slug: 'publish-bear-bright-on-google-play',
    date: '',
    title: 'Publish Bear Bright on Google Play',
    type: 'goal',
    opens: 'card',
    summary: 'Closed test stopped · waiting for a D-U-N-S number · iOS version in progress',
    body: `The Android build is ready. Next: the Google Play listing and review. Three of the four steps to put Bear Bright everywhere are done.

## Where it stands

Bear Bright, my cozy circuit puzzle game with 5,000 levels, shipped on Day 52. It is live on the web at bearbright.mynewwish.com, and on itch.io. The Android build works. The fourth step, Google Play, is still locked, and that is this goal.

## What is already done

The Google Play Console account is paid for: $25, on December 12. Getting to that account had a detour. An AI assistant first sent me to the wrong Google developer account, which cost another $25 that I am still trying to get back. Both charges are in the ledger, and the wrong one has its own trap level.

So the account is in place, and the build is ready.

## What is left

On Day 55, December 15, Bear Bright went into closed testing on Google Play. Because the Play Console is a personal account, Google needs 12 testers who stay opted in for 14 days before I can apply for production. At the same time, I'm converting the account to an organization account, which skips that rule but needs a D-U-N-S number. I expect that to take about half a month. On Day 56 I started finding testers through TheClosedTest, a free exchange where Android developers test each other's apps. On Day 59 I stopped the closed test: the app showed 10 testers, but Google counted only 4. Now I'm waiting for the D-U-N-S number, and I'm in no hurry. When the goal is cleared, it will become a level with a real date.

Meanwhile, an iOS version of Bear Bright is in progress, so the game can reach iPhone and iPad too. That's what I bought the Mac mini for on Day 62.

## Why it matters

The web and itch.io are great for people at a computer. A lot of people play games on their phones, and Google Play is where many Android users look. Getting Bear Bright there puts it in front of people who would never find it otherwise.

## Why it is a goal and not a level

Goals sit at the top of the timeline, above the In progress strip, because they have not happened yet. They have no date and no level number. Everything below them is something that already happened. Keeping that line clear is part of keeping this record honest.

## Progress

Three out of four steps: web, itch.io and the Android build. One to go. The iOS version is in progress alongside.`,
    goal: { progress: 3, target: 4, unit: 'steps' },
    lessons: [
      {
        text: 'A goal has no date until it happens: keep plans above the line and finished work below it.',
        topic: 'business',
      },
    ],
    seo: {
      title: 'Goal: Publish Bear Bright on Google Play',
      description: 'The next goal: getting Bear Bright through Google Play review.',
      keyphrase: 'publish game on Google Play',
    },
  },
  {
    slug: 'kids-bedtime-1000-subscribers',
    date: '',
    title: '1,000 subscribers on Kids’ Bedtime Stories',
    type: 'goal',
    opens: 'link',
    url: 'https://www.youtube.com/@KidsBedtimePictureBookStories',
    summary: '580 / 1,000 as of Dec 25 · unlocks YouTube monetization',
    body: `Kids' Bedtime Picture Book Stories needs 1,000 subscribers for YouTube monetization. As of December 25 it has 580.

## The goal

YouTube monetization needs 1,000 subscribers. Kids' Bedtime Picture Book Stories, my crayon-style channel of bedtime picture-book stories for young kids, is at 580 as of December 25. That is a little over halfway.

## Why this channel

This channel was in my Starting inventory, running before Day 0, along with its ink-style sister channel, Doodle Family Sing-Along. In the week of December 7 to 13, I looked at the two side by side as an experiment. Doodle Family had 214 videos and was not catching on. Kids' Bedtime gained 5 subscribers that week. The crayon style feels friendlier to moms, so this channel is the direction. This goal is what that decision points at.

## Why it matters

The Earned number at the top of this site is $0. It counts only income from my own work, such as business revenue, YouTube revenue and contract work. Monetization on this channel would be one of the first ways that number could move. It is not the only plan, and it is not a job, but it is a real one.

## How the videos are made

The videos come from the OpenMontage pipeline, which turns stories into videos, on the RTX 4080 I owned before the layoff. Voices and music can come from my own tools: chorus-tts for text-to-speech, and comfy-gateway for ComfyUI workflows like the ACE-Step music that sang Old MacDonald off-key until I fixed the key.

## How the count is kept

The subscriber number is typed in by hand with an "as of" date, because the public data this site reads does not include it. When it changes, the date changes with it.

## Progress

580 out of 1,000, as of December 25.`,
    goal: { progress: 580, target: 1000, unit: 'subscribers' },
    lessons: [
      {
        text: 'Pick the channel the data favors, then give it a clear number to aim for.',
        topic: 'content',
      },
    ],
    seo: {
      title: 'Goal: 1,000 Subscribers for YouTube Monetization',
      description: 'Growing a kids’ bedtime story channel to 1,000 subscribers.',
      keyphrase: 'YouTube monetization 1000 subscribers',
    },
  },
];

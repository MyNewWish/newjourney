# Laid off from Microsoft. Building MyNewWish.

**A real restart, played one level at a time. Every date, dollar and mistake is real.**

👉 **[mynewwish.com](https://mynewwish.com)**

[![The New Journey site: spending, days on the journey, goals and a timeline of levels](docs/images/mynewwish-home.jpg)](https://mynewwish.com)

On October 21, 2026 I was laid off from Microsoft. That day is Day 0. Since then I've been doing two things at once: looking for my next AI engineer role, and building a one-person company, **MyNewWish LLC**. This repo is the public journal of that journey, shown as a game map. Wins are *levels*, mistakes are *traps*, hard bugs are *bosses*, and plans are *goals*.

If you've just lost your job, this is for you.

---

## 1. What a laid-off engineer can actually do

You don't have to choose between "find a job" and "build something". I did both, and each one helped the other. Everything I shipped for the company is also something I can show in an interview.

| What I did | What I used | Cost |
|---|---|---|
| Got an AI coding partner on Day 3 | [Claude Pro](https://claude.ai), later Claude Max, with Claude Code | $22.06/mo, then $94.82/mo |
| Prepared for interviews in public | A YouTube channel: [The AI Engineer Interview](https://www.youtube.com/@TheAIEngineerInterview) | $0 |
| Turned a failed coding test into a tool | A local HackerRank-style [practice app](https://github.com/MyNewWish/hackerrank) | $0 |
| Rebuilt my résumé | [ai-job-search](https://github.com/ai-job-search-dev/ai-job-search): write impact once, generate every résumé | $0 |
| Put up a profile page that shows my work in under a minute | [My profile](https://newjourney.mynewwish.com/profile/) | $0 |
| Used my own GPU as an AI API | [comfy-gateway](https://github.com/MyNewWish/comfy-gateway) (images) and [chorus-tts](https://github.com/MyNewWish/chorus-tts) (voices), with ComfyUI behind an OpenAI-compatible API | $0, on an RTX 4080 I already had |
| Shipped games | [games.mynewwish.com](https://games.mynewwish.com), [Bear Bright](https://bearbright.mynewwish.com/), a cozy puzzle with 5,000 levels, and [Billionaire Race](https://billionaire-race.mynewwish.com/), a stock-market battle game | $25 Play Console |
| Built a social media scheduler without writing code | [Fanout](https://github.com/MyNewWish/fanout): a lightweight Postiz for 10 networks, with MCP, built by Claude Code in a loop | $0, covered by my Claude plan |
| Kept making kids' videos | The OpenMontage pipeline and two YouTube channels | $0 |
| Hosted everything | One domain, Cloudflare, GitHub | $59.56 for 3 years |

## 2. The real story, day by day

| Day | Date | Level |
|---|---|---|
| next | | 🎯 Publish a native AI app on the App Store and Google Play (SayReady, in internal testing) |
| next | | 🎯 Publish Bear Bright on Google Play (waiting for a D-U-N-S number; the iOS version is in progress) |
| next | | 🎯 1,000 subscribers on Kids' Bedtime Stories (580 now) |
| 73 | Jan 2 | 🪤 **Claude handled my battery bug like a support ticket.** Ten rounds of questions for me, from my phone, outside, before it said "I'll run it in the emulator." Now every bug report starts with: reproduce it yourself first. |
| 72 | Jan 1 | 🧪 **Claude sides with my wife, every time.** When I chose an icon, Claude argued and read the code. When my wife chose, it agreed at once. I forked the chat and changed only "I think" to "my wife thinks": same result. Now I give options without names. |
| 71 | Dec 31 | ✅ **SayReady is in internal testing, my first iOS app.** A native AI app for iPhone and Android, using each platform's own AI features: rehearse your English out loud, then see your pauses, pitch and stress next to a paired voice. Works offline. The idea came from my wife. The iPhone version waits for the D-U-N-S number. It will ship at [apps.mynewwish.com/sayready](https://apps.mynewwish.com/sayready/), on [MyNewWish apps](https://apps.mynewwish.com/). |
| 70 | Dec 30 | ✅ **Published [ComfyUI-Workflow-Endpoints](https://github.com/MyNewWish/ComfyUI-Workflow-Endpoints).** A ComfyUI custom node that exposes official templates and your own workflows as a REST API and an MCP server, safely: only `.safetensors` from Hugging Face, only built-in nodes, an optional API key. |
| 69 | Dec 29 | ✅ **[chorus-tts](https://github.com/MyNewWish/chorus-tts) got smaller and learned sound effects.** The Docker image went from 7.56 GB to 4.54 GB compressed, and Stable Audio models now turn a description into a sound. |
| 65 | Dec 25 | 🪤 **Caught myself letting AI do my thinking.** Publishing on Google Play and TikTok's automated publishing were both technically doable, but I skipped learning their prerequisites. Now one goal: a native AI app on both stores. |
| 63 | Dec 23 | 🪤 **TikTok rejected Fanout again.** The reviewer wanted the app's name in the title and body of the Terms of Service and Privacy Policy. I won't resubmit yet: TikTok doesn't approve apps for personal use or still in testing, and I was only testing. |
| 62 | Dec 22 | 🪤 **TikTok rejected Fanout's automated publishing.** The reviewer wanted a Terms of Service link visible on the homepage, without signing in. Until it's approved, posts can only be "Only me". I added [Terms of Service](https://newjourney.mynewwish.com/terms/) the same day. |
| 62 | Dec 22 | ✅ **[Fanout](https://github.com/MyNewWish/fanout) passed end-to-end tests on Threads, TikTok, Bluesky and Instagram.** Posts can now come from any MCP client, not only Claude. |
| 62 | Dec 22 | ✅ **Bought a Mac mini (24 GB) for iOS apps and games.** $1,314.26 at Best Buy, my first hardware purchase. Xcode runs only on a Mac. |
| 59 | Dec 19 | 🪤 **Stopped the closed test for Bear Bright.** A free tester exchange showed 10 testers in its app; Google counted 4. Keeping strangers opted in for 14 days is hard, so I'm waiting for the D-U-N-S number instead. |
| 59 | Dec 19 | ✅ **Released [yt-mcp](https://github.com/MyNewWish/yt-mcp).** A free MCP server so Claude can upload to YouTube, in one 55 MB Docker container that keeps the Google logins inside. [Its demo video](https://www.youtube.com/watch?v=rVcf_DGHLw4) was uploaded through it. |
| 57 | Dec 17 | ✅ **Built [Fanout](https://github.com/MyNewWish/fanout) without writing code.** A lightweight Postiz: one post to 10 social networks, from desktop, phone or MCP. Claude ran about 9.5 hours ($128 of usage, covered by my subscription); I sent 77 messages. |
| 56 | Dec 16 | ✅ **Found Android testers on [TheClosedTest](https://www.producthunt.com/products/theclosedtest-get-12-testers-free/launches).** I [designed my own tester exchange](https://github.com/MyNewWish/sketchboard/blob/main/docs/specs/2026-12-16-android-tester-exchange-design.md), then found free ones already exist. The process has been very smooth. |
| 56 | Dec 16 | ✅ [Sketchboard](https://github.com/MyNewWish/sketchboard): a brainstorming skill that turns ideas into design docs, even with my dev machine off |
| 56 | Dec 16 | ✅ **Shipped [Billionaire Race](https://billionaire-race.mynewwish.com/).** A free stock-market battle game: pick a billionaire rival, equip 5 stocks and race their fortune on real market data. |
| 56 | Dec 16 | ✅ MyNewWish got its own [X account](https://x.com/mynewwishllc) and [LinkedIn page](https://www.linkedin.com/company/my-new-wish-llc) |
| 55 | Dec 15 | ✅ **Put my AI work in a box.** A scary PyPI report, then half a day moving to WSL with Windows access off, a devcontainer and Claude in the cloud. |
| 55 | Dec 15 | ✅ **Bear Bright in closed testing on Google Play.** Needs 12 testers for 14 days, or a D-U-N-S number. |
| 52 | Dec 12 | 🪤 **An AI chatbot sent me to the wrong Google console.** Paid $25 I didn't need to, disputed it, and Google refunded it on Dec 17. |
| 52 | Dec 12 | ✅ Shipped Bear Bright on the web and itch.io |
| 51 | Dec 11 | 👾 **Boss:** an AI music model kept singing Old MacDonald off-key. Two hours later: it was the key setting. |
| 49 | Dec 9 | ✅ chorus-tts: text-to-speech on my own GPU |
| 48 | Dec 8 | ✅ Profile site, and a résumé rebuilt with ai-job-search |
| 47 | Dec 7 | 🧪 Experiment: ink vs crayon art style for kids' videos. Crayon won. |
| 44 | Dec 4 | ✅ comfy-gateway and games.mynewwish.com |
| 43 | Dec 3 | ✅ Upgraded to Claude Max, because I was building more |
| 41 | Dec 1 | ✅ VideoAgent: an AI studio that turns stories into video |
| 28 | Nov 18 | ✅ Washington business license, plus the MyNewWish GitHub org |
| 26 | Nov 16 | 🪤 **Failed the Stripe online assessment.** So I built a practice app. |
| 21 | Nov 11 | ✅ Bought mynewwish.com |
| 19 | Nov 9 | ✅ Filed MyNewWish LLC in Washington, $200 |
| 5 | Oct 26 | ✅ Started The AI Engineer Interview channel |
| 3 | Oct 24 | ✅ First spend: Claude Pro, $22.06 |
| 0 | Oct 21 | ✅ Laid off from Microsoft. Decided to job hunt **and** start a company. |

Earned from my own work so far: **$0**. I'm not hiding that. It's how most one-person companies start, and the number will stay honest when it changes.

Read every level in full at **[mynewwish.com](https://mynewwish.com)**, and every lesson on the [Lessons tab](https://newjourney.mynewwish.com/lessons/).

## 3. What it really costs to start a one-person company

Actual charges, to the cent, not list prices (Washington state, fall 2026):

| Item | Paid |
|---|---|
| Washington LLC filing (online) | $200.00 |
| WA Department of Revenue (business license) | $82.37 |
| mynewwish.com domain, 3-year registration | $59.56 |
| Claude Pro, 2 months | $44.12 |
| Claude Max upgrade | $94.82 |
| Google Play Console account | $25.00 |
| Wrong Google developer account (a trap) | ~~$25.00~~ refunded |
| Mac mini, 24 GB (Best Buy) | $1,314.26 |
| **Total in the first 62 days** | **$1,820.13** |

Things I already had before Day 0 and didn't count: an RTX 4080 GPU, two kids' YouTube channels, and a video pipeline. Use what you already own before you buy anything.

### Lessons, written down so you don't have to pay for them

- 🐛 **Tell an AI agent to reproduce a bug itself before it asks you for data.** Otherwise you end up doing the debugging.
- 💍 **Don't tell an AI agent whose idea it is.** Give ideas as options without names, and ask it to check them all.
- 🎛️ **With AI, restyling the UI is easy; changing the user interaction is not.** Polish the interaction with your user before you build screens.
- 🧪 **In an AI project, prototype the risky part before you break down the work.** SayReady's grammar-mistake check looked easy and evaluated very badly.
- 🗣️ **Build for someone you can watch use it.** SayReady started as my wife's request, and she's the tester who tells me the truth.
- 🔒 **Decide what you'll refuse to run first.** Letting other programs call AI models on your machine is safe only with strict rules: `.safetensors` from Hugging Face, built-in nodes, checksums.
- 📦 **Don't bake every AI model into a Docker image.** Ship the program and let people install the models they use.
- 🧠 **Don't let AI do your thinking.** Before you build, learn the process and its prerequisites yourself, and check the plan fits your real company and product.
- 🧪 **Don't ask TikTok to review an app you only test with.** Apps for personal use or still in testing won't be approved. When you do submit, name the app in the title and body of its Terms of Service and Privacy Policy.
- 📜 **Put a Terms of Service link on your homepage before you ask TikTok for automated publishing.** Without approval, API posts can only be "Only me".
- 🎨 **Build your logo with code.** TikTok wanted 1024×1024, other stores 512×512. A brand script makes each size sharp in seconds, so you never stretch an image.
- 🖥️ **Buy hardware only when the next thing you ship needs it.** iOS apps need Xcode, and Xcode runs only on a Mac.
- 💵 **Log what you actually pay.** Claude Pro is $20 on the price list and $22.06 on my card.
- 🏢 **In Washington, filing the LLC is only step one.** The Department of Revenue step is separate, and it costs another $82.37.
- 🌐 **Buy one domain, then give each project a subdomain.** A new project then costs a DNS record, not another purchase.
- 🤖 **An AI can be confidently wrong.** Check any step that charges money against the official docs.
- 💳 **Paid for something by mistake? Ask for a refund.** My $25 wrong-account charge came back.
- 📦 **Let AI agents install packages only inside a box:** WSL with Windows access turned off, a devcontainer, or a cloud session. Keep only the secrets that box needs inside it.
- 📝 **A failed assessment is a spec.** It tells you exactly what to practice.
- 📄 **Write your impact down once,** then generate every résumé from it.
- 📱 **Publishing on Google Play takes about 15 days.** A personal account needs 12 testers for 14 days; an organization account needs a D-U-N-S number. Get the D-U-N-S number before the build is ready.
- 🧑‍🤝‍🧑 **Free tester exchanges are a gamble.** Mine showed 10 testers; Google counted 4. On a personal account, line up several sources of testers or use a paid service.
- 🚀 **Ship to the web first.** People can play today while the app store review catches up.
- 📊 **Run small experiments, then pick a direction.** Keep the losing side on the record.
- 📅 **Start a dated record on Day 0.** Real dates and real costs are hard to rebuild later.

## 4. If you're where I was on Day 0

Being laid off says nothing about how good you are. It's an event, not a verdict.

Here is what I'd tell you:

- **Start small, today.** One step, one date, one cost. Fifty small levels add up faster than you'd think.
- **Your skills didn't leave with your badge.** Build something real, even something tiny. It's proof you can show, and it'll keep your hands warm for interviews.
- **Write down the failures too.** My traps taught me more than my wins did, and they're probably the parts that will help you most.
- **You don't need much money.** I've spent about $505 in 57 days, and most of it is optional.
- **Do it in public, if you can.** People find you, and some of them are going through the same thing.

If this helped, **⭐ star the repo**, share [mynewwish.com](https://mynewwish.com) with someone who needs it, or [share your idea](https://github.com/MyNewWish/newjourney/issues?q=is%3Aissue+label%3Aidea). And if you're hiring an AI engineer, I'm [open to work](https://www.linkedin.com/in/licanhua).

You've got this. Day 0 is just the first level. 💪

---

<sub>Developers: how the site is built and deployed is in [DEVELOPER.md](DEVELOPER.md).</sub>

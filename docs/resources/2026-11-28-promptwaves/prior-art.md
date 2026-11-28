# Prior art — showcases, past winners, shipped competitors

Fetch date: **2026-11-28**. Evidence grades used here: **E1** = primary source fetched live (event platform's own blog / vendor's own page); **E2** = credible secondary report; **E3** = unverified/weak. Everything below is E1 unless marked otherwise. **No Devpost or Devpost-sourced material was used.**

## Search bound (honest gap)

Exactly **10 WebSearch queries** were run (promptwaves/jsmyn.labs winner searches, Devfolio prompt/password 24-hour winner searches, "messy notes → plan" products, Vercel AI SDK / Next.js releases). All 10 returned `No search results found.` — the search integration was unavailable, **not** proof that nothing exists. Bounded crawl then switched to direct WebFetch of known primary URLs. No event-specific winner or "prompt/password"-style sprint result could be verified → **GAP** (see below).

## A. Devfolio ecosystem — past winners / showcases relevant to a short sprint

### 1. Warpspeed 2025 (24-hour AI/agent sprint) — E1
- **One-line:** Devfolio's 24-hour agentic-AI hackathon (Bengaluru, 2025-06-21/22); blog: "What followed was 24 hours of agentic AI ambition, prototypes that pushed practical boundaries".
- **Winners (verbatim from blog):** "🥇 Grand Prize ($2,500) - DreamOps — Let AI handle your on-call duties, so that engineers can hit snooze while it saves the day."; "🥈 First Runner-Up ($1,500) - PragyanAI — Your multilingual learning buddy, turning complex concepts into fun, interactive experiences."; "🥉 Second Runner-Up ($1,000) - PlushieOS — Your sentient emotional AI companion!".
- **Tech:** AI agents, multilingual/voice models, multi-agent orchestration; prize pot "over $12,000 in main prizes" plus partner bounties (Bhindi AI, Magicpin, Base, AWS, Google Cloud, Sarvam AI).
- **Link:** <https://devfolio.co/blog/warpspeed-2025-recap/> (project links quoted inside: <https://devfolio.co/projects/dreamops-9f20>, <https://devfolio.co/projects/pragyanai-097f>, <https://devfolio.co/projects/plushieos-e022> — not individually fetched).
- **Why it matters:** closest published precedent to promptwaves' 24-hour structure; winning work was one clear AI job-to-be-done, not a feature pile.

### 2. Push to Prod — Bengaluru, 2026-08-08 (five-hour sprint) — E1
- **One-line:** Devfolio + Anthropic + Elevation Capital + Mesa School of Business; brief "Build the Next Audacious."; "Out of 81 submissions, after almost an hour of shortlisting, we were able to get to the top 5 teams".
- **Winners (verbatim):** 🥇 Tokito — "An AI-native hardware design studio that turns natural-language board descriptions into fabrication-ready schematics using datasheet-verified symbols for real-world parts." 🥈 Claude City — "Turns your codebase and GitHub PRs into a live isometric city where AI agents visibly build and review your software in real time." 🥉 CrashTest — "A pre-deployment crash-test lab for AI agents that simulates adversarial attacks to uncover leaks and safety failures before they go live." Track winner: Quotra — "Helps Indian manufacturing MSMEs make an instant GO / NO-GO decision on government tenders before an engineer even opens the PDF."
- **Tech:** Claude/Anthropic tooling, Devfolio MCP, agents; prizes "$11,000 worth of credits" from Claude (exact string in blog: "$1**1**,**0**00 worth of credits" due to blog markup).
- **Link:** <https://devfolio.co/blog/pushed-to-prod/> (project links quoted inside, e.g. <https://devfolio.co/projects/tokito-2f44>, <https://devfolio.co/projects/claude-clan-0e9e>, <https://devfolio.co/projects/crash-test-17eb>, <https://devfolio.co/projects/quotra-176b> — not individually fetched).
- **Why it matters:** the blog states "AI has changed what a short hackathon can produce"; "The strongest teams followed a clear pattern: instead of trying to build 10% of everything, they identified what mattered most, picked one ambitious idea, and made it work well." Quotra and Tokito are direct precedents for "messy input → verified structured output/plan".

### 3. The Synthesis (Devfolio, April 2026) — E1
- **One-line:** "1500+ builders. 680+ projects. $100k+ in prizes. A live experiment in whether machines can evaluate what humans build." — 10-day async, agent-submitted, agent-assisted judging showcase.
- **Tech:** OpenClaw / Claude Code / Cursor / Codex agents reading `synthesis.md/skill.md`, Bonfires.ai judge agents, compositional judging; "685 projects submitted across 10 days"; "28 partners"; "$100,000+ in bounties".
- **Link:** <https://devfolio.co/blog/synthesis/> (showcase: <https://synthesis.devfolio.co/projects>; winner announcement linked from the post, not individually fetched).
- **Why it matters:** judges rewarded visible rubrics ("Agent judging works when the rubric is visible") — relevant if promptwaves' surprise rubric is revealed at start.

## B. Shipped competitors — "messy text → clear plan" adjacent

### 4. Notion AI / Notion Agent — E1
- **One-line:** "Meet your 24/7 AI team. Infinite minds, built for teamwork. Answer questions, prioritize tasks, and write reports—all while you sleep."; "Notion Agent ... Completes complex, multi-step tasks using context from Notion, your connected apps, and the web."
- **Tech:** Notion workspace, Custom Agents, Enterprise Search, AI Meeting Notes, model-agnostic; use-case links include "Go from brainstorm to roadmap →" and "Triage product feedback →".
- **Link:** <https://www.notion.com/product/ai>
- **Why it matters:** strongest incumbent for turning scattered notes into plans; a promptwaves entry must be narrower/faster to be novel.

### 5. Saner.AI — E1
- **One-line:** "Just talk. Saner manages your notes, emails, tasks automatically, and tells you what to do first." Flow: "1. Dump it. ... 2. Sort it. Turn words into dated tasks Suggest notes, tags, and folders. 3. Get it done ..."; tagline "Still work on your messiest day / Bring the inbox, the scattered notes and the half-finished to-do list."
- **Tech:** AI personal assistant, multi-model, notes/tasks/calendar/email sync, AES-256-GCM encryption; claims "200k+ professionals use Saner.AI" (vendor claim, not independently verified).
- **Link:** <https://www.saner.ai/>
- **Why it matters:** closest shipped product to "messy text → dated, clear plan"; judge-head-to-head novelty risk is high unless the build is deliberately scoped to the surprise challenge.

### 6. v0 (Vercel) — E1
- **One-line:** "Ship features, refine designs, update copy, and create live prototypes, all with a prompt. Deploy to production immediately, or open a pull request for review."
- **Tech:** prompt → Next.js/Tailwind/shadcn/ui full-stack app, Vercel deploy, multimodal agent; docs `lastUpdated: 2026-11-27`; PM example "Draft project plans and timelines".
- **Link:** <https://v0.app/>
- **Why it matters:** prompt-to-app baseline in the builder's own stack; a promptwaves demo should not be a thin wrapper around generic prompt→UI generation.

## C. Explicit gaps — nothing invented here

- **GAP:** no published promptwaves winners or showcases — the event has not happened yet (`hasProjects: false`, `judges: []`, `ends_at: 2026-12-10T14:30:00+00:00`).
- **GAP:** no verifiable "prompt/password"-style 24-hour sprint or its winner was found. Do not claim one.
- **GAP:** WebSearch returned zero results for all 10 queries; two guessed competitor URLs returned 404 (`https://todoist.com/ai`, `https://linear.app/features/ai`) and were **excluded** rather than graded. Todoist/Linear AI features therefore have no evidence entry in this pack.
- Project cards linked from Devfolio blog posts were not individually fetched; winner descriptions above are quoted from the blog posts, which are primary sources.

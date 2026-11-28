# Seeds — current-quarter narratives + fresh releases for ideation

Fetch date: **2026-11-28**. These are **divergence fuel, not ideas**. Grades: **E1** = primary source fetched live; **E2** = credible secondary; **E3** = weak/unverified. The kit's `web3-seed-pack.md` is deliberately **not** used: that pack says "For a non-Web3 event, don't use this pack", and promptwaves has no sponsors, chains, or on-chain rules (`sponsor_tiers: []`, `prizes[0].sponsors: []`). WebSearch returned no results on all 10 bounded queries, so every seed below comes from a directly fetched primary URL.

## A. The event's own ecosystem (Devfolio / jsmyn.labs)

| # | Seed / narrative (verbatim where marked) | Tech / hook | Link | Grade |
|---|---|---|---|---|
| A1 | **Surprise-challenge sprint**: "No pre-released problem statements. No days spent preparing for a challenge you already know. Just one announcement, 24 hours on the clock, and a whole lot of building." (GraphQL `desc`) | Single hidden prompt; speed-to-clarity is the whole game; nothing may be pre-built to a known brief | <https://promptwaves.devfolio.co/> + GraphQL POST <https://api.devfolio.co/v1/graphql> | E1 |
| A2 | **Open theme**: `"No Restrictions"` is the only published theme (`themes[0].theme.name`) — the challenge itself drops at 2026-12-09T12:30:00+00:00 | Wide solution space; favour a sharp interaction over a guessed domain | GraphQL / microsite `__NEXT_DATA__` | E1 |
| A3 | **Short sprints now produce working systems**: "Teams spent less time on scaffolding and repetitive implementation, and more time on architecture, product decisions and the part of the idea that was genuinely uncertain." | AI-assisted build; one hard part proved well | <https://devfolio.co/blog/pushed-to-prod/> (2026-08-12) | E1 |
| A4 | **Visible rubrics feel fair**: "Agent judging works when the rubric is visible. The moment builders can see what a judge is optimising for, the whole thing feels fair." | Make evaluation criteria legible on-screen even if the official rubric is unpublished (GAP) | <https://devfolio.co/blog/synthesis/> (2026-04-30) | E1 |
| A5 | **Agent-native submission flow**: "The Devfolio plugin for Codex brings all of" the platform into the terminal so builders "ship your code during a the hackathon as fast as your agent builds it" (blog index summary, 2026-05-19; full article not fetched) | Agent-assisted build/submission; check Devfolio MCP surface if an agent route is chosen | <https://devfolio.co/blog> (index entry) | E1 for the index summary; full-article detail GAP |
| A6 | **AI is foundational, not a feature**: "Now, intelligence is part of the foundation." (Build India 2026 blog index summary, 2026-04-03; full article not fetched) | Expect judges to assume AI use; differentiate on workflow, not on "uses LLM" | <https://devfolio.co/blog> (index entry) | E1 for the index summary; full-article detail GAP |
| A7 | **Field size / urgency**: live `participants_count: 235` on 2026-11-28 (kickoff snapshot: 233) and registration closes `2026-12-08T18:29:00+00:00` | Small field, low prize-per-participant (₹40,000 total) — differentiate on clarity/polish, not spend | GraphQL | E1 |

## B. Builder's domain — fresh releases (Q4 2026) relevant to a Next.js/AI prompt tool

| # | Seed / release (verbatim where marked) | Tech / hook | Link | Grade |
|---|---|---|---|---|
| B1 | **Next.js 16.4** (2026-10-06): "introduces lazy compilation, smaller Turbopack output, React 19.3 features, Cache Components improvements, and new developer tooling." | Fast local iteration during a 24h build; verify pinned version against the app's current `next: ^15.5.29` before upgrading | <https://nextjs.org/blog> → <https://nextjs.org/blog/next-16-4.md> (post itself not fetched) | E1 for index summary |
| B2 | **AI-agent bundle tooling** (2026-10-28): "Ship less JavaScript in Next.js with your AI agent ... Optimize your Next.js app's bundles with the next-bundle-optimizer agent skill, or explore them yourself with new Bundle Analyzer tools." | Performance-as-feature for a snappy single-screen demo | <https://nextjs.org/blog> → <https://nextjs.org/blog/ship-less-javascript-with-ai.md> (post itself not fetched) | E1 for index summary |
| B3 | **Security cadence**: "November 2026 Security Release" (2026-11-03) and "How we're using AI to make Next.js more secure" (2026-11-17) | If building on Next.js, pin a patched release; no secrets in client bundles | <https://nextjs.org/blog> | E1 |
| B4 | **Vercel AI SDK current surfaces**: "The AI SDK is the TypeScript toolkit designed to help developers build AI-powered applications and agents with React, Next.js, Vue, Svelte, Node.js, and more." Includes "AI SDK Core: A unified API for generating text, structured objects, tool calls, and building agents with LLMs", "AI SDK UI ... hooks", and "AI SDK Harnesses ... `HarnessAgent`" for Claude Code / Codex / Pi | Structured output is the natural primitive for "messy text → clear plan"; page has **no publication date** — GAP | <https://ai-sdk.dev/docs/introduction> | E1 |
| B5 | **v0 docs refreshed 2026-11-27**: "Ship features, refine designs, update copy, and create live prototypes, all with a prompt." PM examples include "Draft project plans and timelines" and "Create templates for new features and RFCs" | Direct competitor narrative in the prompt→plan space; need a distinctive interaction or output format | <https://v0.app/> (`lastUpdated: 2026-11-27`) | E1 |
| B6 | **Notion Agent / Custom Agents**: "Completes complex, multi-step tasks using context from Notion, your connected apps, and the web." with "Go from brainstorm to roadmap →" use case | Incumbent workflow; a 24h entrant must be instantly useful with zero setup | <https://www.notion.com/product/ai> | E1 |
| B7 | **ADHD-friendly task sorting**: "Just talk. Saner manages your notes, emails, tasks automatically, and tells you what to do first." / "Turn words into dated tasks" | Strong reference for ambiguity → ordered, dated actions; novelty requires a different modality or auditability | <https://www.saner.ai/> | E1 |

## Gaps / cautions

- **GAP:** WebSearch returned `No search results found.` for all 10 bounded queries, so "what's hot this quarter" is anchored to official blogs actually fetched, not to a general news sweep.
- **GAP:** no sponsor-specific fresh releases exist for this event (no sponsors/bounties published).
- **GAP:** problem statement is unreleased until 2026-12-09; no seed may claim alignment with it.
- The project currently pins `next: ^15.5.29` (read-only from `package.json`, 2026-11-28); Q4 Next.js 16.x seeds are directional, not an approved upgrade.

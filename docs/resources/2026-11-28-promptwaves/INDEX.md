# Resource pack index — promptwaves (Devfolio)

Fetch date for every web source below: **2026-11-28** unless a page's own date says otherwise (noted). This pack was written by the resource-extractor subagent; files were **not committed or pushed** here — the orchestrator gates and commits. No Devpost or Devpost sources were used. No secrets are stored; only env-var names appear where relevant.

## Table of contents

| File | Contents |
|---|---|
| `event.md` | Verbatim event name, tagline, description, exact UTC/IST timestamps, registration window, WhatsApp/CoC/contact links, organizer prize records (GraphQL + `__NEXT_DATA__`), FAQ strings. Judging criteria GAP. |
| `tracks.md` | Explicit "no tracks/bounties published" with the exact empty fields and the one theme (`No Restrictions`); re-check trigger at challenge reveal. |
| `prior-art.md` | Devfolio 24h/5h/agentic showcases and named winners; three shipped "messy text → plan" competitors; explicit search/404 gaps. |
| `seeds.md` | Q4-2026 narratives and fresh releases from Devfolio's blog, Next.js, Vercel AI SDK, v0, Notion, Saner.AI; graded, with gaps. |
| `../../tollgate/2026-11-28-tollgate.md` | Full campaign requirements matrix, routing, step verdicts, out-of-scope marks. |

## Provenance — every source used

Tools: **WebFetch via curl** = direct `curl -sS -L` fetch of a server-rendered page; **WebFetch** = HTTP fetch rendered to markdown via the WebFetch tool; **GraphQL POST** = `POST https://api.devfolio.co/v1/graphql` with `Content-Type: application/json`, `Origin: https://devfolio.co`, `Referer: https://devfolio.co/`; **WebSearch** = bounded search integration; **local read** = read-only file/tool probe. Primary = the event/vendor's own page or API; secondary = a third party describing it.

| # | Exact URL / identifier | Tool used | Primary / secondary | Confidence / gap note |
|---|---|---|---|---|
| 1 | `https://promptwaves.devfolio.co/` | WebFetch via curl (HTTP 200, 122679 bytes) + local parse of embedded `__NEXT_DATA__` | Primary | **High.** Server-rendered Next.js page; tagline, desc, dates, FAQ, prizes and empty tracks read directly. Contains no "judging"/"criteria" strings — GAP, not an omission in extraction. |
| 2 | `/tmp/opencode/promptwaves.html` (raw HTML capture supplied in kickoff) | local read (reused) | Primary copy | **High.** Byte-identical in size (122679) to the 2026-11-28 live fetch; used only to cross-check, never as the sole source. |
| 3 | `https://api.devfolio.co/v1/graphql` — query `hackathons(where:{slug:{_eq:"promptwaves"}})` selecting `uuid name slug tagline desc starts_at ends_at is_online timezone participants_count settings{reg_starts_at reg_ends_at coc_url contact_email external_apply_url} themes{theme{name}} prizes{uuid name amount currency quantity desc}` | GraphQL POST | Primary | **High.** HTTP 200 with data. Introspection was denied (`Authentication hook unauthorized this request`) and `getHackathonMicrosite` field does not exist (`field 'getHackathonMicrosite' not found in type: 'query_root'`); the `hackathons` route worked. Prize amount appears as `40000.0` here and `40000` in `__NEXT_DATA__` — same value, both quoted verbatim. |
| 4 | `https://api.devfolio.co/v1/graphql` — `participants_count` probe | GraphQL POST | Primary | **High for live value.** Returns `235`; kickoff said `233`. Discrepancy recorded in `event.md`; no number was silently harmonized. |
| 5 | `https://chat.whatsapp.com/BqXF7SpUlki1yiSC1glpP3` | link quoted from microsite `desc`; **not fetched** | Primary link, unverified destination | **Gap.** Social group is gated; no login attempted. Link is reproduced verbatim only. |
| 6 | `https://devfolio.co/code-of-conduct` | WebFetch | Primary | **High.** Live page fetched; no-plagiarism/reuse rule, IP and consequences sections quoted in `event.md`. |
| 7 | `https://devfolio.co/blog` | WebFetch | Primary (index) | **High for index lines/dates.** Full articles A5/A6 in `seeds.md` were not individually fetched — marked as summary-only GAP. |
| 8 | `https://devfolio.co/blog/warpspeed-2025-recap/` | WebFetch | Primary | **High.** Winner names, prizes and one-liners quoted verbatim. Individual `devfolio.co/projects/...` links inside the post were not fetched. |
| 9 | `https://devfolio.co/blog/pushed-to-prod/` | WebFetch | Primary | **High.** Five-hour sprint, top-5 and winners quoted verbatim. Project links inside not individually fetched. |
| 10 | `https://devfolio.co/blog/synthesis/` | WebFetch | Primary | **High.** 685 projects / 1500+ builders / $100k+ and judging quotes. Winner announcement link inside not fetched. |
| 11 | `https://www.notion.com/product/ai` | WebFetch | Primary (vendor) | **High.** Current AI/agent positioning and "Go from brainstorm to roadmap" use case quoted; pricing/credit numbers not used. |
| 12 | `https://www.saner.ai/` | WebFetch | Primary (vendor) | **High for page claims.** "200k+ professionals" is a vendor claim, labelled as such in `prior-art.md`. |
| 13 | `https://v0.app/` | WebFetch | Primary (vendor docs) | **High.** `lastUpdated: 2026-11-27`; prompt→app positioning and PM examples quoted. |
| 14 | `https://ai-sdk.dev/docs/introduction` | WebFetch | Primary (vendor docs) | **High for capabilities.** Page carries no publication date — GAP noted in `seeds.md`. |
| 15 | `https://nextjs.org/blog` | WebFetch | Primary (vendor index) | **High for release names/dates** (16.4 on 2026-10-06, security releases, 2026-10-28 AI bundle post). Individual release posts not fetched; summaries labelled accordingly. |
| 16 | `https://todoist.com/ai` | WebFetch → **404** | Primary URL, failed | **Gap.** Not used as evidence; excluded from `prior-art.md` rather than graded from memory. |
| 17 | `https://linear.app/features/ai` | WebFetch → **404** | Primary URL, failed | **Gap.** Same — no entry fabricated. |
| 18 | WebSearch, 10 bounded queries (promptwaves/jsmyn.labs winners; Devfolio prompt/password 24h winners; messy-notes→plan tools; AI SDK/Next.js releases) | WebSearch | n/a | **Gap: 0/10 returned results** (`No search results found.`). The tool integration was unavailable; this is not evidence that no prior art exists. Bounded at 10, then stopped; direct primary fetches used instead. |
| 19 | Local: git/gh/node/npm/python/ffmpeg/browser/Playwright/disk/env probes; `tools.automation.list`; `tools.opencode.models`; tool-catalog `search` | local read-only probes | Primary (machine state) | **High.** Recorded in `docs/tollgate/2026-11-28-tollgate.md`; no install/login/config change performed. Automation list was read-only; 3 existing automations untouched. |
| 20 | Local doctrine: `resource-extractor/SKILL.md`, `references/tollgate.md`, `references/conventions.md`, `references/model-routing.md`, `config/routing.json`, `opencode.json`, `package.json` | local read | Primary (kit config) | **High.** Used for protocol and probe targets; `references/web3-seed-pack.md` was read only to confirm it says "For a non-Web3 event, don't use this pack" — **excluded** because this event has no web3 sponsors or on-chain rules. |

## Explicit GAP register (do not fill by invention)

1. **Published judging criteria/weights — GAP.** No rubric in live HTML (zero "judging"/"criteria" hits) or GraphQL. The challenge and any evaluation detail are unreleased until 2026-12-09; "No pre-released problem statements" is the verbatim reason.
2. **Tracks/bounties/sponsors — GAP.** `tracks: []`, `sponsor_tiers: []`, `prizes[0].sponsors: []`, `prizes[0].track_uuid: null`; only theme is `"No Restrictions"`.
3. **Problem statement — GAP** until reveal at `2026-12-09T12:30:00+00:00` (18:00 IST). Any tool built now must adapt to the revealed brief.
4. **Registration count discrepancy — GAP/resolution:** kickoff `233`, live GraphQL `235` on 2026-11-28; live value used, both recorded.
5. **Time-window discrepancy — observation:** tagline "24 hours. one challenge!" vs stored timestamps spanning 26 hours; both quoted verbatim, not reconciled.
6. **In-kind rewards — GAP:** "free domain names" / "Additional goodies and in-kind rewards" have no vendor or redemption terms published.
7. **Prior art — GAP:** no event-specific winners (event not yet held), no verifiable prompt/password-style sprint winner; WebSearch 0/10 and two guessed URLs 404.
8. **Browser tooling — GAP for future sessions:** no Chrome/Chromium, no Playwright, no browser MCP in this session; extraction still succeeded via server-rendered HTML + GraphQL.

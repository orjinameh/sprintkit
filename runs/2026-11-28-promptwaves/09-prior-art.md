inputs_seen: /workspaces/Build-systems-/references/idea-discovery.md (P8), /workspaces/Build-systems-/idea-forge/SKILL.md (white-space + head-to-head), /workspaces/Build-systems-/references/research-roles/adversary.md, /workspaces/Build-systems-/references/design-motion.md, runs/2026-11-28-promptwaves/00-inputs.md, 01-event-intel.md, 07-scores.md, 08-adversary/I-001.md, 08-adversary/I-038.md, 10-winner-research.md, docs/resources/2026-11-28-promptwaves/prior-art.md

# P8 Prior art — per finalist (promptwaves, 2026-11-28)

## Method, grading, exclusions and failures

- **Grade scheme used here (doctrine scheme):** **E3** = primary page fetched this run, URL + retrieved date **2026-11-28**; **E2** = search-result snippet or other secondary/reported source with URL; **E1** = judgement, recall or unverified inference, never presented as fact. The resource pack `docs/resources/2026-11-28-promptwaves/prior-art.md` uses an **inverted** scheme (its "E1" = primary fetched). I do not adopt it: where the pack's findings matter I re-fetched the primary page and grade it E3 here. E1 claims below are capped and explicitly labelled as judgement.
- **Verification method:** GitHub claims were checked against the repositories' actual default-branch README text (via the GitHub API and `raw.githubusercontent.com`), and docs/marketing claims against fetched page text — not just search snippets. Where a first fetch was truncated or where a claim did not appear in the page text, the claim was corrected or removed rather than preserved.
- **Search bound honoured:** **7 distinct queries for I-001** and **9 distinct queries for I-038**, all logged verbatim below, then stopped. These are additional to, and deliberately different from, the 6+6 queries already logged in `08-adversary/I-001.md` and `08-adversary/I-038.md`.
- `websearch` worked on every call this pass; no search query returned "No search results found". Two **direct fetches failed** and are logged where they occur: `https://www.npmjs.com/package/rulit` (HTTP 403) and `https://slsa.dev/spec/v1.2/build-provenance` (timeout). Claims from those two pages are kept at **E2** from search snippets and labelled as such. Nothing was invented to fill the gaps.
- **Devpost exclusion (explicit):** query A4 returned one Devpost-hosted result, `https://devpost.com/software/om-e4hv82` ("Mind Laundry", a laundry metaphor for tidying thoughts). Per the campaign's hard "never Devpost" rule it was **excluded, not fetched, not graded and not used as evidence for any claim or classification** — including the metaphor-overlap discussion, which relies only on non-Devpost sources. No other Devpost result appeared.
- **Published-criteria gap carried forward:** the microsite and GraphQL exposed no judging rubric (`01-event-intel.md`, E3, 2026-11-28; `tracks: []`, `judges: []`). Head-to-head notes below therefore compare against the kit v2 priorities and the four verifiable event facts (24-hour secret challenge · "No Restrictions" · ₹40,000 open prize · online demo-first) — **not** against an invented rubric.
- Scope: prior-art research only. No commits, pushes, submissions, demo or gate work; no secrets.

---

## A. I-001 — "Laundry Wringer" (mandatory rescope: deterministic clean restatement + visible provenance)

Verbatim candidate from `05-candidates.md` / `08-adversary/I-001.md`, ranked 10th in `07-scores.md`, with the adversary's **mandatory** change applied: *At 1 a.m. you paste a messy support thread and still cannot see what to do → [RESCOPED] the wringer cranks the text between two rollers, filler/quoted junk falls as droplets, and the line lands pressed flat with a visible per-rule provenance trail → trigger: paste then drag the crank; rollers rotate on spring easing, junk droplets fall into a tray, the pressed line slides onto a card and stops with a thunk (CSS transforms + keyframed droplet particles, 1.2 s).*

**The change is binding:** "what to do" is **out of scope**. Owner/action/deadline extraction is already shipped (Saner.AI, Notion AI — E3 below) and is not re-claimed here.

### A1. Query log — 7 distinct queries, verbatim

| # | Query (verbatim) | Result summary / grade |
|---|---|---|
| A1 | `deterministic text normalization rule based cleanup javascript library` | textclean, superbstring, PromptShield sanitization rules, Mailwoman normalize (E2) |
| A2 | `show which cleanup rule changed text provenance diff UI editor` | CleanDiff, word-level diff viewers, Monaco diff issue, rule-builder UIs (E2) |
| A3 | `remove quoted email replies signatures thread text library javascript` | mailshine, email-body-parser, lever/planer, clearfeed/email-reply-parser, mailtools, unquotemail (E2) |
| A4 | `laundry wringer metaphor text cleaning animation UI` | stock wringing-cloth animations, Lottie laundry packs, CSS laundry animation; **one Devpost result — excluded, see above** (E2 for the non-Devpost results) |
| A5 | `diff-match-patch inline word level change highlighting original cleaned text javascript` | google/diff-match-patch, word-diff packages, Diffchecker, word-level diff tools (E2) |
| A6 | `explainable text transformation show which rule fired per change UI` | RuleEngine.ai inference traces, Dash0 transform output panel, explanation-UI paper (E2) |
| A7 | `mailgun talon quoted reply signature extraction open source library` | mailgun/talon, talon-web, nylas/talon, talon PyPI, Mailgun blog, tictail/claw (E2) |

### A2. Competitors / shipped prior art

| Name | One-line | URL | Retrieved | Grade |
|---|---|---|---|---|
| **Mailgun talon** | "Mailgun library to extract message quotations and signatures"; plain-text quotation headers recognised in several languages; its README example turns a reply-plus-quote-plus-signature fixture into `Reply\n\n--\nBob Smith` (quote removed, signature retained) | `https://github.com/mailgun/talon` (default branch `master`, `README.rst`) | 2026-11-28 | **E3** |
| **lever/planer** | "Remove reply quotations from emails" — a JavaScript port of talon, accepts an injected browser `Document` for HTML parsing; `package.json` declares MIT | `https://github.com/lever/planer` | 2026-11-28 | **E3** |
| **Clearfeed / Crisp `email-reply-parser`** | Node library that parses plain-text replies and extracts content, with signature and locale support; README claims use at Crisp with "around 1 million inbound emails" (vendor claim) and support for "around **10 locales**" | `https://github.com/clearfeed/email-reply-parser` | 2026-11-28 | **E3** |
| **SuperbString** | Zero-dependency TS/JS string utilities for "cleanup … and AI/RAG text preparation"; docs say "Normalize messy user-generated text" and ship `normalizeWhitespace`, `normalizeLineEndings`, `removeDuplicateLines`, `stripHtml`, `removeMarkdown` | `https://github.com/sharjeelfaiq/superbstring` | 2026-11-28 | **E3** |
| **Google Diff Match Patch** | "Compare two blocks of plain text and efficiently return a list of differences", plus match and patch operations; wiki documents line/word diffs; originally built in 2006 for Google Docs, with a JavaScript port | `https://github.com/google/diff-match-patch` | 2026-11-28 | **E3** |
| **RuleEngine.ai — Explainable Rule Runs** | Ships an inference-trace viewer: "every rule that fired, in the order it fired, why each condition passed or failed, and every change it made to the context", with a change table showing values moving `old → new` | `https://ruleengine.ai/blog/explainable-rule-runs-inference-traces` | 2026-11-28 | **E3** |
| **Trafilatura** | Python/CLI boilerplate-removing extractor; its own docs say "Trafilatura is an Italian word for wire drawing symbolizing the refinement and conversion process" — the squeezing/refining metaphor is already a text-cleaning product name | `https://trafilatura.readthedocs.io/` | 2026-11-28 (fetched in the P7 adversary pass, not re-fetched here) | **E3** (P7) |
| **Saner.AI** | "Just talk. Saner manages your notes, emails, tasks automatically, and tells you what to do first"; "Still work on your messiest day" — the exact 1-a.m. pile the old promise claimed | `https://www.saner.ai/` | 2026-11-28 | **E3** |
| **Notion AI / Agent** | "Answer questions, prioritize tasks, and write reports—all while you sleep"; listed use cases include "Triage product feedback" and "Resolve support tickets in Slack" | `https://www.notion.com/product/ai` | 2026-11-28 | **E3** |
| **Descript / Loom / Text-Tools.io** | One-click filler-word removal in video/transcript tools; free online "delete specific words or phrases" tool | URLs logged in `08-adversary/I-001.md` §1 | 2026-11-28 (P7 pass) | **E2** (P7) |
| **Stock liquid/droplet CSS effects** | Catalogue of liquid/droplet effects with rising bubbles and scattering droplets | `https://freefrontend.com/css-liquid-effects/` (P7) | 2026-11-28 (P7 pass) | **E2** (P7) |

### A3. Three-novelty classification (rescoped candidate)

| Kind | Verdict | Reasoned justification |
|---|---|---|
| **Conceptual** | **Incremental** | "Take messy text, remove junk, show the clean version" is an old, well-populated idea (talon E3, SuperbString E3, Trafilatura E3, Descript/Loom E2). Even the physical metaphor is pre-occupied: Trafilatura is literally named for wire-drawing refinement (E3). The one genuinely less-common framing is *provenance as a first-class user-facing output of a deterministic cleanup* — but RuleEngine.ai already ships rule-by-rule inference traces (E3) and LocalMode ships result-level provenance badges (E3, §B2). That makes the framing incremental, not white-space. **E1 judgement** on "less common" is bounded to what the 7 queries returned. |
| **Product** | **Duplicate** | The rescoped product job — deterministic clean restatement of a pasted support thread — is shipped by talon (E3), planer (E3), Clearfeed/Crisp's parser with ~10 locales (E3) and SuperbString (E3). The provenance half is shipped by RuleEngine.ai (E3) and Diff Match Patch (E3) as developer-facing diffs. No retrieved project bundles them in a wringer UI, but novelty of *packaging* does not make the product unoccupied: it is a marginally better-costumed version of an existing job. **Not white-space.** |
| **Execution** | **Incremental** | The *gesture* is real and specific — paste, then drag a crank; rollers on spring easing; droplets into a tray; line thuds onto a card in 1.2 s — and none of the retrieved competitors shows that choreography (**E1**, bounded to the searches run). But each component is catalogue material: keyframed droplet CSS (E2, P7), word-level change highlighting (E3, Diff Match Patch), spring easing (E1 craft judgement, standard). A competitor could re-skin the same deterministic transform with the same prop quickly (E1). **Incremental**; it would only approach white-space if each droplet were *causally mapped to a named rule that actually fired* and the slip named that rule ID — which is an implementation requirement, not a claim made by the candidate line. |

### A4. Strongest prior-art project for the judge's head-to-head

**Mailgun talon** — `https://github.com/mailgun/talon`, E3, retrieved 2026-11-28. One-line: a mature open-source library that deterministically extracts the reply from a messy quoted thread, in multiple languages. Its JS port `lever/planer` (E3, MIT, browser `Document` injectable) makes it directly comparable in the builder's own stack.

Why it is the strongest, not Saner.AI/Notion: the adversary's mandatory change removed the "what to do" promise, so the benchmark must be the *rescoped* job. talon does that job as a shipped product, offline, with no model and no API cost. A judge comparing demos will ask "why not just use the library?" The only honest answer is the visible, explainable transformation — not the cleaning result.

Head-to-head framing for P9 (evidence-bound, no "we win" claim): we could claim a **demo/explanation** edge only if the pressed card shows which rule removed which span, verifiable against the fixture; we **lose** to talon on breadth, language coverage and maturity (E3). Against Saner.AI/Notion AI (E3) we no longer compete at all on the original "what to do" promise by design.

### A5. Does the mandatory change close the adversary's kill argument?

**Partly — it closes the headline mismatch, not the commodity flaw.**

- **Closes:** the adversary's sharpest point was pain/solution mismatch — the line promised "what to do" but delivered filler removal, so the demo would have to fake the insight under `$0`/offline (E2 + E3, P7). Removing that promise and scoping to a deterministic restatement makes the output match the mechanism. The "you have to fake the value" branch of the kill is dead.
- **Does not close:** commodity/feature-not-product. Deterministic thread cleanup is shipped by talon, planer, Clearfeed/Crisp and SuperbString (all E3 this pass). "Visible provenance" is also not a gap: RuleEngine.ai's trace viewer (E3) is strictly richer than our slip, and Diff Match Patch (E3) has shown word-level before/after for years. Under the E2 winner pattern from `10-winner-research.md` — one thing done well, first-try demo — the wringer may be memorable but is not a capability competitors cannot show (E1 assessment).
- **Net:** the candidate is no longer *dishonest*; it is still **incremental on all three kinds**. The change converts a KILL-grade contradiction into a survivable but differentiation-thin entry. It does not, on this evidence, justify a novelty score above 3/5 on any axis.

---

## B. I-038 — "Wax seal / offline provenance" (mandatory change: real request counter + real emitted rule ID)

Verbatim candidate from `05-candidates.md` / `08-adversary/I-038.md`, ranked 12th in `07-scores.md`, with the adversary's **mandatory** change applied: *You do not trust a tool that claims it works offline → [RESCOPED] a wax seal drops onto the result and, when cracked, names the exact local rule that produced it — the "0 requests" figure and the rule ID MUST come from a real request counter and a real emitted rule ID, not hard-coded strings → trigger: transform finishes; wax seal drops with a squash, an SVG crack path draws, a provenance slip unfurls with the observed count and rule ID (SVG morph + spring, 1.0 s).*

### B1. Query log — 9 distinct queries, verbatim

| # | Query (verbatim) | Result summary / grade |
|---|---|---|
| B1 | `count network requests made by page PerformanceResourceTiming API` | MDN Resource timing / PerformanceResourceTiming, requestStart (E2) |
| B2 | `service worker postMessage expose intercepted request count to page` | MDN ServiceWorker.postMessage, Chrome sample, MSW mock service worker (E2) |
| B3 | `javascript rule engine emit fired rule id audit trail deterministic` | nools (`fire(name, rule)`), rulit (`RunResult.fired`), DecisionRules FAQ, explainable-rule posts (E2) |
| B4 | `offline badge UI prove zero network requests web app indicator` | LocalMode Network Badge, connectivity-js, Google Design offline UX, web.dev offline UX (E2) |
| B5 | `wax seal crack SVG path draw animation technique` | Vecteezy 45 wax-seal SVGs, Magnific cracked seals, SVGMo animated wax seal, Etsy bundle (E2) |
| B6 | `Playwright test assert no network requests offline mode application` | Playwright network events, `offline: true`, browser_network_state_set (E2) |
| B7 | `signed provenance attestation verified badge UI display build artifact` | GitHub artifact attestations, SLSA v1.2 build provenance, Heeler, Warpbuild (E2) |
| B8 | `local-first software network optional hard to know code data downloaded trust` | Ink & Switch, signaldb, Offline Protocol seven ideals, Kleppmann paper (E2) |
| B9 | `service worker fetch event counting intercepted requests telemetry client` | MDN ServiceWorker fetch event, web.dev serving, W3C explainer, Firefox SW metrics (E2) |

### B2. Competitors / shipped prior art

| Name | One-line | URL | Retrieved | Grade |
|---|---|---|---|---|
| **LocalMode UI — Network Badge + OfflineReady** | "A reactive online/offline indicator plus an OfflineReady badge that signals the app can run with no network"; sourced from `useNetworkStatus`, with OfflineReady signalling that the app's required model is cached on-device. Installable React component. **Scope caveat:** it reports local-*model* readiness, not an arbitrary transform's rule provenance | `https://localmode.ai/docs/local-first/network-badge` | 2026-11-28 | **E3** |
| **LocalMode UI — Cache Badge** | "Annotates a result as served from the semantic cache, optionally with the hit latency (e.g. 'cached · 12ms')" — a result badge backed by observed state | `https://localmode.ai/docs/local-first/cache-badge` | 2026-11-28 | **E3** |
| **RuleEngine.ai — Explainable Rule Runs** | Shipped inference trace: "every rule that fired, in the order it fired, why each condition passed or failed, and every change it made to the context", with `old → new` deltas — the exact "which rule produced this" information, in a viewer | `https://ruleengine.ai/blog/explainable-rule-runs-inference-traces` | 2026-11-28 | **E3** |
| **DecisionRules** | FAQ answers: "Does DecisionRules work completely offline? Yes, we also provide offline licenses." and "Are there any tools to trace how the price was calculated? Yes … Audit Logs … all rule calls … stored, along with the input and output values." | `https://www.decisionrules.io/en/faq/` | 2026-11-28 | **E3** |
| **nools** | JavaScript rules engine (GitHub API description: "Rete based rules engine written in javascript") whose session emits `fire (name, rule)` "when an activation is fired"; its README shows `var fired = []` collecting `ruleName` from the `fire` event | `https://github.com/noolsjs/nools` (default branch `master`, `readme.md`) | 2026-11-28 | **E3** |
| **rulit** | Search snippet: "rule(id) adds a new rule with a stable identifier (used in traces and `fired`)" and `RunResult.fired` is "List of rule ids that fired"; **direct fetch failed (403)** so snippet only | `https://npmjs.com/package/rulit` | 2026-11-28 (snippet; fetch failed) | **E2** |
| **SLSA / in-toto build provenance** | Mature signed-attestation ecosystem: an attestation names the build definition, source and artifact digest; **direct fetch timed out this pass**, claims from search snippets and P7 | `https://slsa.dev/spec/v1.2/build-provenance` (fetch failed); `https://slsa.dev/attestation-model` (P7) | 2026-11-28 | **E2** |
| **web.dev — Offline UX design guidelines** | Doctrine: "Tell the user both the application's state and the actions they can still take when they have a network failure"; and "Use multiple UI design components (such as informative language, icons, notifications, color, and imagery) together … instead of relying on a single design choice, such as an icon on its own" | `https://web.dev/articles/offline-ux-design-guidelines` | 2026-11-28 | **E3** |
| **Ink & Switch — Local-First Software** | Named the trust problem before this idea ("the network is optional"; hard to know whether all code/data is present for offline use) | `https://www.inkandswitch.com/essay/local-first/` | 2026-11-28 (P7 primary fetch; this pass E2 snippets only) | **E3** (P7) / **E2** (this pass) |
| **Stock wax-seal art** | 45 free wax-seal SVGs, cracked-wax-seal vector packs, free animated wax-seal JSON/SVG — the prop is off the shelf | `https://www.vecteezy.com/free-svg/wax-seal`, `https://www.magnific.com/vectors/cracked-wax-seals/5`, `https://www.svgmo.com/library/st5-wax-seal` | 2026-11-28 | **E2** |

**Capability primitives (not competitors, but they define what a "real counter" must be):**

| Primitive | What it establishes | URL | Grade |
|---|---|---|---|
| Resource Timing | "Every resource on a document will be represented by a `PerformanceResourceTiming` entry" — including implicit page-load resources and explicit `fetch()`; default buffer holds 250 entries unless enlarged — so a counter must define its window and scope | `https://developer.mozilla.org/en-US/docs/Web/API/Performance_API/Resource_timing` | **E3**, 2026-11-28 |
| Service-worker `fetch` event | "Fired in the service worker's global scope when the main app thread makes a network request. This includes not only explicit `fetch()` calls … but also implicit network requests to load pages and subresources"; `respondWith()` lets the worker supply the response | `https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerGlobalScope/fetch_event` | **E3**, 2026-11-28 |
| Playwright observation | `page.on('request')` is the documented request-event hook; test option `offline: true` emulates offline; the network guide notes service workers can make network events appear missing and recommends `serviceWorkers: 'block'` | `https://playwright.dev/docs/api/class-page`, `https://playwright.dev/docs/test-use-options`, `https://playwright.dev/docs/network` | **E3**, 2026-11-28 |

### B3. Three-novelty classification (rescoped candidate)

| Kind | Verdict | Reasoned justification |
|---|---|---|
| **Conceptual** | **Incremental** | "Do not trust the offline claim; show proof" is an established concept (Ink & Switch E3/E2, local-first essays E2, SLSA/in-toto E2, DecisionRules offline licences E3). The wax-seal framing is a memorable costume (**E1** judgement), not a new question. Incremental. |
| **Product** | **Incremental** | Shipped components already do the two halves: LocalMode's Network Badge + OfflineReady report real offline/model-cache state and its Cache Badge annotates a result with real cache provenance (E3); RuleEngine.ai's trace viewer names the rules that fired with `old → new` deltas (E3); DecisionRules ships offline licences plus audit logs with inputs and outputs (E3); SLSA signs provenance (E2). No retrieved project combines them in a crack-to-reveal seal, so it is not a straight duplicate — but it assembles shipped parts. Incremental. |
| **Execution** | **White-space — conditional on the mandatory change** | Within the retrieved set, nothing shows a physical crack whose slip reports an **observed** request count and an **emitted** rule ID; the retrieved comparators are passive badges (E3), developer trace tables (E3), enterprise audit logs (E3) or signed CI attestations (E2). If the slip is genuinely wired to a scoped counter and a fired rule, the 1.0 s squash → drawn crack → unfurled slip becomes a *causal explanation* rather than decoration — an unoccupied execution angle (**E1** judgement bounded to these queries). **If either value is hard-coded, page-wide rather than transform-scoped, or decorative, this drops immediately to incremental** and the adversary's kill stands. This is not a global novelty claim; it is a claim about the searched field. |

### B4. Strongest prior-art project for the judge's head-to-head

**LocalMode UI — Network Badge / OfflineReady (with Cache Badge)** — `https://localmode.ai/docs/local-first/network-badge` and `https://localmode.ai/docs/local-first/cache-badge`, E3, retrieved 2026-11-28. One-line: an installable React badge that reports real online/offline state, flags when a required model is cached for no-network use, and has a sibling badge that annotates a result with cache provenance and hit latency.

Why it is the strongest: it is the closest *shipped UI* competitor to "a badge that honestly tells you the tool really ran locally", in React, and it is data-backed rather than decorative (E3). The honest limit is that its offline claim is about **model readiness**, not about a specific transform's rule ID or request count — which is the gap the wax seal targets. RuleEngine.ai (E3) and DecisionRules (E3) are the stronger benchmarks for the rule-ID/audit half, and SLSA/in-toto (E2) for rigor, but none of them competes for the judge's visible moment.

Head-to-head framing for P9 (no victory claim without evidence): a defensible edge would be **one visible transformation that explains a specific result** — the seal reveals *why this output* was produced and *how many requests this transform made* — versus LocalMode's passive status badge. We **lose** on library breadth, on shipped offline/audit functionality (DecisionRules, E3) and on verification rigor (SLSA signs its statements; Playwright can independently observe requests, E3/E2). The edge exists only after the mandatory wiring lands.

### B5. Does the mandatory change close the adversary's kill argument?

**It closes the specific strongest kill argument — the unfalsifiable claim — but not the feature-not-product or relatability objections.**

- **Closes:** P7's E3-backed kill was that "0 requests" is a string the app prints about itself, indistinguishable from a hard-coded one, while real proof lives in service-worker interception and DevTools (E3 then and now). Tying the figure to an observed counter and the rule name to an actually emitted rule ID converts theatre into a report of state — exactly the condition P7 §6 itself identified as "the only surviving design edge" (E1). On *that* argument: **closed, conditionally on implementation**, not merely on wording.
- **Does not close:** (1) **feature-not-product** — a provenance slip attached to somebody else's transform is still an ornament on a result; LocalMode ships the same idea as a component (E3), P7 rated this E2+E1. (2) **Relatability** — P7 rated the pain real for engineers (E3) but negative for a tired judge (E1); a wiring fix is technical and does not change the framing. (3) **Rigor gap** — signed attestations (E2) remain strictly stronger evidence than an unsigned in-app slip (E1); DecisionRules' audit logs (E3) already persist inputs and outputs server-side.
- **Implementation caveats that could re-open the kill even after the change:** the counter must be **scoped to the transform** (MDN: resource entries include page-load assets and the default buffer is 250, E3); a service-worker counter counts page/subresource requests too and may not exist in a static-export build (E3); and a rule ID must come from a real fired-rule event (**nools** `fire (name, rule)`, E3; **rulit** `fired`, E2). Browser-side counters are also observable from outside the app with `page.on('request')` / `offline: true` (E3), so a fake figure is checkable. If the demo says "0 requests" while counting only its own wrapper, the claim is still unfalsifiable to a viewer (**E1** judgement). Name the counted scope on the slip.

---

## C. What a judge would remember after a week

- **I-001:** "the crank that squeezed the words out into a tray." The prop is more retellable than the cleanup (E1 assessment). Risk: they remember the wringer and not that the output is a deterministic restatement with provenance. The pressed card must carry plain-language rule names, not just droplets, or the metaphor swallows the point.
- **I-038:** "the seal cracked and showed which rule ran and that nothing went over the network" — **only if** the crack reveals a real rule ID and a scoped, observed count. Otherwise it is "the wax-seal one", which stock assets make forgettable (E2 stock packs; E1 memory judgement). The slip's wording ("rule `QUOTE-STRIP-2` · 0 requests during this transform") is the thing worth remembering, not the squash.

## D. Honest limitations

- No "we win" claim is made in this file. Every head-to-head edge above is conditional on implementation and bounded to the sources actually retrieved; the strongest prior art for each finalist is named, and losses are stated.
- The Devpost result from query A4 is excluded and unused. No competitor, URL, prize, winner or quote was invented. The two failed direct fetches are logged and their claims capped at E2. E2/P7 rows are carried from the adversary files and were not re-fetched in this pass.
- Published judging criteria remain a GAP (E3, `01-event-intel.md`). All classifications are against the kit's three novelty kinds and v2 priorities; the reveal-day rubric may change the head-to-head, and P9 must re-check it.
- Both finalists survive as **SURVIVES-WITH-CHANGES** from P7. This pass finds that I-001's change fixes honesty but not differentiation; I-038's change fixes falsifiability and creates a conditional execution white space. Confidence in either as a winner is **moderate at best**, and neither should be awarded a novelty score above 3/5 on conceptual or product novelty on this evidence.

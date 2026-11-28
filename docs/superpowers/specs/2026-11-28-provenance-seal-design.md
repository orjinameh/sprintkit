# Spec — Provenance Seal (promptwaves 2026)

**Source brief:** `runs/2026-11-28-promptwaves/12-brief.md` (idea-forge, committed `d42f5bf`).
**Source pack:** `docs/resources/2026-11-28-promptwaves/` (resource-extractor, committed `a68d2b5`).
**Hard deadline:** 2026-12-10 14:30 UTC. **Challenge reveal:** 2026-12-09 12:30 UTC.
**Platform:** Next.js 15 App Router, TypeScript strict, React 19, Vitest 3, plain CSS, static export to `out/`.
**Repo:** `orjinameh/sprintkit` — canonical, push with `env -u GITHUB_TOKEN git push origin main`.

## Design decisions (question → answer → source)
1. Which idea? → I-038 "The Provenance Seal" → `11-judge.md` `WINNER: I-038`.
2. Is it buildable at $0? → Yes: local deterministic rules + browser performance API + SVG/CSS; no paid resource → `12-brief.md` Feasibility notes.
3. Published judging criteria? → None; GAP, four verified event facts used instead → `01-event-intel.md`, `event.md`.
4. Sponsor SDK? → None published (`sponsor_tiers: []`) → GraphQL pack.
5. Submission draft / demo video / gate concierge? → **EXCLUDED by explicit user constraint**; architect skill's default hackathon artifact is overridden → campaign constraints in `00-inputs.md`.
6. Design ambition? → Mandatory P0; the current generic Clarity UI was rejected by the user → `design-motion.md` + user feedback.
7. Existing app? → Reuse repo, CI, tests and basePath config; replace the primary analyzer with the Proof Lab; keep the work-item tracker as secondary → existing repo state.

## What is built
A single-page local-first playground. Paste a messy support thread (or load the seeded fixture), run deterministic local rules that emit exact rule IDs, observe how many network requests occurred during the transform, then crack a wax seal to reveal a provenance slip naming the fired rule and the observed count. A "simulate remote call" control makes the zero falsifiable: when a request is observed, the seal refuses to certify.

## Non-negotiables (MUST)
1. **Relatable problem** — “At 1 a.m. you paste a private support thread and cannot tell whether the tool sent it anywhere or which rule rewrote your words.” One sentence, no jargon. **E2**.
2. **Signature motion — "The Provenance Seal"** — trigger: transform completes → sequence: wax seal drops with a squash → SVG crack path draws → halves peel apart → slip unfurls with `rule ID · N requests during this transform` → easing: `cubic-bezier(0.2, 1.4, 0.3, 1)` drop, stroke-dashoffset crack → end state: slip fully legible, pinned, “verified locally” stamp → technique: CSS transform/opacity keyframes + SVG path drawing → duration 1.0 s → lands in first 6 s of the money shot.
3. **Interaction depth** — `empty`, `transforming`, `sealed`, `cracked`, `error`; all reachable, all visibly distinct; state exposed as `data-state` on the seal root.
4. **Feedback** — rule chips tick as they fire; live numeric request counter; seal squash; slip “pinned” completion state; error names the observed request.
5. **Accessibility** — `prefers-reduced-motion: reduce` → 120 ms crossfade with all text; keyboard path to every control; visible focus rings; no colour-only meaning.
6. **Performance** — transform/opacity + short SVG stroke only; local fixtures; offline; no paid API or live service.
7. **Observability (conditional judge win)** — request count is measured during the transform window and rule IDs are emitted by the rules that actually ran. Hard-coded values are a build failure, not a shortcut.

## Functional requirements
- FR-1: `runRules(input)` applies quote-strip, signature-strip and whitespace-collapse rules in fixed order and returns `{ output, fired }` with stable `RuleId` values.
- FR-2: `observeRequestsDuring(work)` measures resource entries before/after `work()`, returns `{ result, count }`; works in Node tests (no `performance` entries) and browser.
- FR-3: `sealState(...)` is a pure state reducer returning one of the five states; asserted by tests.
- FR-4: Seed fixture is the order-#4821 support thread; "Try sample" loads it.
- FR-5: "Simulate remote call" performs a real local fetch to a data/blob URL counted by the observer, flipping state to `error` and naming the count.
- FR-6: Same fixture → byte-identical output; a test asserts this.
- FR-7: Work-item tracker remains available as a secondary surface with localStorage CRUD/search.

## Acceptance criteria
- AC-1: `npx vitest run lib/provenance.test.ts` → 8+ tests green, including byte-identical rerun, rule IDs, state reducer and observed-count behavior.
- AC-2: `npm test && npm run build` → all tests green, static export in `out/`, root (`''`) and `/sprintkit` basePath both verified.
- AC-D1…AC-D5: per `design-motion.md`, carried verbatim into the plan's motion task.
- AC-6: no submission draft, demo-video or gate artifact is created.

## Out of scope
Devpost (permanent ban), submissions, demo videos, gate concierge, paid APIs, live model calls, backend services, multi-page apps, on-chain, wallets, KYC.

## Risks
- The judge's execution edge is conditional: if the request counter is not truly observed, the idea collapses. Mitigation: dedicated observer tests and the falsifying "simulate remote call" control.
- Published criteria are unknown until reveal; the transform/proof module is isolated so the shell can be re-pointed on 2026-12-09.
- No browser/Playwright in this environment: motion is verified by CSS contract assertions and `data-state`, not screenshots; recorded as a gap in the tollgate.

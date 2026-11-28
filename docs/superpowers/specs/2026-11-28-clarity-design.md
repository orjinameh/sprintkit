# Design spec — SprintKit / Clarity (Next.js)

## Source of truth
- Event: promptwaves, online 24h hackathon, challenge revealed 2026-12-09 12:30 UTC.
- Repository: https://github.com/orjinameh/sprintkit (public, account `orjinameh`).
- User constraints (verbatim intent): **Next.js only**; never stop; do not spend effort on submissions; keep building and pushing to the user's GitHub.

## Product
A fast, polished one-screen tool that turns messy input (complaint, note, ticket, report) into a structured, actionable output:

1. `Summary` — the first sentence, truncated.
2. `Key points` — up to four sentences.
3. `Next steps` — sentences containing action words.
4. `Copy-ready response` — a reply the user can paste.

Secondary views: work-item tracker (localStorage CRUD) and an idea-assistant UI with a swappable suggestion function. These keep the scaffold useful if the revealed challenge is different; the Clarity view is the demo path.

## Hard constraints
- **Next.js only** (App Router, TypeScript, static export). No Vite, no separate React SPA.
- No Devpost events or sources.
- No submission drafts, gate concierge, demo video, or platform forms — build and push code only.
- All code and pipeline artifacts committed to `orjinameh/sprintkit` on `main`.
- Push must use `env -u GITHUB_TOKEN git push origin main` because the ambient token belongs to another GitHub account; never store secrets in files.
- Tests (`npm test`) and production build (`npm run build`) must pass before every commit.

## Demo path
Paste a paragraph → click Analyze → see summary, key points, next steps, copy-ready response → click Copy. Under 30 seconds.

## Architecture
- `app/layout.tsx`, `app/page.tsx`, `app/globals.css` — Next.js App Router shell and page.
- `lib/clarity.ts` — deterministic `analyzeText(input): ClarityResult` with unit tests.
- `lib/storage.ts` — localStorage item persistence with unit tests.
- `components/ClarityPanel.tsx`, `components/*` — client-side UI, `'use client'` where hooks are used.
- `next.config.ts` — `output: 'export'`, `basePath` from `NEXT_PUBLIC_BASE_PATH` (empty on root domains like Vercel, `/sprintkit` on GitHub Pages).
- `.github/workflows/ci-deploy.yml` — test, build, deploy static export to GitHub Pages.

## Design & Motion (MUST — from `references/design-motion.md`)
1. **Relatable problem** — “You paste a messy support thread at 1 a.m. and still have to rewrite it into something a human can act on.” (E2: observed in the scaffold's own seed task.)
2. **Signature motion set piece — “The Clarity Cascade”** — trigger: Analyze click or Ctrl/Cmd+Enter → sequence: input card dims and scales to 0.98, a scan line sweeps left→right, then the four result cards rise 18px and fan in with 90 ms stagger → easing: `cubic-bezier(0.2, 1.4, 0.3, 1)` → end state: all four cards settled at opacity 1, transform none → technique: CSS keyframed timeline on `transform`/`opacity` → duration: 900 ms → lands in the first 6 seconds of the money shot.
3. **Interaction depth** — states beyond happy path: empty (sample available), analyzing (shimmer skeleton), success (cascade), copied (button morph + toast), invalid/empty input (inline error).
4. **Feedback & micro-interactions** — every control has hover/focus/active feedback; the cascade is the spring-driven moment; Copy has an explicit completion state.
5. **Accessibility & fallback** — `prefers-reduced-motion: reduce` collapses the cascade to a 120 ms crossfade; all information remains; focus rings visible; Ctrl/Cmd+Enter keyboard path; no meaning carried by colour alone.
6. **Performance** — animate only `transform`/`opacity`; local fixture sample; no paid API or live service needed.

## Acceptance criteria
- AC-1: `npm test` passes with tests for Clarity and storage.
- AC-2: `npm run build` produces a static export in `out/`.
- AC-3: Landing page renders Clarity analyzer and work-item tracker with theme toggle.
- AC-4: No Vite config, no `src/main.tsx`, no non-Next.js entry point.
- AC-5: Every task in the plan has a runnable gate and is committed to the repo.
- AC-D1: The demo names the 1 a.m. messy-thread moment with no jargon.
- AC-D2: The Clarity Cascade runs from trigger to settled end state within 900 ms and is asserted by a DOM `data-state` check.
- AC-D3: Empty, analyzing, success, copied and error states are all reachable and visibly distinct.
- AC-D4: With reduced motion, the cascade collapses to a 120 ms crossfade; keyboard focus reaches every control.
- AC-D5: Motion uses only `transform`/`opacity` and works offline with the seeded sample.

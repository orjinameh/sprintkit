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

## Acceptance criteria
- AC-1: `npm test` passes with tests for Clarity and storage.
- AC-2: `npm run build` produces a static export in `out/`.
- AC-3: Landing page renders Clarity analyzer and work-item tracker with theme toggle.
- AC-4: No Vite config, no `src/main.tsx`, no non-Next.js entry point.
- AC-5: Every task in the plan has a runnable gate and is committed to the repo.

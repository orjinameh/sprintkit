# Plan — Next.js migration + Clarity app

Tech Stack: Next.js 15/16 App Router, TypeScript, React 19, Vitest 3, plain CSS, GitHub Pages static export.
Conventions: read `/workspaces/Build-systems-/references/conventions.md` before editing. Never place secrets in files. Push with `env -u GITHUB_TOKEN`.

## Task T1 — Next.js foundation
**Effort:** low
**Provides:** package.json scripts {dev,build,test}; next.config.ts with output export and basePath; app/layout.tsx; app/page.tsx; app/globals.css
**Requires:** none
**Files:** package.json, tsconfig.json, next.config.ts, next-env.d.ts, app/layout.tsx, app/page.tsx, app/globals.css, .gitignore
**Run:** npm install && npm run build
**Expected:** static export in `out/` with no TypeScript errors
**Commit:** T1: Next.js foundation with static export

Steps:
1. Rewrite `package.json` so dependencies are `next`, `react`, `react-dom`; devDependencies `typescript`, `@types/node`, `@types/react`, `@types/react-dom`, `vitest`; scripts `dev: next dev`, `build: next build`, `test: vitest run`, `preview: npx serve out`. Remove every Vite dependency and script.
2. Write `tsconfig.json` with `target ES2022`, `jsx: preserve`, `module: esnext`, `moduleResolution: bundler`, `strict: true`, `noEmit: true`, `plugins: [{name: "next"}]`, `paths: {"@/*": ["./*"]}`.
3. Write `next.config.ts`: `const nextConfig = { output: 'export', basePath: '/sprintkit', images: { unoptimized: true } }; export default nextConfig;`
4. Write `app/layout.tsx` importing `./globals.css`, with metadata title `SprintKit — Clarity` and a `<body>{children}</body>`.
5. Write `app/page.tsx` as a minimal static client entry (`'use client'`) that renders a heading `SprintKit` and a paragraph; it was replaced by T4.
6. Write `app/globals.css` with dark/light CSS variables matching the existing design (`--bg`, `--surface`, `--line`, `--text`, `--muted`, `--accent`, `--accent-2`) and basic body styling.
7. Delete Vite-only files: `vite.config.ts`, `index.html`, `src/main.tsx`. Keep `src/` files until T2–T4 replaced them.
8. Run the gate. Fix until green. Commit only declared files.

## Task T2 — Clarity engine
**Effort:** medium
**Provides:** export interface ClarityResult { summary: string; keyPoints: string[]; actions: string[]; response: string; source: 'local-heuristic' | 'model' }; export function analyzeText(input: string): ClarityResult
**Requires:** none
**Files:** lib/clarity.ts, lib/clarity.test.ts
**Run:** npx vitest run lib/clarity.test.ts
**Expected:** 3 passing tests in the target file
**Commit:** T2: Clarity analysis engine with tests

Steps:
1. Move the Clarity logic from `src/lib/clarity.ts` to `lib/clarity.ts` unchanged in behavior: empty input returns the "Nothing to analyze" summary; otherwise split sentences, first sentence truncated to 180 chars is the summary, up to 4 key points, action-word-matched sentences as next steps, and a copy-ready response with numbered key points and a next-steps line.
2. Move and keep the three existing tests in `lib/clarity.test.ts`, updating import paths.
3. Run the gate. Fix until green. Commit only declared files.

## Task T3 — Storage helpers
**Effort:** low
**Provides:** export type ItemStatus = 'new' | 'in-progress' | 'done'; export interface Item {...}; export function loadItems(): Item[]; export function saveItems(items: Item[]): void; export function createId(): string; export function relativeTime(iso: string): string
**Requires:** none
**Files:** lib/storage.ts, lib/storage.test.ts, lib/types.ts
**Run:** npx vitest run lib/storage.test.ts
**Expected:** 5 passing tests in the target file
**Commit:** T3: Storage helpers with tests

Steps:
1. Move `src/lib/storage.ts` to `lib/storage.ts`, `src/lib/storage.test.ts` to `lib/storage.test.ts`, `src/types.ts` to `lib/types.ts`. Preserve behavior and test count.
2. Leave `src/` files untouched by this task — cleanup was handled by the orchestrator.
3. Run the gate. Fix until green. Commit only declared files.

## Task T4 — Clarity UI and dashboard
**Effort:** medium
**Provides:** app/page.tsx renders ClarityPanel + work-item dashboard with search, theme toggle, and seeded items
**Requires:** export interface ClarityResult { summary: string; keyPoints: string[]; actions: string[]; response: string; source: 'local-heuristic' | 'model' }; export function analyzeText(input: string): ClarityResult||export type ItemStatus = 'new' | 'in-progress' | 'done'; export interface Item {...}; export function loadItems(): Item[]; export function saveItems(items: Item[]): void; export function createId(): string; export function relativeTime(iso: string): string
**Files:** app/page.tsx, components/ClarityPanel.tsx, components/WorkItems.tsx, app/globals.css
**Run:** npm test && npm run build
**Expected:** all tests green and static export built
**Commit:** T4: Clarity UI, work items and theme toggle

Steps:
1. Implement `components/ClarityPanel.tsx` with `'use client'`: textarea, Analyze button, result cards for summary/key points/next steps/copy-ready response, and a Copy button using `navigator.clipboard`.
2. Implement `components/WorkItems.tsx` with `'use client'`: seeded items from `loadItems()`, add/update/delete, search filter, status and priority chips.
3. Rewrite `app/page.tsx` as a client page with two sections: the Clarity analyzer (primary) and the work-item tracker (secondary), plus a dark/light toggle writing `document.documentElement.dataset.theme`.
4. Extend `app/globals.css` with styles for panels, result blocks, tables, chips, buttons and responsive layout.
5. Run the gate. Fix until green. Commit only declared files.

## Task T5 — CI, deploy and README
**Effort:** low
**Provides:** .github/workflows/ci-deploy.yml||README.md
**Requires:** none
**Files:** .github/workflows/ci-deploy.yml, README.md
**Run:** npm test && npm run build
**Expected:** green
**Commit:** T5: CI, Pages deploy and README

Steps:
1. Rewrite `.github/workflows/ci-deploy.yml` for Next.js: `npm ci`, `npm test`, `npm run build`, upload `out/` with `actions/upload-pages-artifact@v3`, deploy with `actions/deploy-pages@v4`; permissions `contents: read`, `pages: write`, `id-token: write`.
2. Rewrite `README.md` for the Next.js app: what it does, stack, commands (`npm install`, `npm run dev`, `npm test`, `npm run build`), live URL `https://orjinameh.github.io/sprintkit/`, and the note that it adapts when the promptwaves challenge drops. Do not mention submissions or demo videos. Do not mention Vite.
3. Run the gate. Fix until green. Commit only declared files.

## Task T6 — Design & Motion: The Clarity Cascade
**Effort:** high
**Provides:** components/ClarityPanel.tsx implements empty, analyzing, success, copied, error states with a 900ms keyframed transform/opacity cascade and reduced-motion crossfade
**Requires:** app/page.tsx renders ClarityPanel + work-item dashboard with search, theme toggle, and seeded items
**Files:** components/ClarityPanel.tsx, app/globals.css
**Run:** npm test && npm run build
**Expected:** 16+ tests green, static export built, cascade defined in CSS and asserted with data-state
**Commit:** T6: Clarity Cascade motion and interaction states

Steps:
1. Rewrite `components/ClarityPanel.tsx` to implement the five states declared in the spec: `empty` (with Try sample), `analyzing` (shimmer skeleton, 420 ms), `success` (cascade), `copied` (button completion + toast), `error` (empty-input inline message) — expose the current state as `data-state` on the panel root for deterministic testing.
2. Trigger analysis on Analyze click and Ctrl/Cmd+Enter. Keep the local `analyzeText` call and the existing copy behavior.
3. In `app/globals.css`, implement the named cascade: input dims/scales to 0.98, a scan line sweeps left→right, then result cards rise 18px and fan in with 90 ms stagger; easing `cubic-bezier(0.2, 1.4, 0.3, 1)`; total 900 ms; animate `transform`/`opacity` only.
4. Add `@media (prefers-reduced-motion: reduce)` that replaces the cascade with a 120 ms crossfade and keeps all information visible. Add visible focus rings and a non-colour error indicator.
5. Run the gate. Fix until green. Commit only declared files.

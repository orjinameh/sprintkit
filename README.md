# SprintKit

A polished, zero-backend web workspace for a 24-hour hackathon build. SprintKit turns messy input into a clear plan, then keeps the sprint moving with a lightweight work tracker.

**Live:** https://sprintkit-delta.vercel.app (root domain) · https://orjinameh.github.io/sprintkit/ (GitHub Pages)

Deployments on a root domain build with the default empty `basePath`; GitHub Pages builds with `NEXT_PUBLIC_BASE_PATH=/sprintkit` (set in the workflow).

## What it does

- **Clarity** — paste messy text and get a summary, key points, next steps, and a copy-ready reply. Powered by a local heuristic that can be swapped for a real model call.
- **Work tracker** — create, edit, search, and filter work items, persisted locally in the browser.
- **Comfortable shell** — responsive layout with dark/light theming.

## Stack

- Next.js 15 (App Router, static `output: 'export'`)
- React 19 + TypeScript (strict mode)
- Vitest for unit tests
- Static site deployed to GitHub Pages

## Commands

```bash
npm install     # install dependencies
npm run dev     # local dev server
npm test        # run unit tests
npm run build   # typecheck + static production export into out/
```

## Adapting to the challenge

SprintKit is a rapid scaffold for **promptwaves** (Dec 9–10, 2026), whose problem statement stays secret until the clock starts. When the challenge drops, reshape the app around the real problem: put the one-sentence problem statement at the top of this README, retitle the panels to match the solution's real workflow, and replace the heuristic in `lib/clarity.ts` with the actual model/API call.

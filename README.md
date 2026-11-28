# SprintKit

A polished, zero-backend web workspace for a 24-hour hackathon build. Built as a rapid scaffold for **promptwaves** (Dec 9–10, 2026), whose problem statement is kept secret until the clock starts.

## Why this exists

The challenge is unknown until the event begins. This repo solves the boring parts in advance:

- app shell, navigation, theming, responsive layout
- work-item CRUD with local persistence
- search, status/priority filters, detail drawer
- idea-assistant UI with a swappable `generateSuggestion` function
- **Clarity**: paste messy text → summary, key points, next steps, copy-ready reply
- Vitest coverage for persistence and Clarity helpers

When the statement drops, replace the placeholder in `src/lib/ai.ts` and reshape the views around the real problem.

## Commands

```bash
npm install
npm run dev      # local dev server
npm test         # unit tests
npm run build    # typecheck + production bundle
```

## Adaptation checklist (on challenge reveal)

1. Write the one-sentence problem statement at the top of this README.
2. Rename the three nav views to match the solution's real workflow.
3. Replace `generateSuggestion` with the actual model/API call.
4. Keep one screen, one happy path, one demo video under 60 seconds.
5. Fill in `docs/gates/submission-draft.md` before the deadline.

## Deployment

Any static host works (Vercel, Netlify, Cloudflare Pages). Build with `npm run build`; output is in `dist/`.

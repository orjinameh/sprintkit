# Provenance Seal

## Overview
Transform a messy support thread locally and crack a wax seal to see the exact rule that ran and the number of network requests the browser observed during the transform. The count is observed, never hard-coded; "Simulate remote call" makes the zero falsifiable.

## Features
- Deterministic local rules with emitted IDs: `QUOTE-STRIP-2`, `SIG-STRIP-1`, `WS-COLLAPSE-1`
- Transform-scoped request counter with a deliberate falsifying control
- Five interaction states: empty, transforming, sealed, cracked, error
- Seeded 1 a.m. support-thread fixture; byte-identical output on rerun

## Stack
Next.js 15 App Router · TypeScript strict · React 19 · Vitest 3 · plain CSS · static export

## Getting started
`npm install` then `npm run dev`.

## Commands
`npm run dev` · `npm test` · `npm run build` · `npm run preview`

## Deploy
Root-domain builds use the default empty `basePath`; GitHub Pages builds with `NEXT_PUBLIC_BASE_PATH=/sprintkit` (set in the workflow).

## Testing
`npm test` runs the Vitest suite; `npx vitest run lib/provenance.test.ts` target-checks the rule engine, observer and state reducer.

## Design & Motion
The signature "Provenance Seal" sequence is a 1 s CSS/SVG keyframe: seal drop → SVG crack → slip unfurl, with a 120 ms reduced-motion crossfade and `data-state` assertions. No submission or demo-video artifacts are part of this repo.

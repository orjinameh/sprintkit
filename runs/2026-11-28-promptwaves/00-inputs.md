inputs_seen: (none — pre-supplied by campaign constraints)

# P0 Inputs — promptwaves (2026-11-28)

Confirmed from the campaign contract; no interrogation performed.

1. **Hackathon + URL** — promptwaves, an online 24-hour hackathon by Devfolio/jsmyn.labs. Rules/microsite: https://promptwaves.devfolio.co/ . GraphQL source: `https://api.devfolio.co/v1/graphql` (microsite slug `promptwaves`). Devpost is permanently excluded.
2. **Target tracks (max 3)** — none published: the problem statement drops at the start (2026-12-09 12:30 UTC). Target the single open challenge and optimise for a Next.js-deliverable demo with one obvious money shot. Re-check the pack on reveal day; do not invent a track.
3. **Team / build capacity** — autonomous multi-agent pool: architect → orchestrator → executor subagents, plus the builder (orjinameh). Canonical repo: `orjinameh/sprintkit` (Next.js static export, CI + Pages deploy already green).
4. **Builder skill set** — Next.js 15 App Router, TypeScript strict, React 19, Vitest 3, plain CSS, static export to `out/`, GitHub Pages + Vercel. No Solidity/Web3 stack in this build.
5. **Risk appetite** — `novel-wow`. The builder explicitly rejected generic form-and-card UI; the design floor and motion/UI axes are mandatory, not polish.
7. **Deadline + time budget** — registration closes 2026-12-08 18:29 UTC; event runs 2026-12-09 12:30 UTC → 2026-12-10 14:30 UTC. Absolute build deadline: 2026-12-10 14:30 UTC. The app must be pushed and green before the challenge reveal so the build can be reshaped inside 24 h.
8. **Implementation profile** — `autonomous-pool` (in-session orchestrator + fresh executor subagents). No external builder ZIP; no human-in-the-loop gates.
9. **Money budget** — `$0`. Free tiers and local fixtures only; no paid API, paid hosting tier, paid dataset or paid model endpoint may gate the demo.

## Hard constraints carried forward
- Next.js **only** — no Vite, no plain React SPA.
- Never Devpost; no Devpost sources, events or suggestions.
- No submissions, submission drafts, demo videos, gate concierge or platform forms — the builder handles those.
- Never ask the user; keep building and pushing continuously.
- Push with `env -u GITHUB_TOKEN git push origin main` (ambient `GITHUB_TOKEN` belongs to another account). Never store secrets in files.
- `npm test && npm run build` must pass before every commit.
- Design doctrine (`references/design-motion.md`) is a P0 gate: relatable problem + named motion set piece + 3 extra interaction states + reduced-motion fallback + AC-D1…AC-D5.

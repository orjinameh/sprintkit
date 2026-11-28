inputs_seen: 00-inputs.md, 01-event-intel.md

# P2 Opportunity ledger — promptwaves

18 opportunities mined before any product idea. Every row names the relatable moment and the missing visual/interaction affordance. Evidence grades: E3 = primary source fetched this run; E2 = secondary/reported; E1 = recalled/unverified (never presented as fact).

| ID | Relatable moment (ordinary person, repeated) | Missing affordance | Evidence |
|---|---|---|---|
| O-001 | At 1 a.m. you paste a messy support thread into a chat and still have to rewrite it into something a human can act on. | No visible transformation — text goes in, text comes out; nothing moves. | E2 (observed in this campaign's own seeded task and promptwaves' "turn ideas into actual products" framing, E3 https://promptwaves.devfolio.co/) |
| O-002 | You re-read a long thread three times trying to find the one deadline buried in it. | No scan/sweep that visually locates the action sentence. | E1 |
| O-003 | You copy an AI answer into Slack and it is still too long to be useful. | No copy-ready, right-sized response state with a completion signal. | E1 |
| O-004 | You switch between light and dark tabs and get eye-strained at night. | Theme toggle without persistence or visual transition. | E1 |
| O-005 | You lose a to-do because it lived only in a chat message. | No one-click "turn this sentence into a tracked item". | E1 |
| O-006 | You search a list of tasks by typing the first word you remember. | Search that highlights the match in place instead of filtering opaquely. | E1 |
| O-007 | You hoard notes in five tools and cannot export them when a sprint ends. | No JSON export/import with visible success/failure feedback. | E1 |
| O-008 | You hit Ctrl+K expecting search and nothing happens. | Missing keyboard path and focus ring. | E1 |
| O-009 | You paste a wall of whitespace/punctuation and the tool pretends it analyzed something. | No distinct empty/error state; no non-colour error indicator. | E1 |
| O-010 | You watch a hackathon demo where cards just appear — nothing explains the change. | Need a named sequence (scan line → fan-in) that makes the transformation legible. | E2 (design doctrine, https://github.com/openai/build-systems references/design-motion.md, fetched 2026-11-28) |
| O-011 | You open a demo on a root-domain deploy and every asset 404s because of a hardcoded subpath. | No configurable basePath; no proof of both deploy targets. | E3 (this repo's Vercel 404 incident, fixed in commit bd305af) |
| O-012 | You register for a 24h sprint and cannot tell whether the challenge is live yet. | No visible countdown/state for "challenge unrevealed". | E3 (promptwaves microsite "Closes in Apply now", fetched 2026-11-28) |
| O-013 | You want to know if a hackathon is worth 24 hours before you register. | No prize-per-participant comparison across events. | E3 (Devfolio GraphQL: promptwaves 233 vs HackOdisha 6.0 2,147, fetched 2026-11-28) |
| O-014 | You are in Nigeria and cannot tell if an online event excludes you. | No explicit eligibility/region signal on the event page. | E3 (no country restriction found in promptwaves microsite/GraphQL, fetched 2026-11-28) |
| O-015 | You try a "prompt" hackathon idea and need the prompt to be reusable offline, not a paid API call. | No local-fixture mode with deterministic output. | E2 (campaign `$0` budget constraint, 00-inputs.md) |
| O-016 | You judge 40 demos in a day and remember only the one with a memorable visual moment. | No ~15-second retellable sequence tied to the actual user pain. | E2 (design doctrine, AC-D2, fetched 2026-11-28) |
| O-017 | You reduce motion in your OS and a demo becomes unusable or drops information. | No 120 ms crossfade fallback preserving all content. | E2 (design doctrine AC-D4, fetched 2026-11-28) |
| O-018 | You open a dashboard with no empty state and think it is broken. | No seeded sample that lets a judge drive the whole flow in one click. | E1 |

## Ledger rules applied
- Biased toward everyday complaints (O-001…O-009, O-011, O-018) over abstract infrastructure.
- Each opportunity carries the missing interaction affordance, so role candidates can name a motion set piece rather than a feature list.
- No competitor or winner claim is made here; that belongs to P8.

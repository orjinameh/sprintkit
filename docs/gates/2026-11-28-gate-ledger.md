# Gate ledger — promptwaves 2026 (one ledger per campaign)

**Campaign:** promptwaves (Devfolio), 2026-12-09/10 · **Opened:** 2026-11-28 · **Repo:** `orjinameh/sprintkit` (PUBLIC, verified 2026-11-28).
**Consent state:** the user asked for the demo video, all necessary submission preparation and the exact submit steps. That authorizes preparation and mechanical work; it is **not** an autopilot contract, so the WATCH gate, upload consent, logged-in identity re-read and the final Submit remain separate human moments. No gate below was executed by this session except read-only verification (rows G1, G8).

## Rows

| Gate | Tier | Pass | Tool plan | Human moment | Risk note | Status |
|---|---|---|---|---|---|---|
| G1 — Repo public flip | A — agent-runnable | closing | `env -u GITHUB_TOKEN gh repo view orjinameh/sprintkit --json visibility` (read-only check); `gh repo edit --visibility public` only if not public | none | Low: public repo is required for judging; already public | **done** — `visibility: PUBLIC` verified 2026-11-28; CI green on `6abdeee` and `622fccf`; both live URLs HTTP 200 and pass a real falsification check (observed count 1, NOT CERTIFIED) |
| G2 — Demo video produced and URL resolved | A — agent-runnable with consent | closing | demo-studio: Playwright `page.screencast` → ffmpeg/libx264, edge-tts 7.3.1 word timings, Remotion 4.0.547 render, frame QC; browser upload to unlisted YouTube | **user watches the final cut, then separately consents to upload**; logged-in account must be re-read and match | Publish is hard to undo; keep unlisted; no browser/upload account available in this session | pending — `demo/out/final.mp4` rendered (190 s, 1080p, −14.52 LUFS) and mechanical QC green; **WATCH + upload consent are human gates** |
| G3 — Resolve submission-draft `TBD-post-build` fields | A — agent-runnable | closing | edit `docs/gates/submission-draft.md` from verified repo/deploy facts; copy video URL from G2 | none | Low: local files only; never invent the video URL | pending — G2 dependency |
| G4 — Devfolio logged-in identity re-read | C — human-only | closing | browser session on `https://promptwaves.devfolio.co/`; read the visible account name | user is logged in and confirms the account; agent never logs in or switches accounts | Wrong account could submit to the wrong profile | blocked — no browser tool in this session; steps written in `submission-steps.md` |
| G5 — Registration / team check | B — assisted | closing | microsite registration state in the granted logged-in browser | user confirms whether that account is already registered for promptwaves and the team roster (1–5) | If unregistered, registration closes 2026-12-08T18:29Z | blocked — same browser capability gap as G4 |
| G6 — Fill the Devfolio submission form and save draft | A — agent-runnable | closing | `claude-in-chrome` on the microsite's Submit flow, fields pasted from `submission-draft.md`; CAPTCHA/email-OTP handled inline only with a granted inbox | none once browser + inbox grants exist | Form schema and submit button are a GAP until reveal; stop on DOM drift, never fight bot detection | blocked — no browser tool; prepared draft and exact steps |
| G7 — Final Submit press | C — human-only | closing | browser Submit button; agent prepares everything up to it | **user presses Submit** after reviewing the filled form | Irreversible; own separate consent | pending — G2→G3→G4→G5→G6 dependency chain |
| G8 — Devfolio Code of Conduct reuse disclosure | A — agent-runnable | closing | draft written from `docs/resources/2026-11-28-promptwaves/event.md` §3 CoC rule | none | Disclosure must be truthful; omission risks expulsion | **done** — disclosure in `submission-draft.md` |
| G9 — Capture submission confirmation and close the ledger | A — agent-runnable | closing | browser URL/screenshot + this ledger, committed with `env -u GITHUB_TOKEN git push origin main` | none | Loses audit trail if skipped | pending |

## Recommended order

G2 (video + watch + upload) → G3 (draft fields) → G4/G5 (identity + registration) → G6 (form draft) → G7 (user presses Submit) → G9 (evidence). G1 and G8 are already closed. Nothing in this ledger runs without that gate's own consent; a green-light for one gate never carries to the next.

## No wallet / faucet / signup gates

The verified GraphQL pack has `sponsor_tiers: []` and no on-chain rule; wallet, faucet, KYC, payment and mainnet gates are N/A and stay untouched. No provider API key is needed — the app is fully local and static.

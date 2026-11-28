# Build report — Provenance Seal (promptwaves 2026)

**Repo:** `orjinameh/sprintkit` `main` · **Built:** 2026-11-28 · **Orchestrator:** in-session OpenCode, routing `inherit` (no per-spawn effort knobs; recorded in `docs/tollgate/2026-11-28-tollgate.md` §3).

## What shipped
The single idea selected by idea-forge (`I-038`, committed brief `d42f5bf`) is live: a local-first Proof Lab that transforms a messy 1 a.m. support thread with deterministic rules emitting real rule IDs, counts network requests observed *during the transform window*, and reveals both values through a cracked wax seal. The "Simulate remote call" control makes the zero falsifiable — a counted request flips the seal to `error` and it refuses to certify. A secondary work tracker remains on the page.

## Task gates (all run again by the orchestrator, not trusted from executor reports)

| Task | Commit | Gate proof |
|---|---|---|
| T1 core | `1fd8187` | `npx vitest run lib/provenance.test.ts` → 8/8 |
| T2 seal motion | `d738bc6` | 24/24 tests, static export, `data-state` + `@keyframes seal-drop` |
| T3 Proof Lab | `6bccb0b` | 24/24 tests, static export, proof UI in `out/index.html` |
| T5 seal states | `a3dee75` | 26/26 tests, `data-state="empty"` in `out/index.html` |
| T6 tracker | `2a81923` | 26/26 tests, tracker markup in `out/index.html` |
| T4 README | `f3b8297` | 26/26 tests, all eight required headings |
| T7 design contract | `ed65142` | 4 design tests, 30/30 total, static export clean |
| radar + status | `80aacf7`, `f227809` | export clean, manifest validates 7 tasks / 0 errors |

**Final gate:** `npm test && npm run build` → 4 files / 30 tests passed, Next.js 15.5.29 static export 4/4 pages, 2/2 exported.

## Live verification (2026-11-28)
- <https://sprintkit-delta.vercel.app> → HTTP 200, serves `Proof, not a promise.`, `Simulate remote call`, `No transform yet`, `seal-panel`.
- <https://orjinameh.github.io/sprintkit/> → HTTP 200, same markers.
- GitHub Actions `CI + GitHub Pages` green on every task commit.

## Plan corrections made at checkpoints (not executor drift)
- Red steps for T2/T3/T4 originally described failures that would not occur; replaced with real file/heading contract assertions before dispatch.
- T3 appended CSS without declaring `app/globals.css` in `Files:`; declared before dispatch.
- T5's `Depends on` omitted two signature providers and T6 listed a pre-existing component as a task output; both fixed, manifest revalidated.
- Review found `empty`/first-run `transforming` unreachable and the tracker dropped from the page; T5/T6 were added through the architect, not patched freehand mid-task.

## Out of scope — deliberately not created
Devpost (permanent ban), submission drafts, demo videos, gate concierge/gate ledgers, platform forms, faucets, wallets, paid APIs, live model endpoints, backend services. No secrets in files; pushes use `env -u GITHUB_TOKEN git push origin main`.

## Known gaps / next
- Published promptwaves judging criteria do not exist until reveal at 2026-12-09T12:30 UTC (`tracks/judges/sponsor_tiers` all empty). The transform/proof module is isolated so the shell can be re-pointed then.
- No browser/Playwright/ffmpeg in this environment: motion is verified by code, `data-state` and built HTML, not screenshots. Recorded in the tollgate.
- The execution-white-space win is **conditional** on the count being observed and the rule ID emitted — implemented and unit-tested; it is not a claim of published judging success.
- Next non-Devpost cash events are staged in `docs/events.md` (top pick: Hack-Nation 8, Feb 2027, E3 with an unconfirmed cash/credit split). The daily 09:00 UTC automation and the 2026-12-09 reveal automation remain active.

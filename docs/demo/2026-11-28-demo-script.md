<!-- demo-script-schema: v1 -->
# Provenance Seal — demo script

## 0 — Production card

| field | value |
|---|---|
| Project | Provenance Seal — `orjinameh/sprintkit` |
| Event | promptwaves (Devfolio), online 24h, 2026-12-09/10 |
| Target length | 3:00 |
| Resolution / fps | 1920×1080 @ 30 |
| Voice | edge-tts 7.3.1 (Kokoro unavailable: Python 3.14 outside the 3.10–3.12 band) |
| Music | off |
| Wallet on camera | N/A — the event has no on-chain rule; no wallet or faucet gate |
| Upload target | unlisted YouTube — account identity NOT yet verified (human gate) |
| Schema | v1 |

## 1 — Story & time budget

Prove: a judge can watch a private support thread transform locally, crack a wax seal, and read the exact fired rule ID plus the browser-observed request count; then flip one control and watch the same seal refuse to certify when a request is actually observed.

Money shot: scene S3.

| criterion | weight | seconds |
|---|---|---|
| *no published judging criteria or weights — GAP in pack `event.md` (`tracks: []`, `judges: []`)* | *not published* | *180* |

Internal allocation only (kit doctrine, **not** the event rubric): relatable problem 18 s · observed proof / money shot 72 s · falsifiable counter 38 s · accessibility + determinism 30 s · secondary utility + close 22 s. Scene seconds below sum to 180 s.

## 2 — Pre-flight — set up before recording

| # | item | how to verify | ✓ |
|---|---|---|---|
| 1 | App running — `python3 -m http.server 3000 -d out` from repo root | `curl -sS -o /dev/null -w '%{http_code}' http://127.0.0.1:3000/` → 200 and headline present | ✓ static export served on port 3199 with `Provenance Seal` in HTML |
| 2 | Demo data — seeded order-#4821 support thread via **Try sample**; deterministic rule IDs `QUOTE-STRIP-2`, `SIG-STRIP-1`, `WS-COLLAPSE-1` | `npx vitest run lib/provenance.test.ts` green; fixture text visible after click | ✓ 30/30 tests green; capture gate asserts output + emitted IDs |
| 3 | Wallet state — N/A (no sponsor SDK, no on-chain submission rule for this event) | GraphQL pack `sponsor_tiers: []`; no wallet scene in shot list | ✓ N/A |
| 4 | Browser hygiene — fresh Playwright Chromium context, 1920×1080, 100% zoom, no extensions | `browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 })` | ✓ Chromium 159.0.8154.6, new context per take |
| 5 | Desktop hygiene — headless capture; no desktop/window recording; no secret or token reachable on screen | shot list drivers are `screencast` only; `.env` absent from repo; QC hard check | ✓ headless only; no wallet/native capture |
| 6 | Capture toolchain — extended tollgate card green (live re-verified pins) | `docs/tollgate/2026-11-28-tollgate.md`: ffmpeg, Chromium/Playwright, edge-tts, Remotion | ✓ ffmpeg 6.1.1/libx264, edge-tts 7.3.1, Remotion 4.0.547 |
| 7 | Assets — title text `Proof, not a promise.`; outro repo URL `https://github.com/orjinameh/sprintkit`; music file N/A (off) | `app/page.tsx` headline; repo URL public via `gh repo view` | ✓ repo PUBLIC; music off |

## 3 — Shot list

| id | seconds | visual (route/action/window) | narration cue | driver | wallet verbs | gate assertion | retakes | take |
|---|---|---|---|---|---|---|---|---|
| S1 | 18 | `/` first load — headline, empty seal, placeholder "No transform yet" | S1 "At one in the morning…" | screencast | — | `data-state="empty"` and placeholder text visible in final frame | 3 | |
| S2 | 30 | `/` — click **Try sample**, click **Transform**; rule chips tick, output block lands, counter reads 0 | S2 "Here is the seeded thread…" | screencast | — | output block contains cleaned order-#4821 text; hint reads `Observed requests: 0`; seal `data-state="sealed"` | 3 | |
| S3 | 34 | `/` — click the wax seal; drop → SVG crack → slip unfurl, 1.0 s | S3 "The cleaned text lands…" | screencast | — | `data-state="cracked"`; slip contains `QUOTE-STRIP-2`, `0 requests during this transform`, `verified locally` | 3 | |
| S4 | 38 | `/` — tick **Simulate remote call**, transform again; slip flips to refusal | S4 "Now the falsifiable part…" | screencast | — | `data-state="error"`; slip shows non-zero count and `NOT CERTIFIED` | 3 | |
| S5 | 30 | `/` — untick, rerun same fixture, crack with keyboard; then reduced-motion replay | S5 "I untick it and rerun…" | screencast | — | output byte-identical to S2; under `reducedMotion: 'reduce'` slip still present and computed animation-duration 120 ms | 3 | |
| S6 | 30 | `/` — scroll to secondary work tracker, search a seeded item; outro card | S6 "Below the proof…" | screencast | — | `work-item` markup visible and search filters the seeded list | 3 | |

## 4 — Narration script

**S1** — At one in the morning you paste a private support thread into a cleanup tool. You have no idea whether it called a server, or which rule rewrote your words. This is Provenance Seal: proof, not a promise.
words: 38 · planned: 18s @ ~2.4 w/s · tone: quiet, concrete · gloss: Provenance Seal → "PROV-uh-nints seal"

**S2** — Here is the seeded thread: an order for article forty eight twenty one, a front desk delivery dispute, an old quoted reply, and a phone signature. I load it locally, then transform. Notice the rules chip list: quote strip, signature strip, whitespace collapse. Each identifier is emitted by the rule that actually ran. The observed request counter stays at zero because nothing left the browser.
words: 65 · planned: 30s @ ~2.4 w/s · tone: matter-of-fact · gloss: QUOTE-STRIP-2 → "quote strip two"

**S3** — The cleaned text lands, and the wax seal is unbroken. I click Crack. The seal drops with a squash, a crack path draws, the halves peel, the slip unfurls. It names quote strip two, and zero requests during this transform, stamped verified locally. That is the entire claim: the rule identifier and the observed count, both produced by the code you just watched. Crucially, neither value is painted on by hand.
words: 71 · planned: 34s @ ~2.4 w/s · tone: land the money shot · gloss: slip → "slip", unfurls → "un-FURLZ"

**S4** — Now the falsifiable part. I tick Simulate remote call and transform again. That checkbox performs a real browser fetch inside the transform window. The observer counts it, and the seal refuses to certify: one request during this transform, with NOT CERTIFIED on the slip. A badge could lie; a counter that can be made non-zero cannot. This is why zero means something here. The same rules ran, the same text came out, but the proof changed because the evidence changed.
words: 80 · planned: 38s @ ~2.4 w/s · tone: turn the screw · gloss: falsifiable → "FALL-suh-fy-uh-bull"

**S5** — I untick it and rerun the same fixture. The output is byte-identical — same text, same rule identifiers, zero requests again. The seal can be cracked with the keyboard, and under reduced motion the whole sequence collapses to a one hundred twenty millisecond crossfade with every word still present. The proof survives without the theatre. Nothing here needs a network, an account, or a paid model.
words: 65 · planned: 30s @ ~2.4 w/s · tone: brisk · gloss: byte-identical → "byte eye-DEN-tih-kull"

**S6** — Below the proof is the sprint work tracker: the same local tool, still usable while the seal does its job. Repo, demo and source are public on GitHub; the static export runs offline from any folder. At one in the morning, that is the difference between a tool that says trustworthy and a tool that shows you why. No server to trust. No claim to take on faith.
words: 68 · planned: 30s @ ~2.4 w/s · tone: close, confident · gloss: GitHub → "GIT-hub"

## 5 — Assembly plan

Order: title card (`Proof, not a promise.` + `promptwaves · Devfolio`) → S1 → S2 → S3 → S4 → S5 → S6 → outro card (`orjinameh/sprintkit` + `₹40,000 open cash · secret challenge`). Transitions: hard cuts; the S3 seal sequence plays uninterrupted. Captions: on, word-timed from TTS `WordBoundary` events, bottom-centre, high-contrast, 48 px. Music: off. Loudness: −14 LUFS. Export: 1080p h264. Mechanics: `references/demo-stack.md` (live pins re-verified 2026-11-28 and recorded in the tollgate).

## 6 — QC record

| check | scene(s) | pass/fail | note |
|---|---|---|---|
| money shot visible | S3 | machine-asserted | capture report: `data-state=cracked`, slip = `QUOTE-STRIP-2` / `0 requests during this transform` / `VERIFIED LOCALLY`. Final-frame human visual review is part of the WATCH gate. |
| text legible at 1080p | all | machine proxy | 1920×1080 at 100% zoom; non-blank keyframe luminance check in `demo/qc/report.json`. Human legibility review pending WATCH. |
| captions present + synced | all | machine-asserted | 38/65/71/80/65/68 real `WordBoundary` events from edge-tts (`boundary="WordBoundary"`), rendered as word-highlighted pages with token-level timings. |
| no capture yellow border | all | PASS by construction | headless `page.screencast`; no Windows Graphics Capture or native window path exists in this script. |
| no secret / no address that shouldn't be on screen | all | PASS by construction | no wallet scene, no `.env`, no token, no mainnet address in the app or captures. |
| per-scene duration within budget | all | PASS | 18/30/34/38/30/30 s exactly, one take each — `demo/captures/report.json`. |
| total duration within ±10% | all | PASS | composition = 190 s (180 s scenes + 4 s title + 6 s outro), inside 180 ± 18 s; Devfolio requires 2–4 min. |
| audio present, loudness sane | all | PASS | `demo/out/final.mp4`: AAC stereo 48 kHz, EBU R128 −14.52 LUFS, TP −1.01 dB after two-pass loudnorm; `demo/qc/report.json`. |

## 7 — Publish block

| field | value |
|---|---|
| Upload target + account | unlisted YouTube — account identity NOT verified (human gate; no browser session in this environment) |
| Title | Provenance Seal — proof, not a promise (promptwaves demo) |
| Description | Local-first support-thread transform with an observed request counter and emitted rule IDs. Crack the wax seal to see the proof; flip the falsifying control to watch it refuse to certify. Source: https://github.com/orjinameh/sprintkit . Music attribution: none (music off). |
| Tags | promptwaves, devfolio, nextjs, local-first, hackathon, provenance, demo |
| Visibility | unlisted |
| URL | TBD |
| Verified logged-out | TBD |
| Resolves | submission-draft demo video URL |

## 8 — Status ledger

| date | event | by |
|---|---|---|
| 2026-11-28 | scripted | demo-studio |
| 2026-11-28 | approved — user's direct instruction to make the demo and prepare submission steps | user |
| 2026-11-28 | toolchain verified (ffmpeg 6.1.1/libx264, Chromium 159, edge-tts 7.3.1, Remotion 4.0.547) | demo-studio |
| 2026-11-28 | narrated — 6 mp3 tracks + 387 real WordBoundary timings | demo-studio |
| 2026-11-28 | captured — 6/6 scenes, first take, all gate assertions green | demo-studio |
| 2026-11-28 | fixed a real falsification bug found during capture: Chromium publishes the 404 probe's Resource Timing entry after `await fetch`, so the counter read 0; the falsifying fetch is now counted at initiation (`6abdeee`) | demo-studio |
| 2026-11-28 | rendered + loudness-normalized — `demo/out/final.mp4`, 190.016 s, 1920×1080@30, H.264/AAC, −14.52 LUFS; mechanical QC green | demo-studio |
| 2026-11-28 | watched + upload consent — **PENDING HUMAN** | user |

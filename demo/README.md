# Demo pipeline — Provenance Seal

Script: `docs/demo/2026-11-28-demo-script.md` (v1 schema). This directory contains only tooling and
source; rendered media is git-ignored (`out/`, `captures/`, `audio/`, `public/`, `qc/`, `.venv/`, `.remotion/`).

## Pins (re-verified 2026-11-28, not the stale `demo-stack.md` values)

| Tool | Pin |
|---|---|
| Remotion + `@remotion/*` | 4.0.547 |
| Playwright | 1.65.1 (Chromium 159.0.8154.6) |
| mediabunny | 1.66.5 |
| edge-tts | 7.3.1 (Python 3.14 works; Kokoro does not — needs 3.10–3.12) |
| ffmpeg | 6.1.1-3ubuntu5, libx264 (no `gfxcapture` — browser-only shots, so not needed) |

## Reproduce

From the app root: `npm test && npm run build` (produces `out/`).

From `demo/`:

```
npm install
npm run tts-setup          # once: local .venv with edge-tts 7.3.1
npx playwright install chromium
npx remotion browser ensure
npm run narrate            # audio/S*.mp3 + word-timed words.json
npm run capture            # captures/S*.mp4 + captures/report.json
npm run render             # sync → out/final.mp4 (1920×1080, 30 fps, h264)
npm run qc                 # qc/report.json + qc/scene_*.jpg
```

`capture.mjs` serves `../out` on a dedicated port (3199 — 3100 is occupied by a stale next-server),
runs each scene up to three takes with hard gate assertions, and re-encodes each `page.screencast`
webm to constant-fps H.264 with libx264. S5 runs under `reducedMotion: 'reduce'`.

`narrate.py` reads the narration directly from script §4 — it never retypes the words.
`edge-tts` 7.3.1 **defaults to `SentenceBoundary`**; `boundary="WordBoundary"` is required for real
WordBoundary events. Those become `@remotion/captions` objects and word-highlighted pages.

## Consent boundaries

Rendering the cut is agent-runnable. **Watching it and approving upload are human gates**; no upload
is attempted without explicit consent and a re-read of the logged-in account. See
`docs/gates/2026-11-28-gate-ledger.md` rows G2/G7 and `docs/gates/submission-steps.md`.

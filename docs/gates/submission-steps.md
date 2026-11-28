# Exact submission steps — promptwaves (Devfolio)

Verified vs unverified is labelled deliberately. No Devpost source, URL or suggestion appears here. All times UTC unless stated.

## Dates (verified E3, pack + microsite)

- Registration closes **2026-12-08T18:29Z**.
- Challenge reveal / event start **2026-12-09T12:30Z** (Asia/Calcutta, +05:30).
- Event ends / hard build deadline **2026-12-10T14:30Z**.
- Team size **1–5**, registration free ("Nada").

## Step 0 — do this before Dec 8 (human, ~3 minutes)

1. Open <https://promptwaves.devfolio.co/> in your browser, logged into **your** Devfolio account.
2. Confirm the account shown in the header is yours. If the button says **Register**, click it and complete the flow; if it says registered/continue, stop — already registered. Record which state you saw.
3. Confirm the team roster. Solo is allowed; no teammate needs to be added.
4. Do not create a new Devfolio account unless you intend to submit from it — the final form must be filled from the account you registered with.

**Agent status:** cannot do this here — no browser tool and no logged-in session exist in this environment. No login was attempted and no credential was handled.

## Step 1 — at reveal (automation already armed)

At 2026-12-09T12:35Z an active automation re-reads the revealed problem statement and re-points the Provenance Seal module to it, keeping the motion and observed-proof mechanism. It runs `npm test && npm run build` and pushes to `orjinameh/sprintkit`. Check the repo for a new green commit before submitting. If the reveal changes the challenge materially, the paste-ready description in `submission-draft.md` must be rewritten to answer it — do not submit the pre-reveal wording unchanged.

## Step 2 — finish the video (human watch gate, then upload)

1. Watch the rendered cut at `demo/out/final.mp4` (path recorded in `docs/demo/2026-11-28-demo-script.md` §8 once assembled). QC notes are in §6.
2. If acceptable, say so explicitly; that is the upload consent. The agent then uploads to **your** logged-in YouTube account as **unlisted** — it must re-read the logged-in account name first and stop on mismatch. A logged-out fetch of the resulting URL must render before the URL is pasted anywhere.
3. If you prefer to upload yourself: drag `demo/out/final.mp4` to YouTube Studio → Create → Upload video, set **Unlisted**, copy the link into `submission-draft.md` and script §7.

## Step 3 — fill the form (human at the keyboard; agent can paste only with a granted browser)

1. Go to <https://promptwaves.devfolio.co/> → **Submit** / **Projects → Submit project** (the exact label is a GAP until reveal; if no submit control is visible, refresh after 12:30Z and check the Devfolio dashboard, then email `events@jsmynlabs.in`).
2. Re-read the logged-in account name. Stop if it is not yours.
3. Paste the values from `docs/gates/submission-draft.md` verbatim; paste the verified unlisted video URL into the demo field.
4. Keep the reuse-disclosure paragraph — the Devfolio Code of Conduct requires disclosure of prior/reused code.
5. Use **Save draft** if the platform offers it. Review the rendered preview for broken links.

## Step 4 — final Submit (yours alone)

Press **Submit** yourself after reading the preview. The agent never presses it. After submission, copy the confirmation URL and save a screenshot; add both to `docs/gates/2026-11-28-gate-ledger.md` row G9 and commit/push.

## Fallbacks and hard stops

- **No submit button yet:** expected before reveal. Wait for 2026-12-09T12:30Z; do not submit to a different event.
- **Logged out / wrong account:** stop; log in as the registered account yourself. The agent will not switch accounts.
- **Form field mismatch:** stop and record the actual field list in the ledger; update the draft instead of guessing.
- **CAPTCHA / email OTP:** with a granted browser and inbox these are handled inline inside a consented gate; no code is asked back to you unless it arrives on a channel with no granted access.
- **Video URL missing:** do not submit. Resolve demo-studio's upload gate first; the draft's `TBD-post-build` marker is deliberately non-empty.
- **Never involved:** Devpost; mainnet funds; your main wallet; KYC; payment details.

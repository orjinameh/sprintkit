# Exact submission steps — promptwaves (Devfolio)

Verified vs unverified is labelled deliberately. No Devpost source, URL or suggestion appears here. All times UTC unless stated.

## Sources

- Event facts: `docs/resources/2026-11-28-promptwaves/event.md` and microsite pages fetched 2026-11-28.
- Platform flow: Devfolio Guide, **Project Submission** — <https://guide.devfolio.co/docs/guide/participating-in-hackathons/project-submission> (fetched 2026-11-28).
- Video/judging rules: Devfolio Guide, **Judging** — <https://guide.devfolio.co/docs/guide/participating-in-hackathons/judging-1> (fetched 2026-11-28). The guide itself warns organizers may set their own criteria; promptwaves has published none.

## Dates (verified)

- Registration closes **2026-12-08T18:29Z**.
- Challenge reveal / event start **2026-12-09T12:30Z** (Asia/Calcutta, +05:30).
- Event ends / hard build deadline **2026-12-10T14:30Z**.
- Team size **1–5**, registration free ("Nada").

## Step 0 — before Dec 8 (human, ~3 minutes)

1. Open <https://promptwaves.devfolio.co/> in your browser, logged into **your** Devfolio account.
2. Confirm the account shown in the header is yours. If the button says **Register**, complete the flow; if it says registered/continue, stop — already registered. Record which state you saw.
3. Confirm the team roster. Solo is allowed; if you add teammates, note that **only the team admin can submit**.
4. Do not create a new Devfolio account unless you intend to submit from it — the final form must be filled from the account you registered with.

**Agent status:** cannot do this here — no browser tool and no logged-in session exist in this environment. No login was attempted and no credential was handled.

## Step 1 — at reveal (automation already armed)

Two active automations handle the reveal:

- **2026-12-09T12:35Z** — `aut_223a47c52001QLDhzuY5C4q567` runs `npm run fetch:challenge -- --require-reveal`, quotes the verbatim problem from Devfolio's live GraphQL `hackathons` route and microsite, re-points the Provenance Seal module to it (keeping the motion and observed-proof mechanism where the challenge allows), **updates the existing paste sheet**, then runs `npm test && npm run build` and pushes to `orjinameh/sprintkit`.
- **2026-12-09T15:00Z** — `aut_223a4953f001SKKm1uOJn65dar` reconciles that paste sheet with the final code, re-verifies both live URLs, records the result in the gate ledger and pushes.
- **2026-12-09T15:30Z** — `aut_223a5eb64001KPytEIwGMccx6i` re-records the demo against the reshaped app (new script, real browser captures, narration, render and QC). It does not upload and does not resolve the video URL.

Check the repo for a new green commit and read `docs/resources/2026-12-09-promptwaves/challenge.md` before submitting. If either automation stalls, run `npm run fetch:challenge` yourself and quote the fresh candidate before any rewrite.

Devfolio's general judging guide says projects should start when the event begins and that version control is required; a single-commit or suspicious repo may be disqualified. **Do not submit the pre-reveal wording unchanged** — verify the final `submission-draft.md` answers the revealed challenge (see also its reuse disclosure).

## Step 2 — finish the video (human watch gate, then upload)

Devfolio's verified demo-video rules: **2–4 minutes**, 1080p, no music, voice narration allowed if clear, uploaded via the Hacker Dashboard. This script is 3:10, music off — inside the window.

1. Watch the **reveal-era** cut at `demo/out/final.mp4` — the 2026-12-09 automation overwrites the pre-reveal cut. QC notes are in the current demo script §6 and `demo/qc/report.json`. If the automation has not fired yet, do not upload the older cut.
2. If acceptable, say so explicitly; that is the upload consent. The agent then uploads to **your** logged-in YouTube account as **unlisted** — it must re-read the logged-in account name first and stop on mismatch. A logged-out fetch of the resulting URL must render before the URL is pasted anywhere.
3. If you prefer to upload yourself: YouTube Studio → Create → Upload video → **Unlisted**; copy the link into `submission-draft.md` and script §7.

## Step 3 — fill the form (human at the keyboard; agent can paste only with a granted browser)

Verified flow (Devfolio guide, not event-specific):

1. Go to <https://promptwaves.devfolio.co/> → your **Hackathon Dashboard**.
2. Re-read the logged-in account name. Stop if it is not yours.
3. Click **Add Project**. The editor is WYSIWYG with live preview.
4. Fill the verified field set: **Project Name**, **Tagline**, **Problem it solves**, **Challenges you ran into**, **Technologies used**, **Links** (GitHub + hosted site), **Video Demo** (the unlisted URL), **Screenshots** (first image becomes the cover — use a frame from `demo/qc/scene_S3.jpg` or a crisp app screenshot).
5. Paste the prepared values from `docs/gates/submission-draft.md`. Keep the reuse-disclosure paragraph — Devfolio's Code of Conduct and judging guide both require honesty about prior work.
6. Save. The dashboard shows status **`In Draft`**. Use **Edit project** to revisit before the deadline.

## Step 4 — final Publish (yours alone)

Press **Publish Project** yourself after reading the preview. That makes the project `Submitted` and publicly visible on the hackathon page instantly. The agent never presses it. Copy the confirmation URL and save a screenshot; add both to `docs/gates/2026-11-28-gate-ledger.md` row G9 and commit/push.

## Fallbacks and hard stops

- **No Add Project yet:** expected before reveal. Wait for 2026-12-09T12:30Z; do not submit to a different event.
- **Logged out / wrong account:** stop; log in as the registered account yourself. The agent will not switch accounts.
- **Form field mismatch:** stop and record the actual field list in the ledger; update the draft instead of guessing.
- **CAPTCHA / email OTP:** with a granted browser and inbox these are handled inline inside a consented gate; no code is asked back to you unless it arrives on a channel with no granted access.
- **Video URL missing:** do not submit. Resolve demo-studio's upload gate first; the draft's `TBD-post-build` marker is deliberately non-empty.
- **Never involved:** Devpost; mainnet funds; your main wallet; KYC; payment details.

inputs_seen: references/research-roles/strategist.md, idea-forge/SKILL.md (Steps 2-4), references/design-motion.md, 00-inputs.md, 01-event-intel.md, 02-opportunities.md

# P8 Winner research — promptwaves (2026-11-28)

## Research bound and honest limitation
- **12 queries run, then stopped.** Web tool available; the `websearch` integration returned "No search results found" on 11 of them. One direct search-page fetch returned result snippets only.
- **No named winner of promptwaves, no named winner of a comparable 24-hour Devfolio sprint, and no verbatim judge quote was verified this run.** I did not fetch the snippet-result pages (bound reached) and therefore name **no** project, team, prize amount or quote from them. Nothing here is fabricated.
- No Devpost sources used (hard constraint). No resource pack existed at `docs/resources/2026-11-28-promptwaves/`.
- Grades: **E3** = primary fetched this run (URL + retrieved date 2026-11-28); **E2** = secondary/reported snippet with URL; **E1** = recalled/unverified, never presented as fact.

---

## 1. promptwaves itself: no past editions exposed
| Finding | Evidence |
|---|---|
| Microsite presents a single upcoming event: "24 hours. one challenge!", "an online 24-hour hackathon sprint.", "Runs from Dec 9 - 10, 2026", "Happening Online". | E3 — `https://promptwaves.devfolio.co/`, fetched 2026-11-28 |
| "No pre-released problem statements. No days spent preparing for a challenge you already know. Just one announcement, 24 hours on the clock, and a whole lot of building." | E3 — same URL, fetched 2026-11-28 |
| Hacker reviews block reads verbatim "0/ 5 — No reviews for this rating yet." No prior winner list is present. | E3 — same URL, fetched 2026-11-28 |
| Exactly one prize: "₹40,000 (Open): promptwaves"; no per-track split. | E3 — `https://promptwaves.devfolio.co/prizes`, fetched 2026-11-28 |
| No published judging rubric, no tracks, no sponsor SDKs. Organiser text names `jsmyn.labs`; audience includes "AI enthusiasts". | E3 — microsite fetched 2026-11-28; also `01-event-intel.md` GAP section |
| 233 registrations at capture time (event intelligence, same run). | E3 — Devfolio GraphQL, recorded in `01-event-intel.md`, fetched 2026-11-28 |

**Verdict:** promptwaves exposes **no past edition and no winners on its own microsite (E3)**. This document therefore studies the **nearest comparable events** — Devfolio's hackathon ecosystem and prompt/AI-themed sprints — and says so explicitly.

## 2. Nearest comparable evidence (E2 snippets; primary pages NOT fetched)

| Source (URL) | What the retrieved snippet says | Grade |
|---|---|---|
| `https://reskilll.com/blogs/hackathon-ideas-that-won-2026-judges-actually-pick-examples/` | "Winning hackathon ideas in 2026 share three traits — they solve a specific problem for a specific user, they use AI as a multiplier (not the entire product), and they have a demo that works on the first try." Snippet also says judges are tired of "AI chatbot for X" (generic…). | E2 — snippet returned 2026-11-28 |
| `https://starfieldlabs.ai/ai-articles/winning-hackathon-projects` | "Winning hackathon projects usually do one thing well, solve a clear problem, work live and are presented clearly." Page described as real past winners of (formerly LabLab AI) hackathons with the judging criteria they were scored on. Individual winner names were **not** in the retrieved snippet. | E2 — snippet returned 2026-11-28 |
| `https://tensorhack.com/winners/devfolio` | "102 winning devfolio hackathon projects: the idea, the team, the prize and the code, linked to each source and refreshed daily." Existence of an indexed Devfolio winner corpus only — **no project named here**. | E2 — snippet returned 2026-11-28 |
| `https://devfolio.co/blog/meet-the-champions/` | Winners are marked per prize on the submissions page after a hackathon ends. | E2 — snippet returned 2026-11-28 |
| `https://guide.devfolio.co/docs/guide/wrapping-up-the-hackathon/announcing-hackathon-winners` | Organizers add winning teams/projects under the Prizes tab from the dashboard. | E2 — snippet returned 2026-11-28 |
| `https://devfolio.co/hackathons/past` | A past-hackathons index exists. | E2 — snippet returned 2026-11-28 |
| `https://www.youtube.com/@devfolioco/videos` | Devfolio's video channel exists; snippet only. No winner video verified. | E2 — snippet returned 2026-11-28 |

## 3. What judges praised / what separated winners from also-rans
- **E2-supported:** a specific problem for a specific user, AI used as a multiplier rather than the whole product, a demo that works on the first try, one thing done well, clear presentation (`https://reskilll.com/...` and `https://starfieldlabs.ai/...`, snippets returned 2026-11-28).
- **E1 (unverified, do not state as fact):** that winners on Devfolio-style sprints are repeatedly praised for standout visuals, interaction design or an instantly relatable problem. **No named winner was verified this run as having won on visuals or interaction design.** Treat this as hypothesis only.
- **E2 kit doctrine (design constraint, not history):** design is a P0 gate — a named motion set piece, interaction depth and a relatable human moment are required; a static form/dashboard is out. `https://github.com/openai/build-systems` → `references/design-motion.md` (via `02-opportunities.md` O-010/O-016, fetched 2026-11-28 in-campaign).
- **Judge fatigue signal (E2, same reskilll snippet):** generic "AI chatbot for X" submissions are described as something judges are tired of seeing.

## 4. Sponsor technologies winners actually used
**No evidence (E3 GAP).** promptwaves published no sponsor tracks, SDKs or protocols (microsite + prizes page fetched 2026-11-28; `01-event-intel.md` GAP). No comparable-event winner's tech stack was retrievable inside the query bound. No claim is made. Any later claim must be re-sourced.

## 5. Memory/memorability — what can be carried forward
- The only defensible memorability mechanism from evidence is **a demo that works on the first try and presents one clear change** (E2, URLs above), reinforced by the kit's requirement for a named, retellable motion set piece (E2 doctrine). Everything more specific about "memorable winners" is E1 and is labelled as such in `03-roles/strategist.md`.

## 6. Actionable read for this campaign
1. Build a **prompt-shaped deterministic engine**/local-fixture tool rather than a chatbot: the E2 pattern says AI should be a multiplier and the demo must work first try; the event's unreleased challenge (E3) rewards re-pointability.
2. Lead with an **everyday person** in one sentence (E2 pattern + kit design floor).
3. Name a **15-second motion set piece** with a real technique and a reduced-motion fallback (E2 doctrine); this is a gate, not polish.
4. Keep it **$0 and offline-capable** — no paid API may gate the demo (E2 campaign constraint in `00-inputs.md`).
5. **Do not** claim any past promptwaves winner, judge quote, sponsor tech or prize other than the single ₹40,000 open prize on the microsite (E3).

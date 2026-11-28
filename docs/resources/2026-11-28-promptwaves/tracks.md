# promptwaves — tracks and bounties

Fetch date: **2026-11-28**. Sources: live microsite <https://promptwaves.devfolio.co/> (server-rendered `__NEXT_DATA__`) and live GraphQL POST <https://api.devfolio.co/v1/graphql>.

## Result: NO TRACKS OR BOUNTIES ARE PUBLISHED

Do not invent tracks. The live payloads say so explicitly:

- GraphQL microsite `tracks: []` (the `desc` payload), `judges: []`, `sponsor_tiers: []`, `hackathon_partnership: null`.
- `prizeDetails[0].tracks: []` and prize record `"track_uuid": null`, `"sponsors": []`, `"type": "organizer"`.
- `themes: [{"theme": {"name": "No Restrictions"}}]` — the only published theme label.
- `hasProjects: false` — no projects/winners published yet.
- Description: "No pre-released problem statements. No days spent preparing for a challenge you already know. Just one announcement, 24 hours on the clock, and a whole lot of building."

## What IS known about the challenge

| Fact | Verbatim source value | Source |
|---|---|---|
| Number of challenges | `"24 hours. one challenge!"` | microsite tagline + GraphQL `tagline` |
| Problem statement timing | "When the clock starts, the problem statement drops, teams get to work, and the race to build something brilliant begins." | GraphQL `desc` |
| Pre-release | "No pre-released problem statements." | GraphQL `desc` |
| Theme label | `"No Restrictions"` | GraphQL `themes[0].theme.name` |
| Format | `"an online 24-hour hackathon sprint."`, `"is_online": true` | GraphQL `desc`, GraphQL field |
| Start | `"2026-12-09T12:30:00+00:00"` (`"timezone": "Asia/Calcutta"`) | GraphQL |
| End | `"2026-12-10T14:30:00+00:00"` | GraphQL |
| Team size | "Team size 1 - 5" (rendered FAQ); GraphQL `team_min: 1` in `__NEXT_DATA__` | microsite |
| Prize | `₹40,000 in cash prizes`, `Free domain names`, `Additional goodies and in-kind rewards` | GraphQL `desc`; prize record `amount: 40000`, `currency: "INR"`, `quantity: 3` |

## Qualifying bar / required tech (for any future track)

- **GAP:** no minimum integration, deployment, sponsor SDK, required tech stack, or track-specific qualifying bar has been published. Nothing to target yet — the single challenge drops at the event start.
- The only published rule link is the Devfolio-wide Code of Conduct (<https://devfolio.co/code-of-conduct>), fetched live 2026-11-28.
- No sponsor bounties, testnet/mainnet rules, or contract/package addresses exist for this event (`sponsor_tiers: []`, `prizes[0].sponsors: []`).

## Re-check trigger

Re-fetch the microsite and GraphQL after **2026-12-09T12:30:00+00:00** (18:00 IST): the one problem statement, any judging criteria, and any track details are expected to appear then. Until then, treat every track-specific claim as a GAP.

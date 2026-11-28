# promptwaves — event essentials (verbatim extraction)

Fetch date: **2026-11-28**. Event microsite: <https://promptwaves.devfolio.co/>. Live server-rendered HTML (HTTP 200, 122679 bytes) plus live GraphQL POST to <https://api.devfolio.co/v1/graphql> (HTTP 200). Every load-bearing number below is quoted exactly as returned; derived conversions are labelled `derived`.

> **GAP — published judging criteria and weights: NONE FOUND.** The live HTML contains zero occurrences of "judging" or "criteria"; the GraphQL microsite payload contains no rubric field. The problem statement is unreleased until the event starts on 2026-12-09. Do not invent criteria.

## 1. Event record — verbatim from GraphQL `hackathons(where: {slug: {_eq: "promptwaves"}})`

Fetched 2026-11-28, POST `https://api.devfolio.co/v1/graphql` with `Content-Type: application/json`, `Origin: https://devfolio.co`, `Referer: https://devfolio.co/`:

```json
{
  "uuid": "65d42f71b14f4e4b810d3eac1e14ac5a",
  "name": "promptwaves",
  "slug": "promptwaves",
  "tagline": "24 hours. one challenge!",
  "starts_at": "2026-12-09T12:30:00+00:00",
  "ends_at": "2026-12-10T14:30:00+00:00",
  "is_online": true,
  "timezone": "Asia/Calcutta",
  "participants_count": 235,
  "settings": {
    "reg_starts_at": "2026-11-21T18:30:00+00:00",
    "reg_ends_at": "2026-12-08T18:29:00+00:00",
    "coc_url": "https://devfolio.co/code-of-conduct",
    "contact_email": "events@jsmynlabs.in",
    "external_apply_url": null
  },
  "themes": [
    {
      "theme": {
        "name": "No Restrictions"
      }
    }
  ],
  "prizes": [
    {
      "uuid": "20befa30519c4b31b443c18f6b5efe7f",
      "name": "promptwaves",
      "amount": 40000.0,
      "currency": "INR",
      "quantity": 3,
      "desc": "Cash Prize"
    }
  ]
}
```

`desc` is a long Markdown field; it is quoted verbatim in section 2. The same query also returned `apply_mode: "both"`, `tracks: []`, `judges: []`, `city: null`, `country: null`, `location: null` in the microsite's embedded `__NEXT_DATA__` payload (same URL, same fetch date).

### Exact times

| Field | Verbatim value | Derived (Asia/Calcutta, UTC+05:30) |
|---|---|---|
| `starts_at` | `"2026-12-09T12:30:00+00:00"` | 2026-12-09 18:00 IST |
| `ends_at` | `"2026-12-10T14:30:00+00:00"` | 2026-12-10 20:00 IST |
| `reg_starts_at` | `"2026-11-21T18:30:00+00:00"` | 2026-11-22 00:00 IST |
| `reg_ends_at` | `"2026-12-08T18:29:00+00:00"` | 2026-12-08 23:59 IST |
| `timezone` | `"Asia/Calcutta"` | — |

**Observation, not a correction:** the tagline says "24 hours. one challenge!" but the two stored timestamps span 26 hours UTC (12:30 UTC 2026-12-09 → 14:30 UTC 2026-12-10). Both are quoted as-is; do not round or silently "fix" either.

**Registration count:** campaign kickoff said 233 registered; live GraphQL on 2026-11-28 returns `"participants_count": 235`. The live value is the fresh fact; the kickoff number is a stale snapshot.

## 2. Description — verbatim `desc` field (microsite + GraphQL, identical)

```text
# **promptwaves**
**an online 24-hour hackathon sprint.**

No pre-released problem statements. No days spent preparing for a challenge you already know. Just one announcement, 24 hours on the clock, and a whole lot of building.

Welcome to **promptwaves**, a 24-hour hackathon where the challenge is kept under wraps until the very last moment. When the clock starts, the problem statement drops, teams get to work, and the race to build something brilliant begins.

**Join our Whatsapp group:**
[https://chat.whatsapp.com/BqXF7SpUlki1yiSC1glpP3](https://chat.whatsapp.com/BqXF7SpUlki1yiSC1glpP3)

# **The Stakes Are Real:**
We're putting **₹40,000 in cash prizes** up for grabs, along with free domain names and a bunch of additional in-kind rewards.

Not just bragging rights. Something worth building for:

-> ₹40,000 in cash prizes
-> Free domain names
-> Additional goodies and in-kind rewards

# **Who's This For?**
Developers, designers, students, AI enthusiasts, makers, and anyone who enjoys turning ideas into actual products.

You don't need to have everything figured out before you arrive. You need curiosity, a willingness to experiment, and the drive to make something happen.

**jsmyn.labs**
```

## 3. Other verbatim microsite strings (rendered HTML, fetch 2026-11-28)

- `24 hours. one challenge!` (tagline, also in `<meta name="description">`)
- `Runs from Dec 9 - 10, 2026`
- `Happening Online`
- `Rules` / `Follow the Code of Conduct .` — link: `https://devfolio.co/code-of-conduct`
- `FAQs` → `Team size 1 - 5` · `Registration costs?` → `Nada.`
- `Got more questions? Reach out to events@jsmynlabs.in`
- `₹40,000 Available in Prizes`
- WhatsApp group link: `https://chat.whatsapp.com/BqXF7SpUlki1yiSC1glpP3` (quoted from microsite; not fetched — social group is gated, no login attempted)

The Code of Conduct page itself was fetched live (WebFetch, 2026-11-28) and includes the rule `No plagiarism or re-using of past work`: "We encourage you to submit projects only prepared in the duration of the hackathon. However, if you decide to submit projects consisting of re-used code, or re-submit a project that you have already submitted previously to any other hackathon, you are to disclose such previous use and its extent with the submission." It also states "You will own any developments made by you" and lists consequences up to expulsion/blocking/reporting to law enforcement. No event-specific rules page exists; only the Devfolio-wide CoC link above.

## 4. Prize records — verbatim

From GraphQL `prizes` (see section 1): `{"uuid": "20befa30519c4b31b443c18f6b5efe7f", "name": "promptwaves", "amount": 40000.0, "currency": "INR", "quantity": 3, "desc": "Cash Prize"}`.

From the live microsite `__NEXT_DATA__` → `props.pageProps` (fetch 2026-11-28), integer form:

```json
{
  "aggregatePrizeValue": 40000,
  "aggregatePrizeCurrency": "INR",
  "prizeDetails": [
    {
      "uuid": "organizer",
      "name": "promptwaves",
      "logo": "https://assets.devfolio.co/hackathons/65d42f71b14f4e4b810d3eac1e14ac5a/assets/favicon/206.png",
      "desc": null,
      "type": "organizer",
      "tracks": [],
      "prizes": [
        {
          "uuid": "20befa30519c4b31b443c18f6b5efe7f",
          "name": "promptwaves",
          "amount": 40000,
          "currency": "INR",
          "quantity": 3,
          "desc": "Cash Prize",
          "track_uuid": null,
          "sponsors": [],
          "hasWinners": false
        }
      ],
      "totalPrizeAmount": 40000,
      "totalPrizeCurrency": "INR"
    }
  ],
  "hasProjects": false,
  "judges": []
}
```

The `₹40,000` figure is a single **organizer-level** prize record (`type: "organizer"`, `tracks: []`, `track_uuid: null`, `quantity: 3`). No per-track or sponsor prizes are published. Free domain names and "Additional goodies and in-kind rewards" appear only as prose in `desc`; no value, vendor, or redemption terms are published — **GAP**.

## 5. What is still unknown (do not fill in)

- **GAP:** published judging criteria, weights, rubric, evaluation method — none found anywhere in the live page or GraphQL payload.
- **GAP:** problem statement / theme detail — deliberately unreleased until 2026-12-09 ("No pre-released problem statements").
- **GAP:** submission format requirements, demo length, repo rules beyond the Devfolio-wide Code of Conduct.
- **GAP:** exact value and provider of the "free domain names" and other in-kind rewards.
- **GAP:** sponsor list (`sponsor_tiers: []`) and sponsors' SDKs — none.

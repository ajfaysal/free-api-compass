# Test results — Free API Compass (AWS Amplify Your Ideas)

Tested 2026-12-10 ~11:43–11:55 UTC, live app via `npm run dev` (port 3300),
public key-free endpoints, no API key anywhere. All figures below are the
real API responses at that time; prices/latencies move, so later runs will
differ. Raw JSON of the full checks saved in this folder
(`test-check-all-first-run.json`, `test-check-all.json`).

## Build

`npm run build` — passes, 5 routes: `/`, `/api/health`, `/api/catalog`,
`/api/check`, `/_not-found`. First Load JS 93.9 kB.

## `GET /api/health`

`{status: "ok", service: "free-api-compass", mode: "public — no API keys used anywhere"}` — 200.

## `GET /api/catalog`

200, `count: 24` — 24 APIs across 5 categories, all "No key" auth.

## `POST /api/check` — full check, 3 runs

| Run | Time (UTC) | Up | Slow | Down |
| --- | --- | --- | --- | --- |
| 1 | 11:46 | 20 | 0 | 4 |
| 2 | 11:47 | 23 | 0 | 1 |
| 3 | 11:54 | 23 | 1 | 0 |

Run 3 (final): **24/24 answered, 23 live, 1 slow (GitHub, 3,665 ms — transient
proxy latency), 0 down.** Full check took ~11 s for all 24 APIs.
Example latencies (run 3): CoinGecko 577 ms, Kraken 541 ms, Open-Meteo
945 ms, JSONPlaceholder 476 ms, DummyJSON 432 ms, PokeAPI 628 ms.

## Error handling

- Unknown ids `{"ids":["not-a-real-api"]}` → **400** `{"error":"No known API ids supplied."}`
- Malformed JSON body → falls back to checking all 24 (200) — by design, the
  route treats an unreadable body as "check everything".
- Empty `tokens`-style misuse is not applicable; the route only accepts ids.

## Bugs found and fixed during testing

1. **NASA APOD 503 (removed, not patched over).** The first catalogue draft
   included NASA APOD with the public `DEMO_KEY`. The health check returned
   HTTP 503 repeatedly; direct curl confirmed it (the shared demo key is
   throttled internet-wide). The entry was **removed and replaced with Open
   Trivia DB** (`opentdb.com/api.php?amount=1`, answered in 924 ms). This is
   the health checker doing its job — see ARTICLE.md.
2. **GitHub 403 (rate limit, shared IP).** `api.github.com/users/ajfaysal`
   returned 403 "API rate limit exceeded for 104.29.193.195" — the 60/hr
   unauthenticated quota was already exhausted on this shared egress IP.
   Fixed by switching the health URL to `https://api.github.com/rate_limit`,
   which returns 200 and does not count against the quota. Documented in the
   README as an honest limit of the unauthenticated tier.
3. **Bored API moved hosts.** `bored-api.appbrewery.com/api/activity`
   returned 404; the original `www.boredapi.com/api/activity` returns 200.
   Health URL switched back to the working host.
4. **ip-api transient timeouts.** `http://ip-api.com/json/8.8.8.8` timed out
   twice at the 8 s limit through the server (direct curl answered in 0.57 s),
   then answered in 408 ms on retest. No code change — recorded here as
   evidence that a single failed ping is not proof an API is dead, which is
   why the UI shows the error text and the check can simply be re-run.

## UI verification (screenshots, viewed)

- `01-dashboard.png` — 24 APIs, search, category pills, calculator
  (CoinGecko, 5,000 calls/mo = "Fits the free tier — 50% of the free limit. $0.").
- `02-live-check.png` — after "Check all APIs live": "24 live · 0 slow ·
  0 down", cards show "● Live · 602 ms" (CoinGecko), "● Live · 680 ms"
  (Kraken), "● Live · 888 ms" (ExchangeRate-API).
- `03-compare.png` — shortlist compare table (CoinGecko vs ExchangeRate-API)
  with free tier, auth, rate limit and live status.

## What was NOT tested

- Amplify deployment itself (needs the owner's AWS account — see
  SUBMISSION.md). `amplify.yml` is provided and the production build passes,
  but the live Amplify URL does not exist yet.
- The AWS Agent Toolkit / Amplify skill installation proof (needs the owner's
  machine and AWS account — see `docs/AMPLIFY_SKILL.md`).
- Behaviour under heavy traffic or paid-tier limits (no paid tier exists in
  this app).

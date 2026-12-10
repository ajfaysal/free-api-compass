# Free API Compass

**Find free APIs that are actually alive.** A live health-checked directory of free APIs for builders on a $0 budget.

Built for the **AWS Amplify Your Ideas** hackathon (AWS Builder Center), category **#workplace-efficiency** — it helps developers and small teams get more done by finding the right free API in minutes instead of reading docs for hours.

![Dashboard](public/screenshots/01-dashboard.png)
![Live check — 24 live](public/screenshots/02-live-check.png)
![Compare shortlist](public/screenshots/03-compare.png)

## The problem

Every "free API" list on the internet is a graveyard. Half the entries need a credit card, a third died months ago, and the free-tier limits are quoted from a blog post written in 2023. A builder in Bangladesh on a $0 budget — like me — cannot afford to discover that after an afternoon of work.

Free API Compass fixes the trust problem instead of adding another list:

1. **Live health check** — one click pings all 24 APIs from the server and shows Live / Slow / Down with real latency in milliseconds. A green badge means the API answered *just now*.
2. **Honest free tiers** — every limit is quoted from the provider's public docs (December 2026), with a docs link on every card. Nothing is presented as a guarantee.
3. **Shortlist compare** — save up to 4 APIs and compare free tier, auth, rate limit and live status side by side.
4. **Free-tier calculator** — pick an API and your monthly call volume; it tells you whether you fit the free tier or need a different plan.

## What it does

- **24 free APIs** across 5 categories: Crypto & Finance, Weather & Geo, AI & Data, Dev Tools, Fun & Content. All usable with **no API key** (the catalogue contains zero key-gated APIs).
- **Search + filters** — full-text search, category pills, "No key required only".
- **Live check** — `POST /api/check` fetches each provider's real public endpoint server-side with an 8-second timeout, in batches of 6. Failures are reported as Down with the reason — never replaced with a guess.
- **Example requests** — every card shows a real example request and response shape.
- **No accounts, no keys, no tracking** — the shortlist lives in the browser's localStorage only.

## Tech

- **Next.js 14** (App Router) + React 18 + TypeScript + Tailwind CSS
- **Deployed on AWS Amplify** (free tier) — see `amplify.yml`
- **No database, no paid services, no API keys anywhere in the code**

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build — 5 routes, verified passing
```

No environment variables are needed. `.env.example` is a placeholder that says so.

## API routes

| Route | What it does |
| --- | --- |
| `GET /api/health` | Service status, no keys used |
| `GET /api/catalog` | The full 24-API catalogue as JSON |
| `POST /api/check` | Live health check. Body `{ "ids": [...] }` or `{}` for all. Returns per-API status, HTTP code, latency, error |

## Cost to run

**$0.** Amplify free tier covers this app: 1,000 build minutes/month, 15 GB served/month, 5 GB stored/month. The app makes no paid calls — every health check hits public, key-free endpoints, and the catalogue is static data. If traffic ever exceeded the free tier, the first cost would be Amplify's pay-as-you-go hosting, not any API bill.

## Test results

See [`docs/TEST_RESULTS.md`](docs/TEST_RESULTS.md) — live test run 2026-12-10: build passes, 24/24 APIs answered (23 live, 1 slow on that run), error handling verified (400 on unknown ids, full check on bad JSON).

## Honest limits

- A green badge means the API answered at check time. Free APIs go down, get rate-limited, and change their terms — **always verify the limit in the docs before you build on it**.
- GitHub's unauthenticated tier is 60 requests/hour per IP; on a shared network that can already be exhausted, so the health check pings `/rate_limit` (which does not count against the quota) instead of a user profile.
- NASA APOD was in the first catalogue draft and was **removed** after the health check caught it returning HTTP 503 on the shared public DEMO_KEY — the checker doing its job. It was replaced by Open Trivia DB. See `docs/TEST_RESULTS.md`.

## Submission

- Hackathon: AWS Amplify Your Ideas — https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas
- Deadline: **15 January 2027, 11:59 PM PT** (16 January 2027, 07:59 UTC)
- Category: **#workplace-efficiency**
- Demo video: `demo-video.mp4` (under 3 minutes) — see `DEMO_SCRIPT.md`
- Article: [`ARTICLE.md`](ARTICLE.md) (500+ words)
- Submission checklist: [`SUBMISSION.md`](SUBMISSION.md)

## Author

MD Faysal Howlader ([@0xFaysalAI](https://x.com/0xFaysalAI)) — Bangladesh. GitHub: [ajfaysal](https://github.com/ajfaysal).

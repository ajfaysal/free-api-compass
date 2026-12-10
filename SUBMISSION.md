# Submission package — Free API Compass (AWS Amplify Your Ideas)

**Status: NOT submitted.** App built, tested and filmed; submission needs the
human steps below.

## Hackathon (re-verified 2026-12-10)

- Official page: https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas
- **Deadline: 15 January 2027, 11:59 PM PT (16 January 2027, 07:59 UTC)**
- **Prizes: $100,000 cash + $50,000 AWS credits, 10 winners** — 5 category
  champions $15,000 cash + $5,000 credits, 5 runners-up $5,000 cash + $5,000
  credits (2 per category). Winners announced week of 22 February 2027.
- Judging: Gate 1 AI + human scoring (top 100 semi-finalists) → Gate 2 AWS
  experts (50 finalists) → finalist revisions (1 week) → Gate 3 (10 winners).
  Scoring 25% each: technical innovation, craft/execution, usefulness/impact,
  creativity/storytelling.
- Submission-only, no interview found in the rules.

## Eligibility check (2026-12-10)

- 18+ with a Builder Center profile; Amazon/AWS employees excluded.
- The official page says "some countries … can't enter — see Rules for the
  full list of exclusions", but the Rules tab's exclusion list was **not
  retrievable by text fetch** (the tab renders the same overview text).
- Every other source checked names only the standard exclusion set — Brazil,
  Quebec, Russia, Crimea, Cuba, Iran, North Korea, Syria and sanctioned
  jurisdictions. **Bangladesh is not named as excluded in any source checked.**
- ⚠️ This is NOT a guarantee. **Re-verify the full Rules at registration
  time** (on builder.aws.com, logged in) before spending the Amplify deploy
  effort. If Bangladesh appears in the exclusion list there, do not submit.

## What was built

**Free API Compass** — a live health-checked directory of 24 free APIs for
builders on a $0 budget. Category: **#workplace-efficiency**.
Folder: `~/workspace/hackathons/aws-amplify/`, local git commit (see below).

- Next.js 14 + TypeScript + Tailwind; 5 routes; `npm run build` passes.
- Live server-side health check (`POST /api/check`), shortlist compare (up
  to 4), free-tier calculator, search + category filters.
- 24 APIs, all no-key. No API keys, no database, no paid services.
- Tests: live run 2026-12-10 — full check 24/24 answered (23 live, 1 slow,
  0 down on the final run); 3 real bugs found and fixed (NASA APOD 503 →
  removed; GitHub 403 → `/rate_limit` health endpoint; Bored API moved
  hosts). Full details in `docs/TEST_RESULTS.md`.
- Screenshots: 3 real 1920×1080 shots in `public/screenshots/` (viewed).
- Demo video: `demo-video.mp4`, ~90 s, Helio male voice, captions burned in
  (see `DEMO_SCRIPT.md`).
- Article: `ARTICLE.md`, **1,293 words** (requirement: 500+), covering
  overview, problem, aha moment, tip/resource, lessons, and cost to run ($0).
- `amplify.yml` build spec included for one-click Amplify deploy.

## Originality note (important)

The rules require **original work — an app that has not been published
before**. This app is NEW: it was built from scratch for this hackathon. It
reuses only engineering patterns (a fetch-with-timeout helper, the Next.js
project skeleton) from the author's earlier Long Tail Lens / Capital Lens
projects — not their product, code, or data. Do not describe it as a re-skin
of those projects.

## Human steps remaining (in order)

1. **Create the GitHub repo** `ajfaysal/free-api-compass` on github.com, then
   push the local commit. (The GitHub App integration cannot create repos —
   returns 403.)
2. **Verify eligibility** in the full Rules on builder.aws.com (see above).
   If Bangladesh is excluded, stop — do not submit.
3. **Install the Amplify skill in the AWS Agent Toolkit** and capture the
   proof screenshot — see `docs/AMPLIFY_SKILL.md`. (~10 min)
4. **Deploy on Amplify free tier** from the GitHub repo (Amplify Console →
   Host web app → Next.js - SSR; `amplify.yml` is detected automatically).
   Copy the public Amplify URL.
5. **Upload the demo video** (under 3 min) and **publish the article**
   (ARTICLE.md) wherever the submission form asks for them.
6. **Submit on Builder Center** with category tag **#workplace-efficiency**,
   before 15 Jan 2027 11:59 PM PT, with: live Amplify URL, GitHub repo link,
   demo video, article, Amplify-skill proof.

## Suggested submission answers

- **One-line pitch:** "A directory of free APIs that checks itself — live health pings, honest free tiers, and a calculator that tells $0-budget builders whether an API fits before they build on it."
- **Category tag:** `#workplace-efficiency`
- **Why it matters:** Solo builders and students on a $0 budget lose hours to dead or paywalled "free" APIs; this tool verifies liveness live and quotes free-tier limits from the docs, with sources on every card.
- **What it costs to run:** $0 on the Amplify free tier; no paid calls, no keys, no database.

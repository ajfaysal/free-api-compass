# Demo Video Script — Free API Compass

**Target length:** ≤ 3:00 (final video ~90 seconds)
**Format:** Real screenshots of the live app at `http://localhost:3300`, slow zoom, with voiceover (Helio male voice, TTS) and on-screen captions.
**Hackathon:** AWS Amplify Your Ideas (AWS Builder Center), category **#workplace-efficiency**

> The video is assembled from real screenshots of the live app (see
> `public/screenshots/`), not a continuous screen recording — the numbers
> shown are the real live health-check figures from the 2026-12-10 test run
> (24 APIs checked, 24 live on the screenshot run; CoinGecko 602 ms, Kraken
> 680 ms). Do not narrate fixed latencies as if they were current —
> latencies move. The narration says the check is live, not that any
> specific API will always answer.

---

## 0:00–0:16 — Intro / the problem

**On screen:** Title card, then dashboard screenshot (`01-dashboard.png`).

**Narration (~15 s):**
> "Every list of free APIs is a graveyard. Half of them need a credit card, a third of them died months ago, and you only find out after an afternoon of work. This is Free API Compass — a directory of free APIs that checks itself."

## 0:16–0:38 — The live check

**On screen:** Live-check screenshot (`02-live-check.png`).

**Narration (~21 s):**
> "Here it is, live. Twenty-four free APIs, and one click pings every single one from the server. Twenty-four live, zero down — CoinGecko answered in about six hundred milliseconds, Kraken in about the same. A green badge means the API answered just now, not that a blog post claimed it worked in 2023."

## 0:38–0:58 — Compare and calculator

**On screen:** Compare screenshot (`03-compare.png`).

**Narration (~19 s):**
> "You can shortlist up to four APIs and compare their free tiers side by side — free limit, auth, rate limit, and live status. And the calculator answers the real question: five thousand calls a month on CoinGecko is fifty percent of the free tier. Zero dollars."

## 0:58–1:30 — The honest part / close

**On screen:** End card.

**Narration (~30 s):**
> "The checker caught its own dead entries while I was building it. NASA's famous free API was down on its shared demo key, so it is not in the list — Open Trivia DB is, because it answered. That is the whole idea: a directory that would rather show you a red badge than a stale promise. Free API Compass — built with Next.js, deployed on the AWS Amplify free tier, and it costs zero dollars to run. Category: workplace efficiency."

---

## Build

```bash
bash video/build_video.sh   # screenshots + narration segments -> demo-video.mp4
```

Segments joined with 0.35 s silence between them (concat demuxer with a
real silence file — do NOT reuse one `anullsrc` label in filter_complex).
Captions in `video/captions.ass`, burned in with ffmpeg. Output
`demo-video.mp4` (1920×1080, H.264 + AAC); narration on its own in
`narration.mp3`.

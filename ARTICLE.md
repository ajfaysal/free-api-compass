# Free API Compass: the free-API list that checks itself

*By MD Faysal Howlader — built for the AWS Amplify Your Ideas hackathon, category #workplace-efficiency.*

## Overview

Free API Compass is a directory of free APIs that refuses to lie to you. It lists 24 genuinely free APIs — every one usable with no API key — and it pings each one live from the server, so you see what works right now instead of what a blog post claimed in 2023. You can search, filter by category, shortlist up to four APIs and compare their free tiers side by side, and run a free-tier calculator that tells you whether your monthly call volume fits the free plan or not.

## Why it matters, and the problem it solves

I build on a zero-dollar budget. I am a developer in Bangladesh, and almost every tool I use has to be free, because there is no budget to spend on it. That sounds like a small constraint until you try to build something real with it. You search for a free API, you find a listicle, you pick the one that looks right, you read the docs, you write the code — and then the API asks for a credit card, or returns a 404, or the "free tier" turns out to be a seven-day trial. An afternoon is gone, and you have nothing to show for it.

The problem is not that free APIs do not exist. They do — CoinGecko, Open-Meteo, the Open Library, GitHub's public endpoints, dozens of them, all genuinely free. The problem is trust. Every list of free APIs is a snapshot that starts rotting the day it is published. Providers change their terms, shut down endpoints, and move their docs. Nobody re-checks the list, so the next builder walks into the same trap. The cost is not money, it is time — and for a solo builder, time is the only budget that matters.

Free API Compass attacks the trust problem directly. Instead of asking you to believe a list, it checks the list every time you ask it to. One button, one live ping per API, and every card shows Live, Slow or Down with the real latency in milliseconds. A green badge means the API answered just now. A red badge means it did not, and the card tells you why — the HTTP status or the timeout — instead of hiding the failure. The free-tier limits are quoted from each provider's public documentation with a link on every card, and the app says plainly that limits change and you should verify them before you depend on them. That honesty is the whole product: a directory that would rather show you a red badge than a stale promise.

## The "aha" moment during the build

The aha moment came from the health checker itself, and it happened while I was testing. My first catalogue draft included NASA's Astronomy Picture of the Day API, which is a famous free API and looks great on any list. When I ran the first full live check, it came back HTTP 503 — down. I checked again, and it was still down. The public DEMO_KEY that every tutorial uses is shared by the entire internet, so it gets rate-limited and throttled constantly. Every list that includes it is technically correct and practically useless.

That was the moment the project stopped being a list and became a tool. I removed NASA APOD from the catalogue and replaced it with Open Trivia DB, which answered in under a second — and I kept the story in the documentation, because it is the proof that the checker works. A directory that cannot catch its own dead entries is just another listicle. The same run caught two more things: GitHub's unauthenticated tier was already exhausted on the shared network I was testing from, so I switched its health check to the rate-limit endpoint, which does not count against the quota; and the Bored API had moved hosts, so its old URL now returns 404. Three bad entries found by the tool, in one test run, before any user ever saw them. That is the value of the idea in one paragraph.

## A tip and a community resource that helped

The most useful resource was not a tutorial — it was the habit of testing against the real thing. Every API in the catalogue was verified by actually calling it, not by reading about it. If you are building anything that depends on a third-party API, do the same: write the smallest possible script that calls the endpoint, run it from the same environment your app will run in, and believe the response, not the docs page. The second thing that helped was the pattern I reused from my earlier projects, Long Tail Lens and Capital Lens: a small server-side fetch helper with a hard timeout that turns every failure into a clear, human-readable error instead of a crash. That pattern — timeout, clear error, never invent data — is the difference between a demo that works once and an app that survives contact with the real internet.

## What I learned, and what I would do differently

I learned that "free" is a spectrum, not a yes-or-no answer. Some APIs are free with no key at all. Some are free only below a rate limit. Some are free only until a shared demo key gets throttled. The catalogue now records that distinction in the open, with an auth badge and a rate-limit field on every card, because hiding it would just move the disappointment one click later. I also learned that a health check is only as honest as its timeout: an 8-second timeout with batched requests keeps the full check under fifteen seconds for all 24 APIs, which is fast enough that a user will actually press the button.

If I built it again, I would add two things. First, a scheduled re-check that stores the last known status, so the first visitor of the day does not have to wait for a full live check. Second, a community suggestion flow — a form where builders can propose an API, with the health checker automatically verifying the suggestion before it ever appears in the list. Both are on the roadmap in the README's spirit, but the current version deliberately ships the core loop first: list, check, compare, decide.

## What the app costs to run

Zero dollars. The app is deployed on the AWS Amplify free tier, which covers 1,000 build minutes a month, 15 GB served a month and 5 GB stored a month — far more than this app needs. The app makes no paid calls of any kind: every health check hits a public, key-free endpoint, the catalogue is static data, and there is no database. The shortlist is stored in the visitor's own browser, not on a server. If traffic ever grew past the free tier, the first cost would be Amplify's pay-as-you-go hosting, not an API bill — and the article would say so, because the whole point of this project is that builders on a zero-dollar budget deserve to know the true cost before they commit.

## Who it is for

The specific user I had in mind is a builder like me: a solo developer, a student, or a small team in a country where a $20-a-month API subscription is real money. For them, the difference between "free" and "free until you read the fine print" is the difference between shipping and giving up. Free API Compass is a small tool, but it protects the one resource that builder cannot buy back — their time.

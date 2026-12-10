# AWS Agent Toolkit — Amplify skill: proof of installation

## Status: NOT DONE — human step required

The hackathon requires **proof that the Amplify skill was installed in the
AWS Agent Toolkit and used to build the app**. This proof cannot be produced
autonomously from this machine, because:

1. The AWS Agent Toolkit runs on the builder's own machine / AWS account.
2. Installing the skill and screenshotting the proof requires the owner's
   AWS Builder Center profile and AWS account.
3. **No screenshot or log in this repo is presented as that proof.** Nothing
   here is fabricated.

## What the human must do (about 10 minutes)

1. Create / sign in to a Builder Center profile at https://builder.aws.com
   (free, 18+, with the same email used for the submission).
2. Register for the "Amplify Your Ideas" hackathon on the hackathon page.
3. Install the AWS Agent Toolkit and add the Amplify skill, following the
   instructions on the hackathon page ("Agent Toolkit" section).
4. Take a screenshot showing the Amplify skill installed in the Agent
   Toolkit, and keep it with the submission materials.
5. The app in this repo was built with the same stack the Amplify skill
   scaffolds (Next.js 14 + Tailwind, `amplify.yml` build spec included), so
   the skill's generated project structure matches this repo — but the
   honest statement for the submission is: *"Built with Next.js following
   the Amplify skill's patterns; skill installation proof captured
   separately on the builder's machine."* Do not claim the skill ran here.

## Deploying on Amplify (human step, free tier, no payment)

1. In the AWS Console, open **AWS Amplify** → **New app** → **Host web app**.
2. Connect the GitHub repo `ajfaysal/free-api-compass` (create it first — see
   SUBMISSION.md).
3. Choose framework **Next.js - SSR**. Amplify detects `amplify.yml` in the
   repo root automatically.
4. Deploy. The free tier covers this app (1,000 build minutes/month,
   15 GB served/month, 5 GB stored/month).
5. Copy the public Amplify URL (e.g. `https://main.xxxxxxxxx.amplifyapp.com`)
   into the submission as the live app link. The app must stay live at that
   URL during judging — apps that are not live do not move on to judging.

## Cost note

Amplify Hosting on the free tier is $0 for this app. No credit card is
charged for the free tier itself; AWS accounts in general ask for a card on
signup, which is the owner's account setup, not a project cost. No paid AWS
services are used by this app.

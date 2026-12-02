# Ask Omar

A local first version of Omar Alouche's conversational portfolio. React, TypeScript and Vinext, prepared for Sites hosting but not published. The earlier Python/PostgreSQL architecture remains a possible later expansion; this release uses server-side TypeScript and a small curated evidence collection.

## Run

Node 22.18+ required. Run `npm run dev` after dependency installation. `npm run build` creates the Cloudflare Worker build. Server keys are documented in `.env.example`; for local development use an ignored `.dev.vars`. Configure production keys as Sites runtime secrets. Never paste secrets into chat or commit them.

## What works

- Responsive portfolio, project details and evidence dialogs.
- English/French responses and follow-up retrieval context.
- Local keyword retrieval and curated excerpts without paid credentials.
- Free bilingual TF-IDF topic classification, with typed decisions and abstention; Jev-inspired, not a TypeSafe model.
- Optional Jev routing via its official System One API, enabled only with `ROUTER_PROVIDER=jev` and a key. Default routing makes no TypeSafe calls even when a key is present.
- Optional Claude generation using retrieved evidence, with explicit preview/fallback status.
- Local job-description technology comparison; no invented fit percentage.

API adapters require credentials for live integration testing. Jev is not a security boundary: typed decisions can still be wrong. Evidence cards are retrieved context, not proof every generated claim is correct.

## Sources and privacy

For local document retrieval, run `python scripts/index-pfe.py "<path to pfe>"` with `pypdf` installed, then start or restart the preview. The script extracts selected pages from the general CV and two project reports into `lib/pfe.local.json` (ignored by Git). It reads no identity records, transcripts, or certificate scans. The chat ranks passages by term overlap, returns at most two document excerpts with page references, and supplies those excerpts to the existing optional generator. Without a generation key, excerpts retain the source language. Re-run the script after updating the documents. Review the selected pages again before distributing a build containing the local index.

`lib/profile.ts` contains selected public-facing facts from Omar's CV, main.tex, and supplied project accounts, checked November 13, 2026. The reference folder remains read-only. No certificate scans, academic transcripts, identity documents or employer datasets are copied. The portrait is Omar's supplied image. Selected certifications are not the complete certification record.

Conversation state lives in browser memory, not localStorage or an application database. Enabled providers receive questions and curated evidence; hosting/providers may retain operational logs. The private Sites audience supplies access control. Before public release add deployment-level rate limits, cost caps, abuse protection and a reviewed privacy notice. There are no write tools, email-sending tools, raw-file access or arbitrary URL fetch tools.

## Evaluation

`node --experimental-strip-types tests/evaluate-router.ts` writes `docs/local-router-evaluation.json`. The initial 22 manually authored English/French smoke cases produced 22 expected decisions, including abstentions. This small developer-authored set is not independent evidence of production accuracy. The vocabulary and examples are in `lib/local-router.ts`; no external model weights or paid services are needed.

The classifier uses normalized TF-IDF class vectors, accepting cosine similarity >= 0.15 only when the lead over the second class is >= 0.05. These scores are not calibrated probabilities. Unknown vocabulary, negation and complex multi-topic questions remain limitations. Abstention means the classifier does not override the existing keyword retrieval, not that the entire chat must refuse to answer. Test with real recruiter questions before making broader claims.

`node --experimental-strip-types --test tests/chat.test.ts` covers retrieval, abstention, private queries, French output, Jev request/response contract, low confidence and provider failures. These are fixture-based tests, not live model benchmarks.

## Next

Connect provider keys and evaluate live calls; review profile content; benchmark semantic retrieval against the keyword baseline; add public-release limits; then integrate working project demos and voice.

## API references

- https://docs.typesafe.ai/api/system-one
- https://docs.typesafe.ai/introduction/quickstart
- https://platform.claude.com/docs/en/api/messages/create

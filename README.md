# Ask Omar

A bilingual conversational portfolio built with TypeScript, React and Cloudflare Workers. Ask a question in English or French to explore my software engineering, machine learning and business intelligence projects. The assistant retrieves relevant portfolio material and points you to the sources behind its answers.

[Try Ask Omar](https://ask-omar-portfolio.omar-alouche-ai.workers.dev)

Try asking **"How did you forecast spare-parts sales?"** or **"Comment as-tu évalué tes modèles de vision ?"**. Then ask to see the report or demo for that project.

## How a question gets answered

I used a Jev-inspired decision model to separate *which project the question is about* from *what the documents say about it*.

1. With Cloudflare routing enabled, Clef-flash chooses among the known portfolio topics or returns `unknown`. The app checks the choice and confidence score before using them.
2. A score below 0.65, an invalid response or a provider failure triggers the local bilingual TF-IDF router. That router can also abstain when two topics score too closely.
3. The retrieval layer searches curated project evidence and document passages. Optional generation uses that evidence to compose a reply. Local retrieval works without model credentials.

Start with [the routing and chat logic](lib/chat.ts), [the local classifier](lib/local-router.ts), or [document retrieval](lib/passages.ts).

## Evaluation

The [recorded local-router evaluation](docs/local-router-evaluation.json) matched the expected decision on all 22 hand-written English and French examples, including questions where the router should abstain. These examples check specific behaviors. Performance on independently collected visitor questions remains unmeasured.

The [chat tests](tests/chat.test.ts) exercise retrieval, follow-ups, low confidence and provider failures using fixtures.

## Run locally

Use Node.js 22.18 or later. From the project root:

```sh
npm ci
npm test
npm run dev
```

Local checkouts load project videos, certificates and reports from the public portfolio host. An internet connection is required to view them. For a deployment replacing that host, provide the original public media in `public/media/` before building.

To produce the Worker build, run `npm run build`. To try Clef-flash locally, set `ROUTER_PROVIDER=clef`, `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` in an ignored `.dev.vars` file. With an external provider enabled, questions and the context needed for that request may be sent to that provider.

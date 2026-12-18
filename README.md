# Oussama Moustarzik — AI Engineer

Bilingual portfolio built with Next.js App Router, React and TypeScript. The English version is at `/` and the French version at `/fr`. Both pages are statically generated with localized metadata, canonical URLs and alternate-language links. The previous `/cv` route redirects to the résumé section.

## Local development

```sh
npm ci
npm run dev
```

## Verification

```sh
npm run build
npm test
npx playwright install chromium
npm run test:e2e
```

The end-to-end checks cover both languages, three viewport sizes, PDF responses, keyboard interaction, metadata, page errors and automated WCAG A/AA checks. To use an existing Chromium installation, set `CHROMIUM_PATH` to its executable.

## Content

Localized copy lives in `data/portfolio.ts`. Original December 2026 CVs live in `public/cv/`. The CallQualify diagram is conceptual; no confidential data or code is included.

This redesign is intended for branch preview and review before merging into the production branch.

## Interactive lab

Each demo under /lab and /fr/lab uses fictional, browser-local examples. The call reviews are scripted and the cost inputs are hypothetical. They are not measured production results. The RAG example illustrates routing through filtering and aggregation. It does not query a production database. CodeMentor uses a handwritten graph. The agent scenario has no live connector. Profile search ranks text passages by keyword and compares job requirements locally without sending data to an external service.

To add a demo, register its localized copy and slug in data/lab.ts and its component in components/Experiments.tsx. Routes and the sitemap derive from the same list.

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

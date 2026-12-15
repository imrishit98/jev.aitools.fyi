- Freefall is listed as a new macOS voice and screen agent page that explains how Walid Boulanouar’s open project compares to paid Skydive-style assistants, without claiming ties to OpenAI or TypeSafe.
- The write-up states that Jev is only one of five optional “decider” backends you can turn on, and that offline heuristics stay the default when you have not configured keys.
- Readers get step-by-step notes for pointing Freefall at Jev directly or through OpenRouter, using the same environment variable names the upstream README and adapter document.
- The listing links to nearby catalog pages for TipTour and Jev-cu so people can see how those tools use Jev differently on the desktop.
- Search, category counts, sitemaps, and the public directory manifest now include the new detail page (647 catalog listings, 315 detail pages).

SEO/LLM impact: One answer-first profile with sourced README and jev.py facts, dated GitHub star count, explicit non-affiliation, Skydive rows attributed to Freefall’s December 2026 comparison table only, and FAQs on decider defaults should improve retrieval for open source Skydive alternative and Jev computer-use intents without conflating Freefall with TipTour or Codex skills.

**Technical details**

- Published profile `walidboulanouar-freefall` (browser-computer-use, `/apps/`); `firstSeen` 2026-12-15.
- `catalog-supplement.json`, `product-profiles.ts`, `editorial-blurbs.ts`; `lastmod-manifest.json` via `pnpm lastmod:update`; `public/.well-known/jev-directory.json` counts 647 / 315.
- Sources: github.com/walidboulanouar/freefall README, src/freefall/decide/jev.py, src/freefall/decide/__init__.py, project site https://walidboulanouar.github.io/freefall/ .
- Star and fork counts as checked 2026-12-15 UTC: 2,807 stars, 505 forks (repository created 2026-12-15).

**Meta character counts**

| slug | metaTitle (<=60) | metaDescription (<=160) |
|------|------------------|-------------------------|
| walidboulanouar-freefall | 55 | 154 |

**Screenshots (desktop and mobile)**

| Profile | Desktop | Mobile |
|---------|---------|--------|
| Freefall | ![walidboulanouar-freefall desktop](https://github.com/imrishit98/jev.aitools.fyi/blob/9a7abcc/pr-assets/screenshots/cool-finds-20261216/walidboulanouar-freefall-desktop.png?raw=true) | ![walidboulanouar-freefall mobile](https://github.com/imrishit98/jev.aitools.fyi/blob/9a7abcc/pr-assets/screenshots/cool-finds-20261216/walidboulanouar-freefall-mobile.png?raw=true) |

**Build proof (`pnpm lastmod:update`, `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`)**

Full build log: [pr-assets/cool-finds-20261216-build.log](pr-assets/cool-finds-20261216-build.log)

Lint log: [pr-assets/cool-finds-20261216-lint.log](pr-assets/cool-finds-20261216-lint.log)

Typecheck log (pre-existing errors elsewhere): [pr-assets/cool-finds-20261216-tsc.log](pr-assets/cool-finds-20261216-tsc.log)

`pnpm lastmod:update`, `pnpm lint`, and `pnpm build` passed on this branch.

```
SEO artifacts OK: sitemap index + 4 child maps, 377 URLs (315 detail), catalog 647, redirects 652.
verify-markdown-negotiation: ok
Meta uniqueness OK across 377 indexable HTML files (378 total HTML). Descriptions are <= 160 characters and do not end in ",." ":." or ";.".
```

Note: `pnpm exec tsc --noEmit` reports pre-existing TypeScript errors in unrelated files. The repo’s production gate is `pnpm build`, which completed successfully. There is no automated test script in `package.json`; upstream Freefall documents `make test` for Python and Swift offline tests per README.
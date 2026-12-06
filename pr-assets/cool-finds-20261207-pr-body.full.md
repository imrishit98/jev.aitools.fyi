- OpenStreetDrive gets a games listing for people comparing Jev, chat LLMs, and a rules driver on real Canadian OpenStreetMap routes, with the author’s honest split between scripted challenges and the unscripted city suite.
- Passage (Working Memory Jev) gets an applications listing for educators who want a localhost tool that calls the real Jev API to review reading passages against a working memory slot budget.
- Each page cites Brendan H and AustinAWay sources with dated benchmark numbers, research-only and license caveats, and FAQs; OpenStreetDrive links only to JevPilot among existing catalog pages.
- Explore, category counts, sitemaps, search index, and the public directory manifest now include both new detail pages (643 catalog listings, 311 detail pages).
- Desktop and mobile screenshots below were captured from this branch’s production build at 1280px and 390px wide.

SEO/LLM impact: Two answer-first product profiles with sourced metrics, non-affiliation notes, and explicit benchmark framing (guarded challenges vs city suite; unvalidated slot estimates) should improve retrieval for OpenStreetMap driving benchmark and working memory load checker intents without conflating them with JevPilot or generic readability tools.

**Technical details**

- Published profiles `brendanh18-openstreetdrive` (games, `/games/`) and `austinaway-working-memory-jev` (applications, `/apps/`); `firstSeen` 2026-09-18 for both.
- `catalog-supplement.json`, `product-profiles.ts`, `editorial-blurbs.ts`; `lastmod-manifest.json` via `pnpm lastmod:update`; `public/.well-known/jev-directory.json` counts 643 / 311.
- Sources: BrendanH18/OpenStreetDrive README, docs/model-results.md, docs/validation/city-model-pilots.md, docs/challenges.md; AustinAWay/Working-Memory-Jev README, docs/evaluation/2026-09-21-live-benchmark.md, docs/architecture.md, docs/licensing.md, docs/research-and-use.md.
- Star counts as checked 2026-12-07: OpenStreetDrive 16 stars, 3 forks; Working Memory Jev 83 stars, 12 forks.

**Meta character counts**

| slug | metaTitle (<=60) | metaDescription (<=160) |
|------|------------------|-------------------------|
| brendanh18-openstreetdrive | 51 | 157 |
| austinaway-working-memory-jev | 46 | 152 |

**Screenshots (desktop and mobile)**

| Profile | Desktop | Mobile |
|---------|---------|--------|
| OpenStreetDrive | ![brendanh18-openstreetdrive desktop](pr-assets/screenshots/cool-finds-20261207/brendanh18-openstreetdrive-desktop.png) | ![brendanh18-openstreetdrive mobile](pr-assets/screenshots/cool-finds-20261207/brendanh18-openstreetdrive-mobile.png) |
| Passage | ![austinaway-working-memory-jev desktop](pr-assets/screenshots/cool-finds-20261207/austinaway-working-memory-jev-desktop.png) | ![austinaway-working-memory-jev mobile](pr-assets/screenshots/cool-finds-20261207/austinaway-working-memory-jev-mobile.png) |

**Build proof (`pnpm lastmod:update`, `pnpm lint`, `pnpm build`)**

Full build log: [pr-assets/cool-finds-20261207-build.log](pr-assets/cool-finds-20261207-build.log)

`pnpm lastmod:update`, `pnpm lint`, and `pnpm build` passed on this branch.

```
SEO artifacts OK: sitemap index + 4 child maps, 373 URLs (311 detail), catalog 643, redirects 648.
verify-markdown-negotiation: ok
Demo assets OK (no video binaries under public/dist; nothing over 25 MiB under demos).
Meta uniqueness OK across 373 indexable HTML files (374 total HTML). Descriptions are <= 160 characters and do not end in ",." ":." or ";.".
```

Note: `pnpm exec tsc --noEmit` reports pre-existing TypeScript errors in unrelated files (showcase-demos, mfm-jev-search). The repo’s production gate is `pnpm build`, which completed successfully. There is no automated test script in `package.json`; upstream projects document pytest/npm test for Passage and unittest for OpenStreetDrive.
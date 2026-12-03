- Marmalade gets its own page for people searching open source AEO, AI visibility, or which brands ChatGPT recommends, with seven-engine scans, local answer storage, and Jev grading on mentions and recommendations.
- OntoSmith gets a page for ontology-first knowledge graph builders who want Neo4j output, separated propose and judge stages, and whitepaper raw versus corrected scores kept honest.
- Each page compares only to the nearest catalog neighbors named in the brief (jev-seo for Marmalade; edgextract and neo4jev for OntoSmith) without editing other listings.
- Explore, application and integration category counts, sitemaps, and the public directory manifest now include both slugs (639 listings, 307 detail pages).
- Desktop and mobile screenshots below show both finished detail pages for reviewers who do not run the site locally.

SEO/LLM impact: Two answer-first product profiles with sourced metrics, FAQs, and explicit non-affiliation notes should improve retrieval for Marmalade AEO and OntoSmith governed knowledge graph intents without conflating them with crawl-only SEO or local Ollama extractors.

**Technical details**

- Published profiles `alexjcomeau-marmalade` (applications, `/apps/`) and `dongbumlee-ontosmith` (integrations, `/tools/`); `firstSeen` 2026-11-29 and 2026-10-22.
- `catalog-supplement.json`, `product-profiles.ts`, `editorial-blurbs.ts`; `lastmod-manifest.json` via `pnpm lastmod:update` (new URLs plus `/categories/applications`, `/categories/integrations`, `/explore`).
- `public/.well-known/jev-directory.json` catalog 639, detail pages 307.
- No changes to draft PR #158 branch files. New pages link out only; existing profiles untouched.
- Sources: AlexjComeau/marmalade README, docs/judging.md, docs/compare.md; Dongbumlee/ontosmith README, docs/whitepaper.md.

**Meta character counts**

| slug | metaTitle (<=60) | metaDescription (<=160) |
|------|------------------|-------------------------|
| alexjcomeau-marmalade | 48 | 156 |
| dongbumlee-ontosmith | 56 | 156 |

**Screenshots (desktop and mobile)**

| Profile | Desktop | Mobile |
|---------|---------|--------|
| Marmalade | ![alexjcomeau-marmalade desktop](/opt/cursor/artifacts/alexjcomeau-marmalade-desktop.png) | ![alexjcomeau-marmalade mobile](/opt/cursor/artifacts/alexjcomeau-marmalade-mobile.png) |
| OntoSmith | ![dongbumlee-ontosmith desktop](/opt/cursor/artifacts/dongbumlee-ontosmith-desktop.png) | ![dongbumlee-ontosmith mobile](/opt/cursor/artifacts/dongbumlee-ontosmith-mobile.png) |

**Build proof (`pnpm lastmod:update`, `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`)**

Full build log: [pr-assets/cool-finds-20261203-build.log](pr-assets/cool-finds-20261203-build.log)

`pnpm exec tsc --noEmit` still reports pre-existing TypeScript issues in unrelated components; the production `pnpm build` pipeline (including meta checks and `verify-seo-artifacts.mjs`) completed successfully.

```
SEO artifacts OK: sitemap index + 4 child maps, 369 URLs (307 detail), catalog 639, redirects 644.
verify-markdown-negotiation: ok
Demo assets OK (no video binaries under public/dist; nothing over 25 MiB under demos).
```
- Marmalade gets its own page for people searching open source AEO, AI visibility, or which brands ChatGPT recommends, with seven-engine scans, local answer storage, and Jev grading on mentions and recommendations.
- OntoSmith gets a page for ontology-first knowledge graph builders who want Neo4j output, separated propose and judge stages, and whitepaper raw versus corrected scores kept honest.
- Each page compares only to the nearest catalog neighbors named in the brief (jev-seo for Marmalade; edgextract and neo4jev for OntoSmith) without editing other listings.
- Explore, application and integration category counts, sitemaps, and the public directory manifest now include both slugs alongside Qwen-Audio-Jev and ippon from main (641 listings, 309 detail pages).
- The screenshots table below shows desktop (1280px) and mobile (390px) captures of `/apps/alexjcomeau-marmalade` and `/tools/dongbumlee-ontosmith` from the current branch build.

SEO/LLM impact: Two answer-first product profiles with sourced metrics, FAQs, and explicit non-affiliation notes should improve retrieval for Marmalade AEO and OntoSmith governed knowledge graph intents without conflating them with crawl-only SEO or local Ollama extractors.

**Technical details**

- Published profiles `alexjcomeau-marmalade` (applications, `/apps/`) and `dongbumlee-ontosmith` (integrations, `/tools/`); `firstSeen` 2026-11-29 and 2026-10-22.
- Merged `origin/main` (PR #158 Qwen-Audio-Jev and ippon) with conflict resolution keeping all four cool-find listings.
- `catalog-supplement.json`, `product-profiles.ts`, `editorial-blurbs.ts`; `lastmod-manifest.json` via `pnpm lastmod:update`.
- `public/.well-known/jev-directory.json` catalog 641, detail pages 309.
- Claude review round 2: Marmalade `problem` aligns with docs/compare.md (Jam Starting out $144 versus about $4.80 on Marmalade); meta description drops file-path suffix; FAQ retitled cost versus Jam.
- Sources: AlexjComeau/marmalade README, docs/judging.md, docs/compare.md; Dongbumlee/ontosmith README, docs/whitepaper.md.

**Meta character counts**

| slug | metaTitle (<=60) | metaDescription (<=160) |
|------|------------------|-------------------------|
| alexjcomeau-marmalade | 48 | 139 |
| dongbumlee-ontosmith | 56 | 156 |

**Screenshots (desktop and mobile)**

| Profile | Desktop | Mobile |
|---------|---------|--------|
| Marmalade | ![alexjcomeau-marmalade desktop](pr-assets/screenshots/cool-finds-20261203/alexjcomeau-marmalade-desktop.png) | ![alexjcomeau-marmalade mobile](pr-assets/screenshots/cool-finds-20261203/alexjcomeau-marmalade-mobile.png) |
| OntoSmith | ![dongbumlee-ontosmith desktop](pr-assets/screenshots/cool-finds-20261203/dongbumlee-ontosmith-desktop.png) | ![dongbumlee-ontosmith mobile](pr-assets/screenshots/cool-finds-20261203/dongbumlee-ontosmith-mobile.png) |

**Build proof (`pnpm lastmod:update`, `pnpm lint`, `pnpm build`)**

Full build log: [pr-assets/cool-finds-20261203-build.log](pr-assets/cool-finds-20261203-build.log)

`pnpm lastmod:update`, `pnpm lint`, and `pnpm build` passed on this branch.

```
SEO artifacts OK: sitemap index + 4 child maps, 371 URLs (309 detail), catalog 641, redirects 646.
verify-markdown-negotiation: ok
Demo assets OK (no video binaries under public/dist; nothing over 25 MiB under demos).
Meta uniqueness OK across 371 indexable HTML files (372 total HTML). Descriptions are <= 160 characters and do not end in ",." ":." or ";.".
```
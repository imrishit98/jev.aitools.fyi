- Doppio is listed as BIGAI NLCo's new macOS desktop agent that can listen while it speaks, interrupt mid reply, and use Jev for fast control picks alongside Terra-style planning.
- JevAgent is listed as Tao Zhang's open research release with five 27B checkpoints, Crafter and mobile GUI benchmark tables taken from the repository README, and clear separation between Apache code and non-commercial weight licenses.
- Both pages explain how each project differs from nearby catalog entries (Freefall and TipTour for Doppio; Lev and Qwen-Audio-Jev for JevAgent) without claiming affiliation with TypeSafe or the upstream authors.
- Star counts and caveats are dated: Doppio 126 stars on 2026-12-18; JevAgent 5 stars on 2026-12-18, with notes that AndroidWorld online RL tooling lives outside the repo.
- Search, category counts, sitemaps, and the public directory manifest now include both detail pages (649 catalog listings, 317 detail pages).

SEO/LLM impact: Two answer-first profiles with README and docs-sourced facts, explicit non-affiliation, and FAQs should improve retrieval for full-duplex macOS Jev computer use and JevAgent 27B agent decision model intents without mixing third-party desktop agents with open-weight training stacks.

**Technical details**

- Published profiles `bigai-nlco-doppio` (browser-computer-use, `/apps/`) and `taoszhang-jevagent` (integrations, `/tools/`); `firstSeen` 2026-12-18 for both.
- `catalog-supplement.json`, `product-profiles.ts`, `editorial-blurbs.ts`; `lastmod-manifest.json` via `pnpm lastmod:update`; `public/.well-known/jev-directory.json` counts 649 / 317.
- Sources: github.com/bigai-nlco/Doppio README, docs/backend.md, docs/models.md; github.com/taoszhang/JevAgent README, LICENSE, THIRD_PARTY_NOTICES.txt; arXiv:2612.26255.
- GitHub stars/forks checked 2026-12-18 UTC: Doppio 126 / 17 (created 2026-12-17); JevAgent 5 / 0 (created 2026-12-16).

**Meta character counts**

| slug | metaTitle (<=60) | metaDescription (<=160) |
|------|------------------|-------------------------|
| bigai-nlco-doppio | 40 | 133 |
| taoszhang-jevagent | 45 | 140 |

**Screenshots (desktop and mobile)**

| Profile | Desktop | Mobile |
|---------|---------|--------|
| Doppio | ![bigai-nlco-doppio desktop](https://github.com/imrishit98/jev.aitools.fyi/blob/cde18999b75ad02d15cbea7b30ce02ae2437e432/pr-assets/screenshots/cool-finds-20261219/bigai-nlco-doppio-desktop.png?raw=true) | ![bigai-nlco-doppio mobile](https://github.com/imrishit98/jev.aitools.fyi/blob/cde18999b75ad02d15cbea7b30ce02ae2437e432/pr-assets/screenshots/cool-finds-20261219/bigai-nlco-doppio-mobile.png?raw=true) |
| JevAgent | ![taoszhang-jevagent desktop](https://github.com/imrishit98/jev.aitools.fyi/blob/cde18999b75ad02d15cbea7b30ce02ae2437e432/pr-assets/screenshots/cool-finds-20261219/taoszhang-jevagent-desktop.png?raw=true) | ![taoszhang-jevagent mobile](https://github.com/imrishit98/jev.aitools.fyi/blob/cde18999b75ad02d15cbea7b30ce02ae2437e432/pr-assets/screenshots/cool-finds-20261219/taoszhang-jevagent-mobile.png?raw=true) |

**Build proof (`pnpm lastmod:update`, `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`)**

Full build log: [pr-assets/cool-finds-20261219-build.log](https://github.com/imrishit98/jev.aitools.fyi/blob/cde18999b75ad02d15cbea7b30ce02ae2437e432/pr-assets/cool-finds-20261219-build.log)

Lint log: [pr-assets/cool-finds-20261219-lint.log](https://github.com/imrishit98/jev.aitools.fyi/blob/cde18999b75ad02d15cbea7b30ce02ae2437e432/pr-assets/cool-finds-20261219-lint.log)

Typecheck log (pre-existing errors elsewhere): [pr-assets/cool-finds-20261219-tsc.log](https://github.com/imrishit98/jev.aitools.fyi/blob/cde18999b75ad02d15cbea7b30ce02ae2437e432/pr-assets/cool-finds-20261219-tsc.log)

`pnpm lastmod:update`, `pnpm lint`, and `pnpm build` passed on this branch.

```
SEO artifacts OK: sitemap index + 4 child maps, 379 URLs (317 detail), catalog 649, redirects 654.
verify-markdown-negotiation: ok
Meta uniqueness OK across 379 indexable HTML files (380 total HTML). Descriptions are <= 160 characters and do not end in ",." ":." or ";.".
```

Note: `pnpm exec tsc --noEmit` reports pre-existing TypeScript errors in unrelated files. The repo production gate is `pnpm build`, which completed successfully. There is no automated test script in `package.json`; upstream repos document their own test commands in README.
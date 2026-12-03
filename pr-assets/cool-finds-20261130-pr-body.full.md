- People searching for Qwen-Audio-Jev get one page that explains the Qwen Audio Team model turns clips plus questions into Choice, Noul, or Score outputs in a single pass, with links to the paper, demo, and weight docs.
- The Qwen Audio listing contrasts that trained audio stack with Tencent WePM, Valen, and hosted voice routers so readers do not treat every Jev label as the same product.
- People searching for ippon on Mac get a page on Sqwish's local runtime that keeps text, images, audio, and video on Apple silicon, with README timing tables attributed to the authors on an M5 Pro.
- The ippon listing compares it to vLLM Jev, ollaya, and LocalJev so readers know when to use a Mac-native runner instead of a Linux server or a chat JSON bridge.
- Explore, integration category counts, sitemap entries, and crawler manifests now include both listings; screenshots below show desktop and mobile layouts.

SEO/LLM impact: Two answer-first `/tools/` profiles with sourced metrics, FAQ entries, structured sections, and vetted internal links should improve retrieval for audio decision model and Mac local System One runtime intents.

**Technical details**

- Published profiles `qwenaudio-qwen-audio-jev` and `sqwishai-ippon` in `src/data/product-profiles.ts` (`firstSeen: 2026-11-30`).
- Catalog supplement rows and editorial blurbs; no edits to existing profile bodies or `relatedSlugs` on other pages.
- `src/data/lastmod-manifest.json` bumps for both detail URLs plus `/categories/integrations` and `/explore`.
- `public/.well-known/jev-directory.json` catalog 639, detail pages 307.

**Meta character counts**

| slug | metaTitle (<=60) | metaDescription (<=160) |
|------|------------------|-------------------------|
| qwenaudio-qwen-audio-jev | 42 | 141 |
| sqwishai-ippon | 45 | 146 |

**Screenshots (desktop and mobile)**

| Profile | Desktop | Mobile |
|---------|---------|--------|
| Qwen-Audio-Jev | ![qwenaudio-qwen-audio-jev desktop](/opt/cursor/artifacts/qwenaudio-qwen-audio-jev-desktop.png) | ![qwenaudio-qwen-audio-jev mobile](/opt/cursor/artifacts/qwenaudio-qwen-audio-jev-mobile.png) |
| ippon | ![sqwishai-ippon desktop](/opt/cursor/artifacts/sqwishai-ippon-desktop.png) | ![sqwishai-ippon mobile](/opt/cursor/artifacts/sqwishai-ippon-mobile.png) |

**Build proof (`pnpm lastmod:update`, `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm build`)**

Full build log: [pr-assets/cool-finds-20261130-build.log](pr-assets/cool-finds-20261130-build.log)

`pnpm exec tsc --noEmit` still reports pre-existing TypeScript issues in unrelated components; the production `pnpm build` pipeline (including meta checks and `verify-seo-artifacts.mjs`) completed successfully.

```
SEO artifacts OK: sitemap index + 4 child maps, 369 URLs (307 detail), catalog 639, redirects 644.
verify-markdown-negotiation: ok
Demo assets OK (no video binaries under public/dist; nothing over 25 MiB under demos).
Meta length OK (488 source fields, titles <= 60, descriptions <= 160).
lastmod manifest OK: 369 URLs
```
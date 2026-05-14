# SEO Audit — Code & Throttle

**Date:** 2026-05-13
**Auditor:** SA5 SEO Engineer

## Meta Titles

### Homepage
- **Tag:** `<title>Code & Throttle</title>`
- **Length:** 16 chars (optimal: 50–60)
- **Assessment:** Too short. No keyword targeting. "Code & Throttle" means nothing to a search engine without supporting context.
- **Recommendation:** Expand to "Code & Throttle — Programming & FPV Blog from Semarang" (55 chars)

### Article: Mastering TypeScript Generics
- **Tag:** `Mastering TypeScript Generics: A Deep Dive | Code & Throttle`
- **Length:** 62 chars (borderline)
- **Keyword:** "TypeScript Generics" — moderate volume, low competition in Indonesian market
- **Assessment:** Solid. The "Deep Dive" modifier targets long-tail searchers.

### Article: Best 5-Inch Freestyle Build for 2024
- **Tag:** `The Best 5-Inch Freestyle Build for 2024 | Code & Throttle`
- **Length:** 60 chars (optimal)
- **Keyword:** "5 inch freestyle build 2024" — low volume globally, but highly relevant to FPV community

## Meta Descriptions

### Homepage
- **Current:** "From the terminal to the sky. Personal blog by a developer and FPV pilot from Semarang, Indonesia."
- **Length:** 100 chars (optimal: 120–160)
- **Assessment:** Could be longer and more keyword-rich. Missing call to action.
- **Recommendation:** "Programming tutorials, FPV build logs, and engineering stories — written by a developer and drone pilot from Semarang, Indonesia."

### Articles
- Both excerpts used as meta descriptions. Appropriate.
- TypeScript article: 130 chars ✓
- FPV article: check excerpt length in MDX

## Heading Hierarchy

### Article pages
- H1: Article title ✓ (one per page)
- H2: Section headings ✓
- H3: Subsections ✓
- **Issue:** Category pages currently show H1 but no H2 content — will be fixed when real content is added

### Homepage
- H1: "From the terminal to the sky." ✓
- No subheadings yet (placeholder page)

## Structured Data

### Article JSON-LD
- Type: `Article` ✓
- Fields: headline, description, datePublished, dateModified, author, publisher ✓
- **Issue:** No `image` field — Google recommends an `image` for AMP and rich results. Not blocking but noted.

### Person JSON-LD (About)
- Type: `Person` ✓
- Fields: name, url, jobTitle, description, address, sameAs ✓
- **Issue:** `sameAs` only has GitHub placeholder — needs real profile URLs to be authoritative

## Sitemap

- Static pages: /, /programming, /fpv, /about, /contact ✓
- Dynamic posts: fetched from /api/posts ✓
- Priority: homepage 1.0, categories 0.9, posts 0.8, about 0.6, contact 0.4 ✓
- **Issue:** Sitemap fetches at runtime from the public domain — will fail in local dev and during build. Should use direct Prisma access or internal route.

## RSS Feed

- Endpoint: `/feed.xml` ✓
- Fields: title, link, guid, description, pubDate, category ✓
- **Issue:** Language set to `id` but articles are in English. If content will be mixed, consider per-article language tagging.

## Open Graph Images

- **CRITICAL GAP:** No `og:image` defined anywhere. All social shares will have no preview image.
- **Recommendation:** Create a default OG image at `/public/og-default.png` (1200×630) and reference it in root metadata. Per-article OG images via Next.js `generateImageMetadata` or static images.

## Canonical URLs

- All pages have `alternates.canonical` set ✓
- Article pages derive canonical from category + slug ✓

## Keyword Opportunities

### Programming pillar
- "TypeScript generics tutorial" — English, global, moderate competition
- "belajar TypeScript" — Indonesian, low competition, high relevance for persona A
- "TypeScript generic type Indonesia" — long-tail, near zero competition

### FPV pillar
- "build FPV 5 inch 2024" — low volume, highly targeted
- "FPV drone Semarang" — extremely low competition, high local relevance
- "drone freestyle Indonesia" — moderate interest in local FB groups

## Summary

| Area | Status | Priority |
|---|---|---|
| Meta titles | Partially optimized | Medium |
| Meta descriptions | OK, could be richer | Low |
| Heading hierarchy | Correct structure | ✓ |
| Article JSON-LD | Complete, missing image | Medium |
| Person JSON-LD | Placeholder sameAs | Low |
| Sitemap | Functional, runtime fetch risk | High |
| OG images | Missing entirely | High |
| RSS | Functional | ✓ |
| Canonical URLs | Complete | ✓ |

---

## Rebuttal Response

**Date reviewed:** 2026-05-13
**Reviewed by:** Devil's Advocate (see `content/seo-rebuttal.md` for full findings)

### Issues confirmed valid and fixed

| Issue | Fix applied |
|---|---|
| Sitemap runtime fetch | Replaced `fetch('/api/posts')` with direct `prisma.post.findMany()` in `app/sitemap.ts`. The runtime fetch silently produces a zero-post sitemap on every production build because the domain is unreachable at build time. This was a blocking bug, not a "risk." |
| RSS language `id` | Changed `<language>id</language>` to `<language>en</language>` in `app/feed.xml/route.ts`. English content tagged as Indonesian actively harms feed aggregator discoverability for the larger English-language audience. |
| robots.ts missing /api/ disallow | Added `disallow: ["/api/"]` to `app/robots.ts`. API routes return JSON, not HTML. Exposing them to crawlers wastes crawl budget. This file was not audited in the original report — an omission. |
| OG images missing | Created `app/opengraph-image.tsx` using Next.js `ImageResponse` (edge runtime). The original recommendation to create a static PNG at `/public/og-default.png` was the wrong fix — a code-based image is maintainable, version-controlled, and generates at edge without a design tool. |
| /contact priority | Raised from 0.4 to 0.7. The contact page is the only conversion mechanism on the site; assigning it the lowest meaningful priority contradicts the stated business goal of driving collaboration. Note: Google largely ignores sitemap priority values, so this is a philosophy fix more than a ranking fix. |

### Issues confirmed valid but not yet fixed (require content or product decisions)

| Issue | Reason not fixed in this pass |
|---|---|
| Article JSON-LD missing `image` field | Requires per-article OG images to exist first. The default image is now in place; per-article `app/(blog)/[category]/[slug]/opengraph-image.tsx` is the follow-on task. Once that exists, add `image` and publisher `logo` fields to the JSON-LD in the slug page. |
| Dead `sameAs` GitHub URL in Person JSON-LD | `https://github.com/alanari` appears to be a placeholder. This requires the author to verify or correct the real GitHub URL. Until confirmed, removing the `sameAs` array entry is safer than leaving a dead link in structured data. |
| OG locale mismatch (`id_ID` in layout.tsx) | Content is in English; `locale: "id_ID"` in openGraph sends a contradictory signal. Fix: change to `locale: "en_US"` in `app/layout.tsx`. Requires a product decision on the blog's language positioning before applying. |

### Issues disputed

| Issue | Rebuttal position |
|---|---|
| SA5 called article titles "solid" | The TypeScript article title reviewed by SA5 ("A Deep Dive") does not match the actual frontmatter title ("From Confused to Confident"). SA5 audited a non-existent title. The actual title is fine for English search intent but targets a keyword tier this domain cannot currently compete for. Long-tail Indonesian terms ("TypeScript generic Indonesia", "belajar TypeScript generics") represent winnable ground. |
| SA5 rated Person JSON-LD placeholder sameAs as "Low" priority | A broken URL in structured data is not a "low" priority. It is a signal of carelessly generated markup that erodes structured data credibility. Downgraded to "confirmed valid but not fixed" rather than "low." |
| SA5 marked RSS as "Functional ✓" despite language bug | The language bug has an active negative effect on feed aggregator routing. Marking it functional was incorrect; the fix was straightforward and has been applied. |

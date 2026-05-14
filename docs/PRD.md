# Code & Throttle — Product Requirements Document

**Version:** 1.0  
**Status:** Draft — Ready for Development  
**Last Updated:** May 2025  
**Author:** FPV Developer — Semarang, Indonesia

> *"From the terminal to the sky."*

---

## Table of Contents

1. [Product Overview](#1-product-overview)
2. [Goals & Success Metrics](#2-goals--success-metrics)
3. [Target Users](#3-target-users)
4. [Pages & Screen Inventory](#4-pages--screen-inventory)
5. [Design System](#5-design-system)
6. [Content Strategy](#6-content-strategy)
7. [Architecture & Technical Requirements](#7-architecture--technical-requirements)
8. [Legal & Compliance](#8-legal--compliance)
9. [Development Roadmap](#9-development-roadmap)
10. [Appendix](#10-appendix)

---

## 1. Product Overview

### 1.1 Vision

Code & Throttle is a personal blog owned and authored by a software developer and FPV drone pilot based in Semarang, Central Java, Indonesia. The blog exists to document real engineering experience — not theory — across two distinct but complementary domains: software programming and FPV drone building and flying.

The guiding principle is authenticity. Every article is written from direct personal experience: code that was actually run, drones that were actually built and flown, problems that were actually solved.

### 1.2 Mission Statement

> *"Share what I learn. Build in public. Fly with intent."*

The blog targets fellow developers and FPV enthusiasts in Indonesia and Southeast Asia who value practical, experience-backed content over generic tutorials copied from the internet.

### 1.3 Content Pillars

| Pillar | Scope | Accent Color | Audience |
|---|---|---|---|
| **Programming** | Web dev, backend, tooling, OSS, debugging | `#58A6FF` Blue | Developers, engineers, CS students |
| **FPV** | Build logs, component reviews, Betaflight tuning, flight spots | `#3DDBD9` Teal | FPV pilots, drone hobbyists, RC enthusiasts |

### 1.4 Tagline

**"From the terminal to the sky."** — Works bilingually (Indonesian and English) and captures the dual identity of the blog in a single line.

---

## 2. Goals & Success Metrics

### 2.1 Primary Goals

- Publish consistent, high-quality articles across both content pillars
- Build a loyal readership within the Indonesian developer and FPV community
- Establish the author as a credible personal voice — not an anonymous content farm
- Create a long-term public record of the author's technical and hobby growth

### 2.2 Success Metrics

| Metric | Target (6 months) | Target (12 months) |
|---|---|---|
| Monthly unique visitors | 1,000 | 5,000 |
| Articles published | 12 | 30 |
| Average read time | > 4 minutes | > 5 minutes |
| Newsletter subscribers | N/A | 200 |
| Inbound collaboration requests | 1 | 5 |

### 2.3 Non-Goals

- This blog is **NOT** a news site — no breaking news or trending topic chasing
- This blog is **NOT** a monetization-first project — no ads, no sponsored posts initially
- This blog does **NOT** target a global English audience as the primary market

---

## 3. Target Users

### Persona A — "The Dev Next Door"

| Attribute | Detail |
|---|---|
| Age | 22–35 |
| Location | Indonesia, Singapore, Malaysia |
| Role | Software engineer, CS student, indie developer |
| Motivation | Finds generic tutorials boring; wants content written by a real practitioner |
| Pain point | Most Indonesian tech blogs are low-quality or outdated translations of English content |
| Reads via | Google search, Twitter/X, dev.to, word of mouth |

### Persona B — "The Weekend Pilot"

| Attribute | Detail |
|---|---|
| Age | 18–40 |
| Location | Indonesia (Java, Bali, Sumatra) |
| Role | FPV hobbyist, drone builder, RC enthusiast |
| Motivation | Wants local knowledge — where to fly in Semarang, which components are available locally |
| Pain point | Most FPV content assumes US/EU component availability and regulations |
| Reads via | YouTube, Facebook groups, Google search, RCGroups |

### Persona C — "The Hybrid Tinkerer"

| Attribute | Detail |
|---|---|
| Age | 25–38 |
| Overlap | Developer who also flies FPV — the exact profile of the author |
| Motivation | Interested in crossover content: scripting for telemetry, blackbox analysis, custom firmware patches |
| Pain point | No blog exists that bridges both worlds from the same voice |

---

## 4. Pages & Screen Inventory

All pages are prototyped in Google Stitch and exported as HTML + Tailwind CSS.

| # | Page | Route | Status | Priority |
|---|---|---|---|---|
| 1 | Homepage | `/` | Design complete | P0 |
| 2 | Article Detail | `/[category]/[slug]` | Design complete | P0 |
| 3 | Category — Programming | `/programming` | Design complete | P0 |
| 4 | Category — FPV | `/fpv` | Design complete | P0 |
| 5 | About | `/about` | Design complete | P1 |
| 6 | Contact | `/contact` | Design complete | P1 |
| 7 | Privacy Policy | `/privacy-policy` | Design complete | P2 |
| 8 | Disclaimer | `/disclaimer` | Design complete | P2 |

### 4.1 Homepage (`/`)

Primary entry point. Establishes brand identity, introduces both pillars, surfaces recent content.

| Section | Description |
|---|---|
| Navigation bar | Fixed top. Logo left, nav links right (Programming, FPV, About), search icon. Mobile: hamburger. |
| Hero | Display headline, terminal-style tagline, stats row, primary CTA, decorative code block panel (desktop). Dot grid background texture. |
| Featured | "Featured — handpicked reads" heading. Two cards: Programming (blue accent) and FPV (teal accent). Hover shifts border to accent color. |
| Recent posts | Section heading with "View all" link. Three post rows: colored category label, title, date. |
| Footer | Logo + tagline, two link columns (Content, Meta), copyright + "Built with passion from Semarang." |

### 4.2 Article Detail (`/[category]/[slug]`)

Core reading experience. Reading comfort is the highest priority.

| Section | Description |
|---|---|
| Article header | Breadcrumb, category tag pill, title (display size), subtitle/excerpt, author row (monogram, name, date, read time). |
| Article body | Single centered column, max 680px. Paragraphs, code blocks (language label, blue border accent, copy icon), blockquotes. HTML stored in DB, rendered via `dangerouslySetInnerHTML` with server-side sanitization. Styled via Tailwind `prose` wrapper. |
| Tags row | Post tags as pill buttons at end of article. |
| Related posts | "You might also like" heading, two article cards (one per pillar where possible). |

### 4.3 Category Pages (`/programming`, `/fpv`)

| Section | Description |
|---|---|
| Category hero | Breadcrumb, title with 4px accent left border, description, stats row. |
| Filter/sort bar | Filter pill buttons (All, sub-categories), sort dropdown. Active filter: solid accent fill. |
| Article list | Vertical stack of horizontal rows — NOT a grid. Each row: 4px accent left border, title, excerpt, tags (left); date, read time, arrow (right). |
| Pagination | Centered: Previous · 1 · 2 · 3 · Next. Active page in accent color. |

### 4.4 About (`/about`)

| Section | Description |
|---|---|
| Bio section | Two column: bio text (left ~60%), square monogram avatar + name + location + role (right ~40%). |
| My Stack / My Gear | Two equal columns. Stack: label-value rows, blue header. Gear: label-value rows, teal header. |
| Timeline | "How I got here." Vertical timeline — blue dots for programming milestones, teal dots for FPV. |
| Connect | "Find me elsewhere." GitHub, Twitter/X, Instagram outlined buttons. |

### 4.5 Contact (`/contact`)

| Section | Description |
|---|---|
| Contact form | Name, Email, Subject (dropdown), Message (textarea). Full-width blue CTA. Muted reply-time note. |
| Info sidebar | Three cards: Email (teal link), Location, Response time + social icons. |
| FAQ | "Before you write" — three Q&A rows for common inquiries. |

### 4.6 Privacy Policy (`/privacy-policy`)

Single-column, max 680px centered. Sections: Short Version (blue accent block), What data is collected, Cookies, Third party services (table), Your rights, Contact.

### 4.7 Disclaimer (`/disclaimer`)

Single-column, max 680px centered. Sections: Short Version (blue accent block), General Disclaimer, FPV & Hardware Liability (teal accent), Software & Code As-Is (blue accent), External Links, Contact. Cross-links to Privacy Policy.

---

## 5. Design System

### 5.1 Brand Identity

Minimalist-Technical aesthetic. Inspired by terminal emulators, IDE interfaces, and Betaflight configuration screens. **No gradients. No shadows. No decorative flourishes.**

### 5.2 Color Palette

| Token | Hex | Role | Usage |
|---|---|---|---|
| Background Base | `#0D1117` | Foundation | Page background |
| Surface | `#161B22` | Level 1 | Cards, inputs, code blocks |
| Overlay | `#1C2128` | Level 2 | Tooltips, active nav states |
| Border | `#30363D` | Line work | All borders and dividers |
| Text Primary | `#E0E2EA` | High contrast | Body text, headings |
| Text Muted | `#C0C7D4` | Low contrast | Metadata, subtitles |
| **Code Blue** | `#58A6FF` | Programming accent | Links, buttons, programming tags, code highlights |
| **Throttle Teal** | `#3DDBD9` | FPV accent | FPV tags, teal borders, secondary actions |

### 5.3 Typography

| Token | Font | Size | Weight | Usage |
|---|---|---|---|---|
| `display-lg` | Geist | 48px | 700 | Page heroes, primary headings |
| `headline-lg` | Geist | 32px | 600 | Article titles, section headings |
| `headline-md` | Geist | 24px | 500 | Subheadings, card titles |
| `body-lg` | Geist | 18px | 400 | Post list titles, article body |
| `body-md` | Geist | 16px | 400 | General body text |
| `code-md` | JetBrains Mono | 14px | 400 | Code snippets, terminal text |
| `label-sm` | JetBrains Mono | 12px | 500 | Tags, dates, metadata, breadcrumbs |

### 5.4 Spacing Scale

| Token | Value | Usage |
|---|---|---|
| `xs` | 4px | Micro gaps, icon padding |
| `sm` | 8px | Tight spacing, pill padding |
| `md` | 16px | Standard component spacing |
| `lg` | 24px | Card padding, nav spacing |
| `xl` | 48px | Major element separation |
| `xxl` | 80px | Section separation |
| `container-max` | 1100px | Max page content width |
| `gutter` | 24px | Page horizontal padding |

### 5.5 Component Specs

**Buttons**
- Primary: solid `#58A6FF` fill, black text, 4px radius, padding `lg/md`
- Secondary/Ghost: 1px border `#30363D`, teal text, transparent background
- Hover: primary brightens to `#A2C9FF`; ghost border shifts to accent color

**Cards**
- Background: `#161B22`. Border: `1px solid #30363D`. No shadow.
- Hover: border transitions to accent color (blue or teal)
- Category indicator: 4px solid left border in accent color

**Code Blocks**
- Background: `#090C10`. Language label top-right, JetBrains Mono
- Blue left border accent. Copy icon top-right.
- Syntax: blue for keywords, teal for types, muted for comments

**Form Inputs**
- Background: `#0D1117`. Border: `1px solid #30363D`
- Focus: border transitions to teal `#3DDBD9`
- Placeholder: 40% opacity

**Navigation**
- Fixed top, full width. Background: `#101419`. Bottom border: `1px solid #414752`
- Logo: "Code & Throttle" — ampersand in blue. Geist 24px bold.
- Mobile: hamburger icon, collapses to vertical menu

---

## 6. Content Strategy

### 6.1 Article Categories

| Category | Pillar | Sub-tags | Cadence |
|---|---|---|---|
| Tutorial | Both | how-to, beginner, advanced | 1× / month per pillar |
| Deep Dive | Both | architecture, internals, analysis | 1× / 2 months per pillar |
| Build Log | FPV | build, frame, motors, FC, ESC, camera | Per build |
| Review | FPV | component, gear, radio, goggles | Per item |
| Problem Log | Programming | debugging, error, fix, solved | As encountered |
| Flight Notes | FPV | spots, freestyle, cinematic, local | Per session |
| Opinion | Both | tools, workflow, industry | Occasional |

### 6.2 Writing Voice

- **Honest and direct** — if something is hard, say it's hard
- **Technical but accessible** — jargon is fine, but explained in context
- **Experience-based** — "I tried X and it worked/failed because Y"
- **Personal and local** — references to Semarang, Indonesian suppliers, local FPV spots
- **Not corporate** — written like a person, not a content team

### 6.3 Initial Article Backlog

| # | Title | Pillar | Type |
|---|---|---|---|
| 1 | Scaling Go Microservices in the Cloud | Programming | Deep Dive |
| 2 | Mastering TypeScript Generics: A Deep Dive | Programming | Tutorial |
| 3 | Vim vs VS Code in 2024 | Programming | Opinion |
| 4 | The Best 5-Inch Freestyle Build for 2024 | FPV | Build Log |
| 5 | AOS 5.5 EVO V2 O3 Build | FPV | Build Log |
| 6 | Radiomaster Boxer Max Review | FPV | Review |
| 7 | Bando Bashing in Semarang | FPV | Flight Notes |
| 8 | Sub-250g 3" Toothpick Build | FPV | Build Log |

---

## 7. Architecture & Technical Requirements

### 7.1 Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | **Next.js 14+ (App Router)** | SSR + SSG hybrid, file-based routing, API Routes, Vercel-native |
| Database | **Neon (PostgreSQL)** | Serverless Postgres, scales to zero, Vercel integration, branching for dev/prod |
| ORM | **Prisma** | Type-safe queries, schema-first, works seamlessly with Neon |
| Styling | **Tailwind CSS** | Already used in Stitch prototypes; design tokens map directly |
| Deployment | **Vercel** | Zero-config Next.js deploy, edge functions, analytics built-in |
| Content | **HTML in PostgreSQL** | Article body stored as sanitized HTML string in Neon. Rendered with `dangerouslySetInnerHTML` + server-side sanitization (no MDX, no filesystem content). |

### 7.2 Architecture Pattern — Internal API

All data access goes through **Next.js Route Handlers** (`/app/api/...`) as an internal API layer. UI components — whether Server Components or Client Components — never call Prisma directly. They always go through the internal API. This enforces a clean, consistent separation between data access and presentation.

```
Browser / React Server Component
        │
        ▼
Next.js App Router
        │
        ├── Server Components  ──►  fetch('/api/...')  ──►  Route Handlers
        │                                                          │
        └── Client Components  ──►  fetch('/api/...')  ──►  Route Handlers
                                                                   │
                                                           Prisma Client
                                                                   │
                                                        Neon (PostgreSQL)
```

**Why Internal API over direct Prisma in Server Components?**
- Consistent data access pattern regardless of component type
- Route Handlers can be cached, rate-limited, and versioned independently
- Easier to test — API endpoints are testable in isolation
- Future-proof — can expose the same endpoints to a mobile app later

### 7.3 Project Structure

```
code-throttle/
├── app/
│   ├── (blog)/                        # Route group — public blog
│   │   ├── page.tsx                   # Homepage
│   │   ├── [category]/
│   │   │   ├── page.tsx               # Category listing
│   │   │   └── [slug]/
│   │   │       └── page.tsx           # Article detail
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── privacy-policy/page.tsx
│   │   └── disclaimer/page.tsx
│   │
│   ├── api/                           # Internal API — Route Handlers
│   │   ├── posts/
│   │   │   ├── route.ts              # GET /api/posts
│   │   │   └── [slug]/route.ts       # GET /api/posts/[slug]
│   │   ├── categories/route.ts        # GET /api/categories
│   │   ├── contact/route.ts           # POST /api/contact
│   │   └── search/route.ts            # GET /api/search?q=
│   │
│   ├── layout.tsx                     # Root layout (Navbar, Footer)
│   ├── sitemap.ts                     # Auto-generated sitemap
│   ├── robots.ts                      # robots.txt
│   └── globals.css
│
├── components/
│   ├── ui/                            # Primitive components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Tag.tsx
│   │   └── CodeBlock.tsx
│   ├── blog/                          # Blog-specific components
│   │   ├── ArticleCard.tsx
│   │   ├── ArticleRow.tsx
│   │   ├── CategoryHero.tsx
│   │   └── RelatedPosts.tsx
│   └── layout/
│       ├── Navbar.tsx
│       └── Footer.tsx
│
├── lib/
│   ├── prisma.ts                      # Prisma client singleton
│   └── api.ts                         # Typed fetch helpers (calls internal API)
│
├── prisma/
│   ├── schema.prisma                  # Database schema
│   └── seed.ts                        # Seed with raw HTML content
│
└── public/
    └── images/
```

### 7.4 Database Schema (Prisma)

```prisma
// prisma/schema.prisma

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")   // Neon pooled — runtime
  directUrl = env("DIRECT_URL")     // Neon direct — migrations
}

generator client {
  provider = "prisma-client-js"
}

model Post {
  id          String    @id @default(cuid())
  slug        String    @unique
  title       String
  excerpt     String
  content     String    // Sanitized HTML — rendered with dangerouslySetInnerHTML
  category    Category  @relation(fields: [categoryId], references: [id])
  categoryId  String
  tags        Tag[]
  published   Boolean   @default(false)
  publishedAt DateTime?
  readTime    Int       // in minutes
  featured    Boolean   @default(false)
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

model Category {
  id          String  @id @default(cuid())
  slug        String  @unique   // "programming" | "fpv"
  name        String
  description String
  accentColor String  // "#58A6FF" | "#3DDBD9"
  posts       Post[]
}

model Tag {
  id    String @id @default(cuid())
  name  String @unique
  posts Post[]
}

model ContactMessage {
  id        String   @id @default(cuid())
  name      String
  email     String
  subject   String
  message   String
  read      Boolean  @default(false)
  createdAt DateTime @default(now())
}
```

### 7.5 Internal API Endpoints

| Method | Endpoint | Description | Query Params |
|---|---|---|---|
| `GET` | `/api/posts` | List posts with filter + pagination | `category`, `tag`, `page`, `limit`, `featured` |
| `GET` | `/api/posts/[slug]` | Single post by slug | — |
| `GET` | `/api/categories` | All categories with post counts | — |
| `GET` | `/api/search` | Full-text search across posts | `q` |
| `POST` | `/api/contact` | Submit contact form, store in Neon | Body: `name`, `email`, `subject`, `message` |

**Example — Route Handler**
```ts
// app/api/posts/route.ts
import { prisma } from '@/lib/prisma'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const category = searchParams.get('category')
  const page     = Number(searchParams.get('page') ?? 1)
  const limit    = Number(searchParams.get('limit') ?? 10)
  const featured = searchParams.get('featured') === 'true'

  const where = {
    published: true,
    ...(category && { category: { slug: category } }),
    ...(featured  && { featured: true }),
  }

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where,
      include: { category: true, tags: true },
      orderBy: { publishedAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.post.count({ where }),
  ])

  return NextResponse.json({ posts, total, page, limit })
}
```

**Example — Typed fetch helper (called by pages/components)**
```ts
// lib/api.ts
const BASE = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000'

export async function getPosts(params?: {
  category?: string
  page?: number
  limit?: number
  featured?: boolean
}) {
  const url = new URL('/api/posts', BASE)
  if (params?.category) url.searchParams.set('category', params.category)
  if (params?.page)     url.searchParams.set('page', String(params.page))
  if (params?.limit)    url.searchParams.set('limit', String(params.limit))
  if (params?.featured) url.searchParams.set('featured', 'true')

  const res = await fetch(url, { next: { revalidate: 60 } })
  if (!res.ok) throw new Error('Failed to fetch posts')
  return res.json()
}

export async function getPostBySlug(slug: string) {
  const res = await fetch(`${BASE}/api/posts/${slug}`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error('Post not found')
  return res.json()
}
```

### 7.6 Environment Variables

```bash
# .env.local
DATABASE_URL="postgresql://..."           # Neon pooled — runtime queries
DIRECT_URL="postgresql://..."             # Neon direct — Prisma migrations
NEXT_PUBLIC_BASE_URL="http://localhost:3000"
CONTACT_EMAIL="hello@codeandthrottle.dev"
```

> Both `DATABASE_URL` (pooled) and `DIRECT_URL` (direct) must be set in Vercel environment variables for all environments (Production, Preview, Development).

### 7.7 Performance Targets

| Metric | Target |
|---|---|
| Lighthouse Performance (desktop) | ≥ 90 |
| Lighthouse Performance (mobile) | ≥ 80 |
| First Contentful Paint | < 1.5s on fast 3G |
| Image format | WebP, lazy loading, responsive srcset |
| Font loading | `next/font/google` with `display: swap` |

### 7.8 SEO Requirements

- Semantic HTML with correct `h1`/`h2`/`h3` hierarchy per page
- `generateMetadata()` per page and article (title, description, og:image)
- Structured data: Article schema for posts, Person schema on About
- `sitemap.xml` auto-generated via `app/sitemap.ts`
- `robots.txt` via `app/robots.ts`
- Canonical URLs on all pages
- RSS feed at `/feed.xml`

---

## 8. Legal & Compliance

### 8.1 Required Legal Pages

| Page | Route | Required? | Reason |
|---|---|---|---|
| Privacy Policy | `/privacy-policy` | **Yes — mandatory** | Google Analytics collects anonymous data; disclosure required by law |
| Disclaimer | `/disclaimer` | **Yes — recommended** | Technical and FPV content carries liability risk |
| Terms of Service | N/A (future) | No — not yet | Not needed until user accounts, comments, or products are added |
| Contact | `/contact` | Optional | Useful for collaboration and reader engagement |

### 8.2 Privacy Policy — Key Disclosures

- Google Analytics is used for anonymous traffic analysis only
- No personal data is sold or shared with third parties for marketing
- Cookies set by Google Analytics; readers can disable via browser settings
- Contact form emails stored in Neon only for the purpose of replying
- Third-party fonts loaded from Google Fonts

### 8.3 Disclaimer — Key Limitations

- All content is for informational and educational purposes only
- FPV build logs, PID settings, and hardware recommendations are based on the author's personal experience — results may vary
- Code snippets provided as-is — author not liable for bugs or data loss
- External links are not endorsed; author not responsible for third-party content

---

## 9. Development Roadmap

### Phase 1 — Foundation (Week 1–3)

| Task | Priority | Notes |
|---|---|---|
| Init Next.js 14 project (App Router + TypeScript + Tailwind) | P0 | `npx create-next-app@latest` |
| Configure Tailwind with design tokens from `DESIGN.md` | P0 | Map Stitch color tokens directly |
| Set up Neon + Prisma schema + first migration | P0 | `prisma migrate dev` against Neon dev branch |
| Build shared components: Navbar, Footer, Card, Button, Tag, CodeBlock | P0 | Reused across all pages |
| Implement internal API: `GET /api/posts`, `GET /api/posts/[slug]` | P0 | Core data layer before any page |
| Build Homepage | P0 | Hero, Featured, Recent Posts |
| Build Article Detail page + HTML rendering | P0 | Core reading experience — `dangerouslySetInnerHTML` with `isomorphic-dompurify` |
| Seed first 2 articles (1 per pillar) via `prisma/seed.ts` | P0 | Establishes both pillars from day one |

### Phase 2 — Content & Discovery (Week 3–5)

| Task | Priority | Notes |
|---|---|---|
| Build Category pages (Programming + FPV) | P0 | Filter bar + pagination |
| Implement `GET /api/categories` and `GET /api/search` | P1 | Enables discovery features |
| Build About page | P1 | Builds author credibility |
| SEO setup: `generateMetadata`, sitemap, robots, RSS | P1 | Critical before going live |
| Set up Google Analytics 4 | P1 | Required before launch |
| Publish 4 more articles (2 per pillar) | P1 | — |

### Phase 3 — Legal & Launch (Week 5–6)

| Task | Priority | Notes |
|---|---|---|
| Build Contact page + `POST /api/contact` | P1 | Messages stored in Neon via Prisma |
| Build Privacy Policy page | P2 | Content from termsfeed.com |
| Build Disclaimer page | P2 | Content from termsfeed.com |
| Cookie consent banner | P2 | Required alongside Privacy Policy |
| Configure Neon + Prisma env vars on Vercel | P0 | `DATABASE_URL` + `DIRECT_URL` |
| Custom domain setup on Vercel | P1 | `codeandthrottle.dev` |
| Public launch | P1 | Announce in dev communities and local FPV groups |

### Phase 4 — Growth (Month 2+)

- Newsletter / email subscription (ConvertKit or Buttondown)
- Comment system (Giscus — GitHub Discussions based, free)
- Search UI powered by `GET /api/search`
- Admin dashboard for managing posts and reading contact messages
- Post series / multi-part article support

---

## 10. Appendix

### 10.1 Stitch Export File Structure

| Folder | Contents | Use |
|---|---|---|
| `code_throttle/` | `DESIGN.md` — full design system spec | Source of truth for all design tokens |
| `code_throttle_homepage_with_footer/` | Homepage — **FINAL** | Reference for homepage build |
| `code_throttle_article_detail_programming/` | Article page — **FINAL** | Reference for article page |
| `code_throttle_programming_category/` | Programming category — **FINAL** | Reference for category page |
| `code_throttle_fpv_category/` | FPV category — **FINAL** | Reference for FPV category page |
| `code_throttle_about/` | About page — **FINAL** | Reference for about page |
| `code_throttle_contact/` | Contact page — **FINAL** | Reference for contact page |
| `code_throttle_privacy_policy/` | Privacy Policy — **FINAL** | Reference for privacy policy |
| `code_throttle_disclaimer/` | Disclaimer — **FINAL** | Reference for disclaimer |

### 10.2 Domain & Hosting

| Decision | Choice | Reason |
|---|---|---|
| Primary domain | `codeandthrottle.dev` | `.dev` reinforces developer identity, ~$12/year |
| Domain registrar | Cloudflare Registrar | No markup on domain cost |
| Hosting | Vercel | Zero-config Next.js, global CDN, Neon integration |

### 10.3 Neon + Prisma + Vercel Setup

```bash
# 1. Install Prisma
npm install prisma @prisma/client
npx prisma init

# 2. Set schema datasource (see Section 7.4)

# 3. Run first migration
npx prisma migrate dev --name init

# 4. Generate Prisma client
npx prisma generate

# 5. On Vercel — set environment variables
#    DATABASE_URL  → Neon pooled connection string
#    DIRECT_URL    → Neon direct connection string

# 6. Add to Vercel build command
#    prisma generate && next build
```

### 10.4 Key Resources

| Resource | URL |
|---|---|
| Design system | `/docs/design/code_throttle/DESIGN.md` in Stitch export |
| Geist font | fonts.google.com/specimen/Geist |
| JetBrains Mono | fonts.google.com/specimen/JetBrains+Mono |
| Neon docs | neon.tech/docs |
| Prisma + Neon guide | prisma.io/docs/guides/neon |
| Next.js App Router | nextjs.org/docs/app |
| Legal content generator | termsfeed.com |
| Performance testing | pagespeed.web.dev |

---

*Code & Throttle — PRD v1.0 — May 2025*
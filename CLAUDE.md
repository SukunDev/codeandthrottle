# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # start dev server (http://localhost:3000)
pnpm build        # production build
pnpm lint         # run ESLint
```

No test suite is configured yet.

## Next.js Version Warning

This project runs **Next.js 16.2.6** — not the version in your training data. APIs, conventions, and file structure may differ. Read `node_modules/next/dist/docs/` before writing any code targeting Next.js internals.

## Architecture

### Data Access — Internal API Pattern

**UI components never call Prisma directly.** All data access goes through Next.js Route Handlers in `app/api/`. Both Server Components and Client Components fetch from the internal API.

```
Server Component / Client Component
        ↓
fetch('/api/...')
        ↓
Route Handler (app/api/...)
        ↓
Prisma Client → Neon (PostgreSQL)
```

### Project Structure (target layout from PRD)

```
app/
  (blog)/           # public blog routes (route group)
    page.tsx        # homepage
    [category]/page.tsx
    [category]/[slug]/page.tsx
    about/, contact/, privacy-policy/, disclaimer/
  api/              # internal API only — no UI here
    posts/route.ts, posts/[slug]/route.ts
    categories/route.ts, contact/route.ts, search/route.ts
  layout.tsx        # root layout with Navbar + Footer
  globals.css

components/
  ui/               # primitives: Button, Card, Tag, CodeBlock
  blog/             # blog-specific: ArticleCard, ArticleRow, CategoryHero, RelatedPosts
  layout/           # Navbar, Footer
  mdx/              # MDX custom components

lib/
  prisma.ts         # Prisma client singleton
  api.ts            # typed fetch helpers that call internal API
  mdx.ts            # MDX processing

prisma/
  schema.prisma     # DB schema
  seed.ts

content/
  programming/      # MDX article files
  fpv/
```

### Database Schema (Prisma + Neon)

Key models: `Post`, `Category`, `Tag`, `ContactMessage`. Posts store MDX source in `content` field. Categories have `accentColor` (`#58A6FF` programming, `#3DDBD9` FPV). Env vars: `DATABASE_URL` (pooled, runtime), `DIRECT_URL` (direct, migrations).

### Path Alias

`@/*` maps to the project root (e.g. `@/lib/prisma`, `@/components/ui/Button`).

## Design System

Dark-first. **No gradients, no shadows, no decorative flourishes.**

| Token | Value | Role |
|---|---|---|
| Background | `#0D1117` | Page background |
| Surface | `#161B22` | Cards, inputs, code blocks |
| Border | `#30363D` | All borders and dividers |
| Text Primary | `#E0E2EA` | Body text, headings |
| Code Blue | `#58A6FF` | Programming pillar accent |
| Throttle Teal | `#3DDBD9` | FPV pillar accent |

Fonts: **Geist** (UI), **JetBrains Mono** (code, tags, metadata).

Card hover: border transitions to accent color. No shadow ever.

## Content Pillars

Two pillars determine accent color throughout the UI:
- **Programming** → blue (`#58A6FF`), route `/programming`
- **FPV** → teal (`#3DDBD9`), route `/fpv`

Category slug drives accent color — always derive from `category.accentColor`, never hardcode per-component.

## Internal API Endpoints

| Method | Endpoint | Params |
|---|---|---|
| GET | `/api/posts` | `category`, `tag`, `page`, `limit`, `featured` |
| GET | `/api/posts/[slug]` | — |
| GET | `/api/categories` | — |
| GET | `/api/search` | `q` |
| POST | `/api/contact` | `name`, `email`, `subject`, `message` |

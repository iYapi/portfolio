# iYapi Portfolio

Personal website and publishing platform built with Next.js 16, Payload CMS 3, PostgreSQL, and Tailwind CSS 4.

## Architecture

The application combines a Next.js App Router frontend with an embedded Payload CMS admin panel and PostgreSQL database in a single deployable Node.js service.

```mermaid
flowchart LR
  Visitor["Visitor / Browser"] --> Frontend["Next.js App Router\n/, /articles, /articles/[slug]"]
  Author["Admin Author"] --> Admin["Payload Admin Panel\n/admin"]
  Frontend --> LocalAPI["Payload Local API\n(src/lib/articles.ts)"]
  Admin --> PayloadCore["Payload CMS 3"]
  LocalAPI --> PayloadCore
  PayloadCore --> Postgres[("PostgreSQL")]
  PayloadCore --> MediaStore[("Local Media Uploads\n/media")]
```

## Prerequisites

- **Node.js**: `^22.23.5`, `^24.22.3`, or `>=26.13.1`
- **pnpm**: `^9`, `^10`, or `^11`
- **PostgreSQL**: local instance or Docker container

## Quick Start

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Create your environment file from the example:

   ```bash
   cp .env.example .env
   ```

3. Update `.env` with your PostgreSQL connection string and a secure `PAYLOAD_SECRET`.

4. Start the development server:

   ```bash
   pnpm dev
   ```

5. Open the frontend at `http://localhost:3000` and the CMS admin panel at `http://localhost:3000/admin` to create your first admin user and publish content.

## Configuration

| Variable | Required | Description | Example |
| :--- | :--- | :--- | :--- |
| `DATABASE_URL` | Yes | PostgreSQL connection string used by `@payloadcms/db-postgres`. | `postgresql://postgres:postgres@127.0.0.1:5432/portfolio` |
| `PAYLOAD_SECRET` | Yes | Secret key used by Payload to sign sessions and tokens. | `replace-with-a-long-random-secret` |

## Routes and Content Model

### Frontend Routes

- `/` renders the `HomePage` global rich text content and featured articles.
- `/articles` lists published articles sorted by `publishedAt` descending with pagination (`?page=N`).
- `/articles/[slug]` renders a full article with cover image, published date, estimated reading time, dynamic SEO/OpenGraph metadata, and Lexical rich text body.
- `/admin` opens the Payload CMS admin interface.

Draft articles stay hidden from public visitors and public API requests; signed-in admin users can preview drafts directly on `/articles` and `/articles/[slug]`.

### Payload Collections & Globals

- `articles`: Title, auto-generated unique slug, required cover image, excerpt, Lexical rich text content, author relation, `publishedAt`, and `status` (`draft` or `published`).
- `books`: Thumbnail, title, author, ISBN, external URL, reading status, and genres.
- `media`: Image upload collection with required `alt` text.
- `users`: Auth-enabled admin accounts.
- `home-page` (global): Intro rich text content plus curated `articles` and `books` relationships.

## Common Commands

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
pnpm test:int
pnpm test:e2e
pnpm generate:types
```

## Folder Layout

```text
src/
├── app/
│   ├── (frontend)/
│   │   ├── articles/
│   │   │   ├── [slug]/
│   │   │   │   ├── not-found.tsx
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── styles.css
│   └── (payload)/
├── collections/
│   ├── Articles.ts
│   ├── Books.ts
│   ├── Media.ts
│   └── Users.ts
├── components/
│   └── articles/
│       ├── ArticleCard.tsx
│       └── ArticleCoverImage.tsx
├── globals/
│   └── HomePage.ts
├── lib/
│   ├── articleHelpers.ts
│   ├── articles.ts
│   └── auth.ts
└── payload.config.ts
tests/
├── e2e/
└── int/
```

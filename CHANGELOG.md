# Changelog

All notable changes to this project are documented in this file.

## Unreleased

### Added

- `/articles` paginated index page displaying published articles with cover images, dates, reading time estimates, and excerpts.
- `/articles/[slug]` detail page with dynamic SEO/OpenGraph metadata, cover image, Lexical rich text rendering, and admin draft preview support.
- Dedicated `not-found.tsx` view for missing or unpublished article slugs.
- Shared `ArticleCard` and `ArticleCoverImage` frontend components.
- Reusable article query and pure formatting helpers in `src/lib/articles.ts`, `src/lib/articleHelpers.ts`, and `src/lib/auth.ts`.
- Unit tests for article helper utilities in `tests/int/articleHelpers.int.spec.ts`.

### Changed

- Updated `HomePage` (`src/app/(frontend)/page.tsx`) to use `next/link` article links, draft filtering for public visitors, and a link to `/articles`.
- Restricted public read access on the `articles` collection so unauthenticated API queries only return `published` articles.
- Replaced starter Payload template documentation in `README.md` and `.env.example` with accurate PostgreSQL and portfolio architecture docs.
- Updated frontend Playwright E2E tests to cover `iYapi` home page, `/articles`, and 404 article behavior.

### Fixed

- Updated `eslint.config.mjs` to use native Next.js 16 flat config exports (`eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`) so `pnpm lint` runs without the missing `@eslint/eslintrc` package.

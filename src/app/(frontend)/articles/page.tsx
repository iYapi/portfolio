import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import { ArticleCard } from '@/components/articles/ArticleCard'
import { parsePositivePage } from '@/lib/articleHelpers'
import { listArticles } from '@/lib/articles'
import { getAuthenticatedUser } from '@/lib/auth'

export const metadata: Metadata = {
  title: 'Articles | iYapi',
  description: 'Articles and essays published on iYapi.',
}

interface ArticlesPageProps {
  searchParams: Promise<{ page?: string | string[] }>
}

export default async function ArticlesPage({ searchParams }: ArticlesPageProps) {
  const resolvedSearchParams = await searchParams
  const currentPage = parsePositivePage(resolvedSearchParams.page)
  const user = await getAuthenticatedUser()
  const articlesResult = await listArticles({
    page: currentPage,
    includeDrafts: Boolean(user),
  })

  return (
    <div className="home">
      <div className="content w-full">
        <Link
          href="/"
          className="mb-6 inline-block text-sm underline underline-offset-4 hover:opacity-75"
        >
          ← Back to home
        </Link>

        <header className="mb-10">
          <h1 className="!my-0 !mb-3">Articles</h1>
          <p className="!my-0 text-black/75">Notes, essays, and things worth writing down.</p>
        </header>

        {articlesResult.docs.length === 0 ? (
          <p className="text-black/70">No articles published yet.</p>
        ) : (
          <section aria-label="Article list" className="w-full space-y-8">
            {articlesResult.docs.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </section>
        )}

        {articlesResult.totalPages > 1 && (
          <nav
            aria-label="Articles pagination"
            className="mt-12 flex w-full items-center justify-between border-t border-black/15 pt-6 text-base"
          >
            {articlesResult.hasPrevPage && articlesResult.prevPage ? (
              <Link
                href={`/articles?page=${articlesResult.prevPage}`}
                className="underline underline-offset-4 hover:opacity-75"
              >
                ← Newer
              </Link>
            ) : (
              <span />
            )}

            <span className="text-sm text-black/65">
              Page {articlesResult.page ?? currentPage} of {articlesResult.totalPages}
            </span>

            {articlesResult.hasNextPage && articlesResult.nextPage ? (
              <Link
                href={`/articles?page=${articlesResult.nextPage}`}
                className="underline underline-offset-4 hover:opacity-75"
              >
                Older →
              </Link>
            ) : (
              <span />
            )}
          </nav>
        )}
      </div>
    </div>
  )
}

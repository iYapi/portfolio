import Link from 'next/link'
import React from 'react'

import { ArticleCoverImage } from '@/components/articles/ArticleCoverImage'
import {
  estimateReadingTimeMinutes,
  formatPublishedDate,
  isPublishedArticle,
} from '@/lib/articleHelpers'
import type { Article } from '@/payload-types'

interface ArticleCardProps {
  article: Article
}

export function ArticleCard({ article }: ArticleCardProps) {
  const formattedDate = formatPublishedDate(article.publishedAt ?? article.createdAt)
  const readingTimeMinutes = estimateReadingTimeMinutes(article.content)
  const isDraft = !isPublishedArticle(article)

  return (
    <article className="border-b border-black/15 pb-8 last:border-b-0">
      <Link href={`/articles/${article.slug}`} className="group block space-y-3">
        <ArticleCoverImage
          coverImage={article.coverImage}
          fallbackAlt={article.title}
          className="w-full max-h-72 rounded border border-black/15 object-cover transition-opacity group-hover:opacity-90"
        />
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-black/65">
          {formattedDate && (
            <time dateTime={article.publishedAt ?? article.createdAt}>{formattedDate}</time>
          )}
          <span aria-hidden="true">·</span>
          <span>{readingTimeMinutes} min read</span>
          {isDraft && (
            <span className="rounded border border-black/40 px-2 py-0.5 text-xs uppercase tracking-wider text-black">
              Draft
            </span>
          )}
        </div>
        <h2 className="text-2xl font-bold leading-snug group-hover:underline underline-offset-4">
          {article.title}
        </h2>
        {article.excerpt && <p className="m-0 text-base text-black/80">{article.excerpt}</p>}
      </Link>
    </article>
  )
}

import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { ArticleCoverImage } from '@/components/articles/ArticleCoverImage'
import {
  estimateReadingTimeMinutes,
  formatPublishedDate,
  isPopulatedMedia,
  isPublishedArticle,
} from '@/lib/articleHelpers'
import { findArticleBySlug } from '@/lib/articles'
import { getAuthenticatedUser } from '@/lib/auth'

interface ArticleDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ArticleDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const user = await getAuthenticatedUser()
  const article = await findArticleBySlug(slug, { includeDrafts: Boolean(user) })

  if (!article) {
    return {
      title: 'Article Not Found | iYapi',
    }
  }

  const coverUrl = isPopulatedMedia(article.coverImage) ? article.coverImage.url : null

  return {
    title: `${article.title} | iYapi`,
    description: article.excerpt || `${article.title} on iYapi.`,
    openGraph: {
      title: article.title,
      description: article.excerpt || undefined,
      type: 'article',
      publishedTime: article.publishedAt || undefined,
      images: coverUrl ? [{ url: coverUrl, alt: article.title }] : undefined,
    },
  }
}

export default async function ArticleDetailPage({ params }: ArticleDetailPageProps) {
  const { slug } = await params
  const user = await getAuthenticatedUser()
  const article = await findArticleBySlug(slug, { includeDrafts: Boolean(user) })

  if (!article) {
    notFound()
  }

  const formattedDate = formatPublishedDate(article.publishedAt ?? article.createdAt)
  const readingTimeMinutes = estimateReadingTimeMinutes(article.content)
  const isDraft = !isPublishedArticle(article)

  return (
    <div className="home">
      <div className="content w-full">
        <article className="w-full max-w-3xl">
          <Link
            href="/articles"
            className="inline-block mb-6 text-sm underline underline-offset-4 hover:opacity-75"
          >
            ← Back to articles
          </Link>

          <header className="mb-8 space-y-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-black/65">
              {formattedDate && (
                <time dateTime={article.publishedAt ?? article.createdAt}>{formattedDate}</time>
              )}
              <span aria-hidden="true">·</span>
              <span>{readingTimeMinutes} min read</span>
              {isDraft && (
                <span className="rounded border border-black/40 px-2 py-0.5 text-xs uppercase tracking-wider text-black">
                  Draft preview
                </span>
              )}
            </div>

            <h1 className="!my-0">{article.title}</h1>

            {article.excerpt && (
              <p className="!my-0 text-lg text-black/75 leading-relaxed">{article.excerpt}</p>
            )}
          </header>

          <div className="mb-10">
            <ArticleCoverImage coverImage={article.coverImage} fallbackAlt={article.title} priority />
          </div>

          <div className="article-prose">
            <RichText data={article.content} />
          </div>

          <footer className="mt-14 border-t border-black/15 pt-6 flex items-center justify-between gap-4 text-base">
            <Link href="/articles" className="underline underline-offset-4 hover:opacity-75">
              ← All articles
            </Link>
            <Link href="/" className="underline underline-offset-4 hover:opacity-75">
              Home
            </Link>
          </footer>
        </article>
      </div>
    </div>
  )
}

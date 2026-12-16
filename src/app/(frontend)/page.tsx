import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'
import { getPayload } from 'payload'
import React from 'react'

import { isPopulatedArticle, isPublishedArticle } from '@/lib/articleHelpers'
import { getAuthenticatedUser } from '@/lib/auth'
import config from '@/payload.config'

import './styles.css'

export default async function HomePage() {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  const user = await getAuthenticatedUser()

  const homePage = await payload.findGlobal({
    slug: 'home-page',
    depth: 2,
  })

  const visibleArticles = (homePage.articles ?? [])
    .filter(isPopulatedArticle)
    .filter((article) => Boolean(user) || isPublishedArticle(article))

  return (
    <div className="home">
      <div className="content w-full">
        {homePage.content && (
          <div className="rich-text w-full">
            <RichText data={homePage.content} />
          </div>
        )}

        <section className="mt-8 w-full">
          <div className="mb-3 flex items-baseline justify-between gap-4">
            <h2 className="text-2xl font-bold">Articles</h2>
            <Link
              href="/articles"
              className="text-sm underline underline-offset-4 hover:opacity-75"
            >
              View all →
            </Link>
          </div>
          {visibleArticles.length === 0 ? (
            <p className="text-black/70">No articles published yet.</p>
          ) : (
            <ul className="list-disc pl-5 space-y-2">
              {visibleArticles.map((article) => (
                <li key={article.id}>
                  <Link
                    href={`/articles/${article.slug}`}
                    className="underline underline-offset-4 hover:opacity-75"
                  >
                    {article.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <div className="footer mt-12">
        <p>Update this page by </p>
        <a
          className="codeLink"
          href={payloadConfig.routes.admin}
          rel="noopener noreferrer"
          target="_blank"
        >
          <code>Go to admin panel</code>
        </a>
      </div>
    </div>
  )
}

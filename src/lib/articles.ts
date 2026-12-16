import { getPayload, type PaginatedDocs, type Where } from 'payload'

import config from '@/payload.config'
import type { Article } from '@/payload-types'

const DEFAULT_ARTICLES_PER_PAGE = 10

export interface ListArticlesOptions {
  page?: number
  limit?: number
  includeDrafts?: boolean
}

export interface FindArticleOptions {
  includeDrafts?: boolean
}

export async function listArticles(
  options: ListArticlesOptions = {},
): Promise<PaginatedDocs<Article>> {
  const { page = 1, limit = DEFAULT_ARTICLES_PER_PAGE, includeDrafts = false } = options
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const where: Where = includeDrafts
    ? {}
    : {
        status: {
          equals: 'published',
        },
      }

  return payload.find({
    collection: 'articles',
    where,
    sort: '-publishedAt',
    page,
    limit,
    depth: 1,
  })
}

export async function findArticleBySlug(
  slug: string,
  options: FindArticleOptions = {},
): Promise<Article | null> {
  const normalizedSlug = slug.trim()
  if (!normalizedSlug) {
    return null
  }

  const { includeDrafts = false } = options
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const where: Where = includeDrafts
    ? {
        slug: {
          equals: normalizedSlug,
        },
      }
    : {
        and: [
          {
            slug: {
              equals: normalizedSlug,
            },
          },
          {
            status: {
              equals: 'published',
            },
          },
        ],
      }

  const result = await payload.find({
    collection: 'articles',
    where,
    limit: 1,
    depth: 2,
  })

  return result.docs[0] ?? null
}

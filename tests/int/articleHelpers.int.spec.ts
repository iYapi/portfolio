import { describe, expect, it } from 'vitest'

import {
  estimateReadingTimeMinutes,
  formatPublishedDate,
  isPopulatedArticle,
  isPopulatedMedia,
  isPublishedArticle,
  parsePositivePage,
} from '@/lib/articleHelpers'
import type { Article, Media } from '@/payload-types'

function createRichTextContent(text: string): Article['content'] {
  return {
    root: {
      type: 'root',
      direction: 'ltr',
      format: '',
      indent: 0,
      version: 1,
      children: [
        {
          type: 'paragraph',
          version: 1,
          children: [
            {
              type: 'text',
              text,
              version: 1,
            },
          ],
        },
      ],
    },
  }
}

describe('articleHelpers', () => {
  it('formats valid ISO dates in UTC and rejects invalid values', () => {
    expect(formatPublishedDate('2026-12-16T00:00:00.000Z')).toBe('December 16, 2026')
    expect(formatPublishedDate(null)).toBeNull()
    expect(formatPublishedDate(undefined)).toBeNull()
    expect(formatPublishedDate('not-a-date')).toBeNull()
  })

  it('estimates reading time with a 1-minute minimum', () => {
    expect(estimateReadingTimeMinutes(null)).toBe(1)
    expect(estimateReadingTimeMinutes(createRichTextContent('Short intro.'))).toBe(1)

    const fourHundredWords = Array.from({ length: 400 }, () => 'word').join(' ')
    expect(estimateReadingTimeMinutes(createRichTextContent(fourHundredWords))).toBe(2)
  })

  it('narrows populated media and article relations safely', () => {
    const media: Media = {
      id: 1,
      alt: 'Cover',
      url: '/api/media/file/cover.png',
      createdAt: '2026-12-16T00:00:00.000Z',
      updatedAt: '2026-12-16T00:00:00.000Z',
    }
    const article: Article = {
      id: 1,
      title: 'Hello World',
      slug: 'hello-world',
      coverImage: media,
      content: createRichTextContent('Body copy'),
      status: 'published',
      createdAt: '2026-12-16T00:00:00.000Z',
      updatedAt: '2026-12-16T00:00:00.000Z',
    }

    expect(isPopulatedMedia(media)).toBe(true)
    expect(isPopulatedMedia(42)).toBe(false)
    expect(isPopulatedMedia({ ...media, url: null })).toBe(false)

    expect(isPopulatedArticle(article)).toBe(true)
    expect(isPopulatedArticle(42)).toBe(false)
    expect(isPublishedArticle(article)).toBe(true)
    expect(isPublishedArticle({ status: 'draft' })).toBe(false)
  })

  it('parses pagination query parameters safely', () => {
    expect(parsePositivePage('3')).toBe(3)
    expect(parsePositivePage(['2', '5'])).toBe(2)
    expect(parsePositivePage('0')).toBe(1)
    expect(parsePositivePage('-4')).toBe(1)
    expect(parsePositivePage('abc')).toBe(1)
    expect(parsePositivePage(undefined)).toBe(1)
  })
})

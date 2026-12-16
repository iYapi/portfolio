import type { Article, Media } from '@/payload-types'

const WORDS_PER_MINUTE = 200

interface LexicalNode {
  text?: unknown
  children?: unknown
}

function extractTextFromNode(node: unknown): string {
  if (!node || typeof node !== 'object') {
    return ''
  }

  const candidate = node as LexicalNode
  const segments: string[] = []

  if (typeof candidate.text === 'string') {
    segments.push(candidate.text)
  }

  if (Array.isArray(candidate.children)) {
    for (const child of candidate.children) {
      const childText = extractTextFromNode(child)
      if (childText) {
        segments.push(childText)
      }
    }
  }

  return segments.join(' ')
}

export function isPopulatedMedia(value: Article['coverImage'] | null | undefined): value is Media {
  return Boolean(value && typeof value === 'object' && typeof value.url === 'string' && value.url)
}

export function isPopulatedArticle(value: number | Article | null | undefined): value is Article {
  return Boolean(value && typeof value === 'object' && typeof value.slug === 'string')
}

export function isPublishedArticle(article: Pick<Article, 'status'>): boolean {
  return article.status === 'published'
}

export function formatPublishedDate(dateValue?: string | null): string | null {
  if (!dateValue) {
    return null
  }

  const parsedDate = new Date(dateValue)
  if (Number.isNaN(parsedDate.getTime())) {
    return null
  }

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(parsedDate)
}

export function estimateReadingTimeMinutes(content: Article['content'] | null | undefined): number {
  if (!content?.root) {
    return 1
  }

  const plainText = extractTextFromNode(content.root).trim()
  if (!plainText) {
    return 1
  }

  const wordCount = plainText.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE))
}

export function parsePositivePage(rawPage?: string | string[] | null): number {
  const candidate = Array.isArray(rawPage) ? rawPage[0] : rawPage
  if (!candidate) {
    return 1
  }

  const parsed = Number.parseInt(candidate, 10)
  if (!Number.isFinite(parsed) || parsed < 1) {
    return 1
  }

  return parsed
}

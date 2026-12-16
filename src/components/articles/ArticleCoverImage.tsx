import Image from 'next/image'
import React from 'react'

import { isPopulatedMedia } from '@/lib/articleHelpers'
import type { Article } from '@/payload-types'

const DEFAULT_COVER_WIDTH = 1200
const DEFAULT_COVER_HEIGHT = 630

interface ArticleCoverImageProps {
  coverImage: Article['coverImage'] | null | undefined
  fallbackAlt: string
  priority?: boolean
  className?: string
}

export function ArticleCoverImage({
  coverImage,
  fallbackAlt,
  priority = false,
  className = 'w-full rounded border border-black/15 object-cover',
}: ArticleCoverImageProps) {
  if (!isPopulatedMedia(coverImage) || !coverImage.url) {
    return null
  }

  return (
    <Image
      src={coverImage.url}
      alt={coverImage.alt || fallbackAlt}
      width={coverImage.width || DEFAULT_COVER_WIDTH}
      height={coverImage.height || DEFAULT_COVER_HEIGHT}
      priority={priority}
      className={className}
    />
  )
}

import Link from 'next/link'
import React from 'react'

export default function ArticleNotFound() {
  return (
    <div className="home">
      <div className="content w-full">
        <section className="max-w-xl space-y-4">
          <h1 className="!my-0">Article not found</h1>
          <p className="text-black/75">
            This article does not exist or has not been published yet.
          </p>
          <div className="flex items-center gap-6 pt-2">
            <Link href="/articles" className="underline underline-offset-4 hover:opacity-75">
              Browse all articles
            </Link>
            <Link href="/" className="underline underline-offset-4 hover:opacity-75">
              Go home
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}

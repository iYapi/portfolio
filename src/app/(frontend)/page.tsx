import { headers as getHeaders } from 'next/headers.js'
import Image from 'next/image'
import { getPayload } from 'payload'
import React from 'react'
import { fileURLToPath } from 'url'
import { RichText } from '@payloadcms/richtext-lexical/react'

import config from '@/payload.config'
import './styles.css'

export default async function HomePage() {
  const headers = await getHeaders()
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  const { user } = await payload.auth({ headers })

  const homePage = await payload.findGlobal({
    slug: 'home-page',
    depth: 2,
  })

  const fileURL = `vscode://file/${fileURLToPath(import.meta.url)}`

  return (
    <div className="home">
      <div className="content">
        {homePage.content && <RichText data={homePage.content} />}

        <section>
          <h2 className='text-2xl font-bold'>Articles</h2>
          <ul className='list-disc pl-5 space-y-1'>
            {homePage.articles?.map((article) => {
              if (typeof article === 'string' || typeof article === 'number') return null
              return (
                <li key={article.id}>
                  <a href={`/articles/${article.slug}`} className='underline'>{article.title}</a>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
      <div className="footer">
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

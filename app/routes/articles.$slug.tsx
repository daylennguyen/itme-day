import { Suspense } from 'react'
import { data } from 'react-router'

import { articleBody, getArticle } from '@/lib/articles'
import { pageMeta } from '@/lib/seo'

import type { Route } from './+types/articles.$slug'

export async function loader({ params }: Route.LoaderArgs) {
  let article = await getArticle(params.slug)
  if (!article) throw data(null, { status: 404 })
  return { article }
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [{ title: 'Article not found - Daylen Nguyen' }]
  let { article } = loaderData
  return pageMeta({
    title: article.title,
    description: article.description,
    path: `/articles/${article.slug}`,
    image: article.thumbnail.img.src,
    type: 'article',
    publishedTime: article.date,
  })
}

export default function ArticlePage({ loaderData }: Route.ComponentProps) {
  let Body = articleBody(loaderData.article.slug)
  if (!Body) return null
  // The MDX module's default export wraps its content in ArticleLayout.
  return (
    <Suspense fallback={null}>
      <Body />
    </Suspense>
  )
}

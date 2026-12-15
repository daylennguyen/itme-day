import { type ComponentType, lazy } from 'react'

import type { Picture } from '@/components/Image'

import { type ArticleTag, parseArticleTags } from './article-tags'
import { compareArticles } from './compare-articles'

/** The `article` object each MDX file exports. */
export interface ArticleMeta {
  title: string
  description: string
  author: string
  date: string
  tags: readonly string[]
  thumbnail: Picture
}

export interface ArticleWithSlug extends Omit<ArticleMeta, 'tags'> {
  slug: string
  tags: ArticleTag[]
}

type ArticleModule = { article: ArticleMeta; default: ComponentType }

// Lazy on purpose: loaders read metadata at build time, and each article body is its own chunk.
const modules = import.meta.glob<ArticleModule>('../../content/articles/*/index.mdx')

function slugOf(path: string) {
  let match = /content\/articles\/([^/]+)\/index\.mdx$/.exec(path)
  if (!match?.[1]) throw new Error(`Unexpected article path ${path}`)
  return match[1]
}

export const articleSlugs = Object.keys(modules).map(slugOf)

function moduleFor(slug: string) {
  let entry = Object.entries(modules).find(([path]) => slugOf(path) === slug)
  return entry ? entry[1] : null
}

function toArticle(slug: string, article: ArticleMeta): ArticleWithSlug {
  if (!article.thumbnail || typeof article.thumbnail.img?.src !== 'string') {
    throw new Error(`Article ${slug} needs a thumbnail`)
  }
  return { ...article, slug, tags: parseArticleTags(article.tags, slug) }
}

export async function getArticle(slug: string) {
  let load = moduleFor(slug)
  if (!load) return null
  let { article } = await load()
  return toArticle(slug, article)
}

export async function getAllArticles() {
  let articles = await Promise.all(articleSlugs.map((slug) => getArticle(slug)))
  return articles.filter((article) => article !== null).sort(compareArticles)
}

/** The MDX body as a lazy component, one chunk per article. */
const bodies = new Map<string, React.LazyExoticComponent<ComponentType>>()
export function articleBody(slug: string) {
  let body = bodies.get(slug)
  if (!body) {
    let load = moduleFor(slug)
    if (!load) return null
    body = lazy(load)
    bodies.set(slug, body)
  }
  return body
}

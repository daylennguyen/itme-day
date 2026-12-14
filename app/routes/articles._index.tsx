import clsx from 'clsx'
import { useSearchParams } from 'react-router'

import { ArticleTags } from '@/components/ArticleTags'
import { ArticleThumbnail } from '@/components/ArticleThumbnail'
import { Card } from '@/components/Card'
import Link from '@/components/Link'
import { SimpleLayout } from '@/components/SimpleLayout'
import { type ArticleTag, articleTagLabel, articleTags, isArticleTag } from '@/lib/article-tags'
import { type ArticleWithSlug, getAllArticles } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'
import { pageMeta } from '@/lib/seo'
import { useHydrated } from '@/lib/useHydrated'

import type { Route } from './+types/articles._index'

function Article({ article, priority = false }: { article: ArticleWithSlug; priority?: boolean }) {
  return (
    <article className="grid gap-x-8 gap-y-5 md:grid-cols-4 md:items-start">
      <Card surface="glass" padded={false} className="md:col-span-3">
        <ArticleThumbnail
          article={article}
          priority={priority}
          sizes="(min-width: 768px) 36rem, 100vw"
          className="self-stretch rounded-t-2xl"
        />
        <div className="flex w-full flex-col items-start p-6 sm:p-8">
          <Card.Eyebrow
            as="time"
            dateTime={article.date}
            className="md:hidden"
            decorate
            orderFirst={false}
          >
            {formatDate(article.date)}
          </Card.Eyebrow>
          <Card.Title href={`/articles/${article.slug}`}>{article.title}</Card.Title>
          <ArticleTags tags={article.tags} linked className="mt-3" />
          <Card.Description>{article.description}</Card.Description>
          <Card.Cta tone="teal">Read Article</Card.Cta>
        </div>
      </Card>
      <Card.Eyebrow
        as="time"
        dateTime={article.date}
        className="glass w-fit rounded-full px-3 py-1.5 max-md:hidden md:col-start-4 md:mt-3"
        orderFirst={false}
      >
        {formatDate(article.date)}
      </Card.Eyebrow>
    </article>
  )
}

function tagClass(active: boolean) {
  return clsx(
    'inline-flex min-h-10 items-center rounded-full px-3.5 py-1.5 text-sm font-medium transition-[background-color,color,box-shadow,border-color] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:focus-visible:outline-teal-400',
    active
      ? 'bg-teal-600 text-white'
      : 'glass text-zinc-800 hover:border-white/80 hover:text-zinc-950 dark:text-zinc-100 dark:hover:border-white/30 dark:hover:text-white',
  )
}

export const meta = () =>
  pageMeta({
    title: 'Articles',
    description:
      'Thoughts on building small, useful things, tinkering with side projects, and writing clean code.',
    path: '/articles',
  })

export async function loader() {
  return { articles: await getAllArticles() }
}

export default function ArticlesIndex({ loaderData }: Route.ComponentProps) {
  let { articles } = loaderData
  let [searchParams] = useSearchParams()
  let hydrated = useHydrated()
  let requested = hydrated ? searchParams.get('tag') : null
  let active = requested && isArticleTag(requested) ? requested : null
  let used = new Set(articles.flatMap((article) => article.tags))
  let filters = (Object.keys(articleTags) as ArticleTag[]).filter((tag) => used.has(tag))
  let visible = active ? articles.filter((article) => article.tags.includes(active)) : articles

  return (
    <SimpleLayout
      title="Writing on software development, side projects, and building things for fun."
      intro="Thoughts on building small, useful things, tinkering with side projects, and writing clean code that’s boring in the best way."
    >
      <nav aria-label="Article tags" className="flex flex-wrap gap-2">
        <Link
          href="/articles"
          aria-current={active ? undefined : 'page'}
          className={tagClass(active === null)}
        >
          All
        </Link>
        {filters.map((tag) => (
          <Link
            key={tag}
            href={active === tag ? '/articles' : `/articles?tag=${tag}`}
            aria-current={active === tag ? 'page' : undefined}
            className={tagClass(active === tag)}
          >
            {articleTagLabel(tag)}
          </Link>
        ))}
      </nav>
      <div className="mt-10">
        <div className="flex max-w-3xl flex-col gap-12">
          {visible.length > 0 ? (
            visible.map((article, index) => (
              <Article key={article.slug} article={article} priority={index === 0} />
            ))
          ) : (
            <div className="rounded-2xl glass px-6 py-12 text-center">
              <h2 className="text-base font-semibold text-balance text-zinc-800 dark:text-zinc-100">
                No Articles With That Tag
              </h2>
              <p className="mt-2 text-sm text-pretty text-zinc-600 dark:text-zinc-400">
                Choose All or another tag.
              </p>
              <Link
                href="/articles"
                className="mt-4 inline-flex rounded-full bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition-[background-color] hover:bg-teal-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
              >
                Show All Articles
              </Link>
            </div>
          )}
        </div>
      </div>
    </SimpleLayout>
  )
}

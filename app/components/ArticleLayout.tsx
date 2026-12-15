import { useContext } from 'react'
import { ArticleTags } from '@/components/ArticleTags'
import { Container } from '@/components/Container'
import Link from '@/components/Link'
import { Prose } from '@/components/Prose'
import type { ArticleWithSlug } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'
import { AppContext } from '@/lib/providers'

function ArrowLeftIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7.25 11.25 3.75 8m0 0 3.5-3.25M3.75 8h8.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ArticleLayout({
  article,
  children,
}: {
  article: ArticleWithSlug
  children: React.ReactNode
}) {
  let { previousPathname } = useContext(AppContext)
  let backHref = previousPathname && previousPathname !== '/' ? previousPathname : '/articles'
  let isBackToArticles = backHref === '/articles'

  return (
    <Container className="mt-16 lg:mt-32">
      <div className="relative mx-auto max-w-2xl">
        <Link
          href={backHref}
          aria-label={isBackToArticles ? 'Go back to articles' : 'Go back'}
          className="group mb-8 inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs font-medium text-zinc-600 transition-[background-color,color,box-shadow] hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 lg:absolute lg:-top-1.5 lg:-left-16 lg:mb-0 lg:flex lg:h-10 lg:w-10 lg:items-center lg:justify-center lg:rounded-full lg:p-0 xl:-left-20 dark:text-zinc-400 dark:hover:text-zinc-100 dark:focus-visible:outline-teal-400"
        >
          <ArrowLeftIcon className="h-4 w-4 stroke-zinc-500 transition-[stroke] group-hover:stroke-zinc-700 dark:stroke-zinc-400 dark:group-hover:stroke-zinc-200" />
          <span className="lg:hidden">{isBackToArticles ? 'All articles' : 'Back'}</span>
        </Link>
        <article>
          <header className="flex flex-col">
            <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-balance text-zinc-800 sm:text-5xl dark:text-zinc-100">
              {article.title}
            </h1>
            <time
              dateTime={article.date}
              className="order-first flex items-center text-base text-zinc-600 tabular-nums dark:text-zinc-300"
            >
              <span
                className="h-4 w-0.5 rounded-full bg-zinc-300 dark:bg-zinc-500"
                aria-hidden="true"
              />
              <span className="ml-3">{formatDate(article.date)}</span>
            </time>
            <ArticleTags tags={article.tags} linked surface="glass" className="order-first mt-4" />
          </header>
          <div className="reading-wash mt-8 px-5 py-8 sm:px-8">
            <Prose data-mdx-content>{children}</Prose>
          </div>
        </article>
      </div>
    </Container>
  )
}

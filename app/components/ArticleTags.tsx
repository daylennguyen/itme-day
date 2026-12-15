import clsx from 'clsx'
import Link from '@/components/Link'

import { type ArticleTag, articleTagLabel } from '@/lib/article-tags'

export function ArticleTags({
  tags,
  active,
  linked = false,
  surface = 'solid',
  className,
}: {
  tags: readonly ArticleTag[]
  active?: ArticleTag | null
  linked?: boolean
  surface?: 'solid' | 'glass'
  className?: string
}) {
  return (
    <ul className={clsx('relative z-30 flex flex-wrap gap-2', className)}>
      {tags.map((tag) => {
        let label = articleTagLabel(tag)
        let isActive = active === tag
        let pillClass = clsx(
          'rounded-full px-2.5 py-1 text-xs font-medium',
          linked &&
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:focus-visible:outline-teal-400',
          isActive
            ? 'bg-teal-600 text-white'
            : surface === 'glass'
              ? 'glass text-zinc-800 hover:text-zinc-950 dark:text-zinc-100 dark:hover:text-white'
              : 'bg-zinc-100 text-zinc-700 dark:bg-white/10 dark:text-zinc-200',
          linked && !isActive && surface === 'solid' && 'hover:bg-zinc-200 dark:hover:bg-white/15',
        )

        return (
          <li key={tag}>
            {linked ? (
              <Link
                href={isActive ? '/articles' : `/articles?tag=${tag}`}
                aria-current={isActive ? 'page' : undefined}
                className={pillClass}
              >
                {label}
              </Link>
            ) : (
              <span className={pillClass}>{label}</span>
            )}
          </li>
        )
      })}
    </ul>
  )
}

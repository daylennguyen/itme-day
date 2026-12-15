import clsx from 'clsx'
import { Image } from '@/components/Image'

import type { ArticleWithSlug } from '@/lib/articles'

export function ArticleThumbnail({
  article,
  className,
  sizes,
  priority = false,
}: {
  article: ArticleWithSlug
  className?: string
  sizes: string
  priority?: boolean
}) {
  return (
    <div
      className={clsx(
        'relative aspect-[3/2] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800',
        className,
      )}
    >
      <Image
        src={article.thumbnail}
        alt=""
        fill
        priority={priority}
        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        sizes={sizes}
      />
    </div>
  )
}

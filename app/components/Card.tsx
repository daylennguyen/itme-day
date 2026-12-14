import clsx from 'clsx'
import Link from '@/components/Link'

type CardSurface = 'glass'

function ChevronRightIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6.75 5.75 9.25 8l-2.5 2.25"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Card<T extends React.ElementType = 'div'>({
  as,
  className,
  surface,
  padded = true,
  children,
}: Omit<React.ComponentPropsWithoutRef<T>, 'as' | 'className' | 'surface' | 'padded'> & {
  as?: T
  className?: string
  surface?: CardSurface
  padded?: boolean
}) {
  let Component = as ?? 'div'

  return (
    <Component
      data-surface={surface}
      className={clsx(
        'group relative flex flex-col items-start',
        surface === 'glass' &&
          clsx(
            'rounded-2xl glass transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-white/80 hover:shadow-xl motion-reduce:transition-[box-shadow,border-color] motion-reduce:hover:translate-y-0 dark:hover:border-white/30',
            padded && 'p-6 sm:p-8',
          ),
        className,
      )}
    >
      {children}
    </Component>
  )
}

Card.Link = function CardLink({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof Link>) {
  return (
    <>
      <div className="absolute -inset-x-4 -inset-y-6 z-0 scale-95 bg-zinc-50 opacity-0 transition-[transform,opacity] group-hover:scale-100 group-hover:opacity-100 group-data-[surface=glass]:hidden sm:-inset-x-6 sm:rounded-2xl dark:bg-zinc-800/50" />
      <Link
        className={clsx(
          className,
          'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:focus-visible:outline-teal-400',
        )}
        {...props}
      >
        <span className="absolute -inset-x-4 -inset-y-6 z-20 rounded-2xl group-data-[surface=glass]:inset-0 sm:-inset-x-6 sm:rounded-2xl sm:group-data-[surface=glass]:inset-0" />
        <span className="relative z-10">{children}</span>
      </Link>
    </>
  )
}

Card.Title = function CardTitle<T extends React.ElementType = 'h2'>({
  as,
  href,
  children,
}: Omit<React.ComponentPropsWithoutRef<T>, 'as' | 'href'> & {
  as?: T
  href?: string
}) {
  let Component = as ?? 'h2'

  return (
    <Component className="text-base font-semibold tracking-tight text-balance text-zinc-800 transition-[color] duration-300 group-hover:text-zinc-950 dark:text-zinc-100 dark:group-hover:text-white">
      {href ? <Card.Link href={href}>{children}</Card.Link> : children}
    </Component>
  )
}

Card.Description = function CardDescription({ children }: { children: React.ReactNode }) {
  return (
    <p className="relative z-10 mt-2 text-sm text-pretty text-zinc-600 dark:text-zinc-400">
      {children}
    </p>
  )
}

Card.Cta = function CardCta({
  children,
  tone = 'quiet',
}: {
  children: React.ReactNode
  tone?: 'quiet' | 'teal' | 'cyan'
}) {
  return (
    <div
      aria-hidden="true"
      className={clsx(
        'relative z-10 mt-4 flex items-center text-sm font-medium',
        tone === 'teal' && 'text-teal-600 dark:text-teal-400',
        tone === 'cyan' && 'text-cyan-700 dark:text-cyan-300',
        tone === 'quiet' && 'text-zinc-500 dark:text-zinc-400',
      )}
    >
      {children}
      <ChevronRightIcon className="ml-1 h-4 w-4 stroke-current transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none" />
    </div>
  )
}

Card.Eyebrow = function CardEyebrow<T extends React.ElementType = 'p'>({
  as,
  decorate = false,
  orderFirst = true,
  className,
  children,
  ...props
}: Omit<React.ComponentPropsWithoutRef<T>, 'as' | 'decorate' | 'orderFirst'> & {
  as?: T
  decorate?: boolean
  orderFirst?: boolean
}) {
  let Component = as ?? 'p'

  return (
    <Component
      className={clsx(
        className,
        'relative z-10 mb-3 flex items-center text-sm text-zinc-600 tabular-nums dark:text-zinc-300',
        orderFirst && 'order-first',
        decorate && 'pl-3.5',
      )}
      {...props}
    >
      {decorate && (
        <span className="absolute inset-y-0 left-0 flex items-center" aria-hidden="true">
          <span className="h-4 w-0.5 rounded-full bg-zinc-300 dark:bg-zinc-500" />
        </span>
      )}
      {children}
    </Component>
  )
}

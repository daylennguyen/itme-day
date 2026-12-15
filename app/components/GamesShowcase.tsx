import clsx from 'clsx'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { Image } from '@/components/Image'
import Link from '@/components/Link'
import { SteamIcon } from '@/components/SocialIcons'
import { isDefaultLibraryView, partitionLibrary, recentHero } from '@/lib/library'
import { usePathname } from '@/lib/navigation'
import type { SteamGame, SteamPlayerSummary } from '@/lib/steam.server'
import { gsap, useGSAP } from '@/motion/gsap'
import { useReducedMotion } from '@/motion/useReducedMotion'

function ClockIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm.75-13a.75.75 0 0 0-1.5 0v5c0 .2.08.39.22.53l3 3a.75.75 0 0 0 1.06-1.06l-2.78-2.78V5Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function TrophyIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M5.25 3A2.25 2.25 0 0 0 3 5.25v.75a4.5 4.5 0 0 0 4.28 4.493A6.745 6.745 0 0 0 11.25 14v2.25H9a.75.75 0 0 0 0 1.5h6a.75.75 0 0 0 0-1.5h-2.25V14a6.745 6.745 0 0 0 3.97-3.507A4.5 4.5 0 0 0 21 6V5.25A2.25 2.25 0 0 0 18.75 3h-13.5ZM4.5 5.25a.75.75 0 0 1 .75-.75H6v4.5A3 3 0 0 1 4.5 6v-.75Zm15 0V6a3 3 0 0 1-1.5 3V4.5h.75a.75.75 0 0 1 .75.75ZM8.25 19.5a.75.75 0 0 0 0 1.5h7.5a.75.75 0 0 0 0-1.5H8.25Z" />
    </svg>
  )
}

function GamepadIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2a10 10 0 0 0-10 10c0 4.418 2.865 8.167 6.839 9.49.5.172 1.028-.204 1.028-.73v-1.63a1 1 0 0 1 .553-.894l1.447-.724a1 1 0 0 0 .553-.894V14.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v2.118a1 1 0 0 0 .553.894l1.447.724a1 1 0 0 1 .553.894v1.63c0 .526.528.902 1.028.73A10.003 10.003 0 0 0 22 12 10 10 0 0 0 12 2Zm-5 8a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm3-2a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm3 2a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z" />
    </svg>
  )
}

function SteamDeckIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M5 6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h2V6H5Zm14-1H8v14h11a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3Zm-3.5 10a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
    </svg>
  )
}

function ArrowTopRightIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M5.22 14.78a.75.75 0 0 0 1.06 0l7.22-7.22v5.69a.75.75 0 0 0 1.5 0v-8a.75.75 0 0 0-.75-.75h-8a.75.75 0 0 0 0 1.5h5.69l-7.22 7.22a.75.75 0 0 0 0 1.06Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function SearchIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.452 4.391l3.328 3.329a.75.75 0 1 1-1.06 1.06l-3.329-3.328A7 7 0 0 1 2 9Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function CloseIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 0 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
    </svg>
  )
}

const countFormat = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
})
const hoursFormat = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 1,
})

type GameFilter = 'all' | 'top10' | '100h' | '50h'
type GameSort = 'playtime' | 'name'

function parseFilter(value: string | null): GameFilter {
  if (value === 'top10' || value === '100h' || value === '50h') {
    return value
  }
  return 'all'
}

function parseSort(value: string | null): GameSort {
  if (value === 'name') {
    return 'name'
  }
  return 'playtime'
}

function writeGameParams(
  current: URLSearchParams,
  patch: { q?: string; filter?: GameFilter; sort?: GameSort },
) {
  const params = new URLSearchParams(current.toString())

  if (patch.q !== undefined) {
    const query = patch.q.trim()
    if (query) params.set('q', query)
    else params.delete('q')
  }

  if (patch.filter !== undefined) {
    if (patch.filter === 'all') params.delete('filter')
    else params.set('filter', patch.filter)
  }

  if (patch.sort !== undefined) {
    if (patch.sort === 'playtime') params.delete('sort')
    else params.set('sort', patch.sort)
  }

  return params
}

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:focus-visible:outline-teal-400'

function GameCoverImage({
  game,
  className,
  priority = false,
}: {
  game: SteamGame
  className?: string
  priority?: boolean
}) {
  const [imageError, setImageError] = useState(false)
  const showFallback = !game.hasValidHeader || imageError

  if (showFallback) {
    return (
      <div
        className={clsx(
          'relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-linear-to-br from-zinc-800 via-zinc-900 to-black p-4 text-center',
          className,
        )}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.16),transparent_70%)]" />
        <div className="relative z-10 flex flex-col items-center">
          <GamepadIcon className="h-9 w-9 text-zinc-400 drop-shadow-sm" />
          <span className="mt-2 line-clamp-2 px-2 text-xs font-bold tracking-tight text-zinc-100">
            {game.name}
          </span>
          <span className="mt-1 inline-flex items-center rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-zinc-400">
            Steam Playtest / Beta
          </span>
        </div>
      </div>
    )
  }

  return (
    <Image
      src={game.headerImage}
      alt={game.name}
      fill
      priority={priority}
      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      className={clsx(
        'object-cover object-center transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100',
        className,
      )}
      onError={() => setImageError(true)}
      unoptimized
    />
  )
}

function GameCard({
  game,
  rank,
  topHours,
  remembered = false,
}: {
  game: SteamGame
  rank: number
  topHours: number
  remembered?: boolean
}) {
  const relativePercent = Math.min(
    100,
    Math.max(4, Math.round((game.playtimeHours / (topHours || 1)) * 100)),
  )
  const reduceMotion = useReducedMotion()
  const itemRef = useRef<HTMLLIElement>(null)

  // Cards fade up as they enter the grid (new filter, sort or search results).
  useGSAP(
    () => {
      if (reduceMotion || !itemRef.current) return
      gsap.from(itemRef.current, { autoAlpha: 0, y: 16, duration: 0.3, ease: 'power2.out' })
    },
    { scope: itemRef },
  )

  return (
    <li
      ref={itemRef}
      className="flex min-w-0 [content-visibility:auto] [contain-intrinsic-size:auto_22rem]"
    >
      <Link
        href={game.steamUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${game.name} on Steam`}
        className={clsx(
          focusRing,
          'group relative flex w-full min-w-0 cursor-pointer flex-col rounded-2xl glass transition-[transform,border-color,box-shadow] duration-300 hover:scale-[1.02] hover:shadow-xl',
          remembered
            ? 'hover:border-cyan-400/50 hover:shadow-cyan-500/10'
            : 'hover:border-zinc-400/40 hover:shadow-zinc-900/10',
        )}
      >
        {/* Cover Image Container */}
        <div className="relative aspect-16/9 w-full overflow-hidden bg-zinc-950">
          <GameCoverImage game={game} />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

          {/* Top Badges */}
          <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
            <span
              className={clsx(
                'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold backdrop-blur-md',
                rank === 1
                  ? 'border border-amber-300/60 bg-linear-to-r from-amber-500 to-amber-400 font-bold text-amber-950 shadow-md'
                  : rank === 2
                    ? 'border border-white/60 bg-linear-to-r from-zinc-200 to-zinc-300 font-bold text-zinc-900 shadow-md'
                    : rank === 3
                      ? 'border border-amber-600/60 bg-linear-to-r from-amber-700 to-amber-800 font-bold text-amber-50 shadow-md'
                      : 'border border-white/15 bg-black/65 text-zinc-200',
              )}
            >
              {rank <= 3 && <TrophyIcon className="h-3.5 w-3.5" />}#{rank}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 text-xs font-medium text-white tabular-nums backdrop-blur-md">
              <ClockIcon
                className={remembered ? 'h-3 w-3 text-cyan-300' : 'h-3 w-3 text-zinc-300'}
              />
              {hoursFormat.format(game.playtimeHours)} hrs
            </span>
          </div>

          {/* Bottom Playtime Relative Progress Bar */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1 bg-white/10 backdrop-blur-xs"
          >
            <div
              className={clsx(
                'h-full transition-[width] duration-700 motion-reduce:transition-none',
                remembered ? 'bg-cyan-400' : 'bg-zinc-400 dark:bg-zinc-500',
              )}
              style={{ width: `${relativePercent}%` }}
            />
          </div>
        </div>

        {/* Card Content & Links */}
        <div className="flex w-full flex-1 flex-col p-5">
          <h3
            translate="no"
            className={clsx(
              'line-clamp-1 min-w-0 text-base font-semibold text-balance text-zinc-900 transition-[color] dark:text-zinc-100',
              remembered
                ? 'group-hover:text-cyan-700 dark:group-hover:text-cyan-300'
                : 'group-hover:text-zinc-950 dark:group-hover:text-white',
            )}
          >
            {game.name}
          </h3>

          <div className="mt-1 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span className="tabular-nums">
              {relativePercent}% of #{1} playtime
            </span>
            {game.playtime2WeeksHours && game.playtime2WeeksHours > 0 ? (
              <span className="font-medium text-zinc-600 tabular-nums dark:text-zinc-300">
                +{hoursFormat.format(game.playtime2WeeksHours)}h recently
              </span>
            ) : null}
          </div>

          {/* Card Footer: Anchored with w-full + flex justify-between */}
          <div className="mt-4 flex w-full items-center justify-between border-t border-zinc-100/60 pt-3 text-xs text-zinc-500 dark:border-zinc-800/60 dark:text-zinc-400">
            <div className="flex items-center gap-1.5">
              <SteamIcon className="h-3.5 w-3.5 fill-current opacity-75" />
              <span translate="no">Steam</span>
              {game.playtimeDeckHours && game.playtimeDeckHours > 0 ? (
                <span className="ml-1 inline-flex items-center gap-1 rounded bg-zinc-500/10 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 tabular-nums dark:text-zinc-300">
                  <SteamDeckIcon className="h-3 w-3" />
                  Deck {hoursFormat.format(game.playtimeDeckHours)}h
                </span>
              ) : null}
            </div>

            <span
              className={clsx(
                'inline-flex items-center gap-1 font-medium transition-[color]',
                remembered
                  ? 'text-cyan-700 group-hover:text-cyan-600 dark:text-cyan-300 dark:group-hover:text-cyan-200'
                  : 'text-zinc-500 group-hover:text-zinc-800 dark:text-zinc-400 dark:group-hover:text-zinc-200',
              )}
            >
              <span>Store Page</span>
              <ArrowTopRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
            </span>
          </div>
        </div>
      </Link>
    </li>
  )
}

function rankOf(games: readonly SteamGame[], game: SteamGame) {
  const index = games.findIndex((entry) => entry.appid === game.appid)
  return index >= 0 ? index + 1 : 1
}

function GameGrid({
  games,
  mostPlayed,
  topHours,
  className,
}: {
  games: readonly SteamGame[]
  mostPlayed: readonly SteamGame[]
  topHours: number
  className?: string
}) {
  return (
    <ul
      role="list"
      className={clsx('grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3', className)}
    >
      {games.map((game) => (
        <GameCard
          key={game.appid}
          game={game}
          rank={rankOf(mostPlayed, game)}
          topHours={topHours}
        />
      ))}
    </ul>
  )
}

function LeadGame({ game }: { game: SteamGame }) {
  return (
    <Link
      href={game.steamUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${game.name} on Steam`}
      className={clsx(
        focusRing,
        'group grid gap-6 rounded-3xl glass p-6 transition-[transform,border-color,box-shadow] duration-300 hover:scale-[1.01] hover:border-cyan-400/40 hover:shadow-xl md:grid-cols-[minmax(0,22rem)_1fr] md:items-center',
      )}
    >
      <div className="relative aspect-16/9 overflow-hidden rounded-2xl bg-zinc-950">
        <GameCoverImage game={game} priority />
      </div>
      <div>
        <p className="text-sm font-medium text-cyan-700 dark:text-cyan-300">
          The game with the most hours
        </p>
        <h3
          translate="no"
          className="mt-2 text-3xl font-semibold tracking-tight text-balance text-zinc-900 dark:text-zinc-100"
        >
          {game.name}
        </h3>
        <p className="mt-3 text-2xl font-medium text-cyan-700 tabular-nums dark:text-cyan-300">
          {hoursFormat.format(game.playtimeHours)} hours
        </p>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-700 transition-[color] group-hover:text-cyan-600 dark:text-cyan-300 dark:group-hover:text-cyan-200">
          <SteamIcon className="h-4 w-4 fill-current" />
          Open on Steam
          <ArrowTopRightIcon className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  )
}

function RecentlyPlayedSpotlight({ game }: { game: SteamGame }) {
  return (
    <Link
      href={game.steamUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${game.name} on Steam`}
      className={clsx(
        focusRing,
        'group relative block cursor-pointer rounded-3xl glass p-6 transition-[transform,border-color,box-shadow] duration-300 hover:scale-[1.01] hover:border-zinc-400/40 hover:shadow-xl',
      )}
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-center">
        <div className="relative aspect-16/9 w-full flex-none overflow-hidden rounded-2xl bg-zinc-950 md:w-80">
          <GameCoverImage game={game} />
          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-2.5 py-0.5 text-xs font-semibold text-white shadow-xs backdrop-blur-md">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-white motion-safe:animate-pulse"
              />
              Active in Past 2 Weeks
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-zinc-500/10 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:bg-white/10 dark:text-zinc-200">
                Recently Played
              </span>
              <span aria-hidden="true" className="text-xs text-zinc-400">
                •
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">Last 14 Days</span>
            </div>

            <h3
              translate="no"
              className="mt-2 line-clamp-2 min-w-0 text-xl font-bold tracking-tight text-balance break-words text-zinc-900 transition-[color] group-hover:text-zinc-950 dark:text-zinc-100 dark:group-hover:text-white"
            >
              {game.name}
            </h3>

            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Logged{' '}
              <span className="font-semibold text-zinc-800 tabular-nums dark:text-zinc-100">
                {hoursFormat.format(game.playtime2WeeksHours ?? 0)} hours
              </span>{' '}
              recently across active sessions (
              <span className="tabular-nums">{hoursFormat.format(game.playtimeHours)}</span> total
              hours).
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-[background-color,color] group-hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:group-hover:bg-white">
              <SteamIcon className="h-3.5 w-3.5 fill-current" />
              <span translate="no">View on Steam</span>
              <ArrowTopRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export function GamesShowcase({
  player,
  mostPlayed,
  recentlyPlayed,
  stats,
}: {
  player: SteamPlayerSummary | null
  mostPlayed: SteamGame[]
  recentlyPlayed: SteamGame[]
  stats: {
    totalGames: number
    totalHours: number
    topGameHours: number
  }
}) {
  const searchInputId = useId()
  const navigate = useNavigate()
  const pathname = usePathname()
  const [searchParams] = useSearchParams()
  const urlQuery = searchParams.get('q') ?? ''
  const filter = parseFilter(searchParams.get('filter'))
  const sortBy = parseSort(searchParams.get('sort'))
  const [search, setSearch] = useState(urlQuery)
  const [syncedQuery, setSyncedQuery] = useState(urlQuery)
  const searchParamsRef = useRef(new URLSearchParams(searchParams.toString()))
  const pendingHref = useRef<string | null>(null)
  const pendingQueryRef = useRef<string | null>(null)
  const visibleQuery = searchParams.toString()
  const visibleHref = visibleQuery ? `${pathname}?${visibleQuery}` : pathname
  const urlUpdateIsStale = pendingHref.current !== null && pendingHref.current !== visibleHref

  if (urlQuery !== syncedQuery && !urlUpdateIsStale) {
    setSyncedQuery(urlQuery)
    const writtenQuery = pendingQueryRef.current
    pendingQueryRef.current = null
    // A debounced search can land after the field has moved on. Keep the newer text.
    if (writtenQuery !== urlQuery || search === urlQuery) {
      setSearch(urlQuery)
    }
  }

  function commitParams(patch: { q?: string; filter?: GameFilter; sort?: GameSort }) {
    const params = writeGameParams(searchParamsRef.current, patch)
    const query = params.toString()
    const href = query ? `${pathname}?${query}` : pathname
    const previousQuery = searchParamsRef.current.toString()
    const previousHref = previousQuery ? `${pathname}?${previousQuery}` : pathname
    if (href === previousHref) return

    searchParamsRef.current = params
    pendingHref.current = href
    if (patch.q !== undefined) pendingQueryRef.current = patch.q.trim()
    void navigate(href, { preventScrollReset: true })
  }

  useEffect(() => {
    const current = searchParams.toString()
    const currentHref = current ? `${pathname}?${current}` : pathname
    if (pendingHref.current && pendingHref.current !== currentHref) {
      return
    }
    pendingHref.current = null
    searchParamsRef.current = new URLSearchParams(current)
  }, [pathname, searchParams])

  // biome-ignore lint/correctness/useExhaustiveDependencies: commitParams reads the latest params ref; recreating it would restart the debounce.
  useEffect(() => {
    if (search === urlQuery) return

    const timeout = window.setTimeout(() => {
      commitParams({ q: search })
    }, 200)

    return () => window.clearTimeout(timeout)
  }, [search, urlQuery])

  const filteredGames = useMemo(() => {
    let result = [...mostPlayed]

    if (search.trim()) {
      const q = search.toLowerCase().trim()
      result = result.filter((g) => g.name.toLowerCase().includes(q))
    }

    if (filter === 'top10') {
      result = result.slice(0, 10)
    } else if (filter === '100h') {
      result = result.filter((g) => g.playtimeHours >= 100)
    } else if (filter === '50h') {
      result = result.filter((g) => g.playtimeHours >= 50)
    }

    if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name))
    } else {
      result.sort((a, b) => b.playtimeForever - a.playtimeForever)
    }

    return result
  }, [mostPlayed, search, filter, sortBy])

  const top100Count = useMemo(
    () => mostPlayed.filter((g) => g.playtimeHours >= 100).length,
    [mostPlayed],
  )
  const top50Count = useMemo(
    () => mostPlayed.filter((g) => g.playtimeHours >= 50).length,
    [mostPlayed],
  )
  const collapseRest = isDefaultLibraryView({
    search,
    filter,
    sort: sortBy,
  })
  const library = partitionLibrary(filteredGames, collapseRest)
  const heroRecent = recentHero(recentlyPlayed)
  const showRecent = heroRecent !== null && heroRecent.appid !== library.lead?.appid

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Profile & Live Status Header */}
      <div className="relative overflow-hidden rounded-3xl glass p-6 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          {/* Player Identity */}
          <div className="flex items-center gap-5">
            <div className="relative">
              {player?.avatarFull ? (
                <Image
                  src={player.avatarFull}
                  alt={player.personaName}
                  width={72}
                  height={72}
                  className={clsx(
                    'rounded-2xl ring-2 transition-shadow duration-300',
                    player.isOnline
                      ? 'shadow-[0_0_15px_rgba(16,185,129,0.3)] ring-emerald-500/50'
                      : 'ring-zinc-200/50 dark:ring-white/10',
                  )}
                  unoptimized
                />
              ) : (
                <div className="flex h-18 w-18 items-center justify-center rounded-2xl bg-zinc-200 dark:bg-zinc-800">
                  <SteamIcon className="h-10 w-10 fill-zinc-500" />
                </div>
              )}
              {player && (
                <span
                  aria-hidden="true"
                  className={clsx(
                    'absolute -right-1 -bottom-1 h-4 w-4 rounded-full border-2 border-white dark:border-zinc-900',
                    player.currentlyPlaying
                      ? 'bg-emerald-500 motion-safe:animate-pulse'
                      : player.isOnline
                        ? 'bg-emerald-500'
                        : 'bg-zinc-400',
                  )}
                />
              )}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  translate="no"
                  className="text-xl font-bold text-balance text-zinc-900 dark:text-zinc-100"
                >
                  {player?.personaName || 'Daylen'}
                </h2>
                {player?.currentlyPlaying ? (
                  <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-600 ring-1 ring-emerald-500/30 dark:bg-emerald-500/20 dark:text-emerald-400">
                    <span
                      aria-hidden="true"
                      className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500 motion-safe:animate-pulse"
                    />
                    In-Game: {player.currentlyPlaying.gameName}
                  </span>
                ) : (
                  <span
                    className={clsx(
                      'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1',
                      player?.isOnline
                        ? 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/30 dark:bg-emerald-500/20 dark:text-emerald-300'
                        : 'bg-zinc-100 text-zinc-600 ring-zinc-300/50 dark:bg-zinc-800 dark:text-zinc-400 dark:ring-zinc-700',
                    )}
                  >
                    {player?.statusLabel || 'Offline'}
                  </span>
                )}
              </div>
              <p className="mt-1 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span translate="no">Steam</span>
                <span>Community Member</span>
                <span aria-hidden="true">•</span>
                <Link
                  href={player?.profileUrl || 'https://steamcommunity.com/id/itmeday'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={clsx(
                    focusRing,
                    'inline-flex items-center gap-1 rounded-sm font-medium text-zinc-700 transition-[color] hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white',
                  )}
                >
                  <SteamIcon className="h-3.5 w-3.5 fill-current" />
                  <span translate="no">itmeday</span>
                  <ArrowTopRightIcon className="h-3 w-3" />
                </Link>
              </p>
            </div>
          </div>

          {/* Aggregate Stats */}
          <div className="grid grid-cols-3 gap-4 border-t border-zinc-200/50 pt-4 sm:gap-6 md:border-t-0 md:pt-0 dark:border-zinc-700/50">
            <div className="text-left md:text-right">
              <div className="text-2xl font-bold tracking-tight text-zinc-900 tabular-nums dark:text-zinc-100">
                {countFormat.format(stats.totalGames)}
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">Games Owned</div>
            </div>

            <div className="text-left md:text-right">
              <div className="text-2xl font-bold tracking-tight text-zinc-900 tabular-nums dark:text-zinc-100">
                {hoursFormat.format(stats.totalHours)}
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">Total Hours</div>
            </div>

            <div className="text-left md:text-right">
              <div className="text-2xl font-bold tracking-tight text-zinc-900 tabular-nums dark:text-zinc-100">
                {hoursFormat.format(stats.topGameHours)}h
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">Top Game</div>
            </div>
          </div>
        </div>
      </div>

      {collapseRest && library.lead ? (
        <section>
          <h2 className="mb-4 text-xl font-bold tracking-tight text-balance text-zinc-800 dark:text-zinc-100">
            Most Hours
          </h2>
          <LeadGame game={library.lead} />
          {library.visible.length > 0 ? (
            <ul role="list" className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {library.visible.map((game) => (
                <GameCard
                  key={game.appid}
                  game={game}
                  rank={rankOf(mostPlayed, game)}
                  topHours={stats.topGameHours}
                />
              ))}
            </ul>
          ) : null}
        </section>
      ) : null}

      {showRecent && heroRecent ? (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-balance text-zinc-800 dark:text-zinc-100">
              Recent Activity
            </h2>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              At least an hour in the last 14 days
            </span>
          </div>
          <RecentlyPlayedSpotlight game={heroRecent} />
        </section>
      ) : null}

      {/* Interactive Controls & Filters */}
      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-balance text-zinc-800 dark:text-zinc-100">
              {collapseRest ? 'The Rest of the Library' : 'All-Time Most Played'}
            </h2>
            <p aria-live="polite" className="text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
              {collapseRest
                ? `${countFormat.format((library.lead ? 1 : 0) + library.visible.length)} featured, ${countFormat.format(library.hidden.length)} more`
                : `Showing ${countFormat.format(filteredGames.length)} of ${countFormat.format(mostPlayed.length)} titles`}
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <label htmlFor={searchInputId} className="sr-only">
              Search games
            </label>
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              id={searchInputId}
              type="search"
              name="q"
              value={search}
              autoComplete="off"
              spellCheck={false}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search games…"
              className={clsx(
                focusRing,
                'w-full rounded-full glass py-1.5 pr-8 pl-9 text-base text-zinc-800 transition-[border-color,box-shadow] placeholder:text-zinc-400 sm:text-sm dark:text-zinc-200 [&::-webkit-search-cancel-button]:hidden',
              )}
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className={clsx(
                  focusRing,
                  'absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200',
                )}
                aria-label="Clear search"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Pills & Sort Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['all', `All (${countFormat.format(mostPlayed.length)})`],
                ['top10', 'Top 10'],
                ['100h', `100+ Hours (${countFormat.format(top100Count)})`],
                ['50h', `50+ Hours (${countFormat.format(top50Count)})`],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={filter === value}
                onClick={() => commitParams({ filter: value })}
                className={clsx(
                  focusRing,
                  'inline-flex min-h-10 items-center rounded-full px-3.5 py-1.5 text-xs font-medium transition-[background-color,color,box-shadow,border-color]',
                  filter === value
                    ? 'bg-zinc-900 text-white shadow-xs dark:bg-white dark:text-zinc-900'
                    : 'glass text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span>Sort by:</span>
            <button
              type="button"
              aria-pressed={sortBy === 'playtime'}
              onClick={() => commitParams({ sort: 'playtime' })}
              className={clsx(
                focusRing,
                'inline-flex min-h-10 items-center rounded-md px-2 font-medium transition-[color,background-color]',
                sortBy === 'playtime'
                  ? 'text-zinc-900 underline underline-offset-4 dark:text-white'
                  : 'hover:text-zinc-800 dark:hover:text-zinc-200',
              )}
            >
              Hours
            </button>
            <span aria-hidden="true">•</span>
            <button
              type="button"
              aria-pressed={sortBy === 'name'}
              onClick={() => commitParams({ sort: 'name' })}
              className={clsx(
                focusRing,
                'inline-flex min-h-10 items-center rounded-md px-2 font-medium transition-[color,background-color]',
                sortBy === 'name'
                  ? 'text-zinc-900 underline underline-offset-4 dark:text-white'
                  : 'hover:text-zinc-800 dark:hover:text-zinc-200',
              )}
            >
              Name
            </button>
          </div>
        </div>

        {/* Card Grid with Framer Motion animations */}
        {filteredGames.length > 0 ? (
          collapseRest ? (
            library.hidden.length > 0 ? (
              <details className="group">
                <summary
                  className={clsx(
                    focusRing,
                    'inline-flex min-h-11 cursor-pointer list-none items-center text-sm font-semibold text-teal-600 marker:content-none dark:text-teal-400 [&::-webkit-details-marker]:hidden',
                  )}
                >
                  <span className="group-open:hidden">
                    Show {countFormat.format(library.hidden.length)} more titles
                  </span>
                  <span className="hidden group-open:inline">Hide the rest</span>
                </summary>
                <GameGrid
                  games={library.hidden}
                  mostPlayed={mostPlayed}
                  topHours={stats.topGameHours}
                  className="mt-6"
                />
              </details>
            ) : null
          ) : (
            <GameGrid games={filteredGames} mostPlayed={mostPlayed} topHours={stats.topGameHours} />
          )
        ) : (
          <div className="rounded-3xl glass py-16 text-center">
            <GamepadIcon className="mx-auto h-10 w-10 text-zinc-400/60" />
            <h3 className="mt-3 text-base font-semibold text-balance text-zinc-800 dark:text-zinc-200">
              No Matching Games Found
            </h3>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              No games match &#8220;{search}&#8221;. Clear the search or choose a broader filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('')
                commitParams({ q: '', filter: 'all' })
              }}
              className={clsx(
                focusRing,
                'mt-4 rounded-full bg-teal-500/10 px-4 py-1.5 text-xs font-semibold text-teal-600 transition-[background-color] hover:bg-teal-500/20 dark:text-teal-400',
              )}
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  )
}

export type PlayedTitle = {
  appid: number
  name: string
  playtimeHours: number
  playtime2WeeksHours?: number
}

export type NamedProject = {
  name: string
}

/** Hours below this stay out of the games hero. */
export const SPOTLIGHT_MIN_HOURS = 1

/** Lead title, then two large cards, before the rest collapses. */
export const VISIBLE_LIBRARY_COUNT = 3

export function isDefaultLibraryView(state: { search: string; filter: string; sort: string }) {
  return state.search.trim() === '' && state.filter === 'all' && state.sort === 'playtime'
}

export function recentHero<T extends PlayedTitle>(games: readonly T[]): T | null {
  const game = games[0]
  if (!game) return null
  const recentHours = game.playtime2WeeksHours ?? 0
  if (recentHours < SPOTLIGHT_MIN_HOURS) return null
  return game
}

export function partitionLibrary<T>(games: readonly T[], collapseRest: boolean) {
  const lead = games[0] ?? null
  if (!collapseRest) {
    return { lead, visible: games.slice(1), hidden: [] as T[] }
  }
  return {
    lead,
    visible: games.slice(1, VISIBLE_LIBRARY_COUNT),
    hidden: games.slice(VISIBLE_LIBRARY_COUNT),
  }
}

export function arrangeProjects<T extends NamedProject>(projects: readonly T[]) {
  const lead = projects.find((project) => project.name === 'Gobby') ?? null
  const rest = projects.filter((project) => project.name !== 'Gobby')
  return { lead, rest }
}

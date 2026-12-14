import { describe, expect, it } from 'vitest'

import {
  arrangeProjects,
  isDefaultLibraryView,
  type PlayedTitle,
  partitionLibrary,
  recentHero,
} from './library'

function title(partial: Partial<PlayedTitle> & Pick<PlayedTitle, 'appid' | 'name'>): PlayedTitle {
  return {
    playtimeHours: 0,
    ...partial,
  }
}

describe('recentHero', () => {
  it('drops a sub-hour session from the hero slot', () => {
    expect(
      recentHero([
        title({
          appid: 1,
          name: 'Bills Must Be Paid',
          playtimeHours: 0.1,
          playtime2WeeksHours: 0.1,
        }),
      ]),
    ).toBeNull()
  })

  it('keeps a recent game once it has at least an hour', () => {
    const game = title({
      appid: 730,
      name: 'Counter-Strike 2',
      playtimeHours: 950.2,
      playtime2WeeksHours: 4,
    })
    expect(recentHero([game])).toBe(game)
  })
})

describe('partitionLibrary', () => {
  const games = [1, 2, 3, 4, 5].map((appid) =>
    title({ appid, name: `Game ${appid}`, playtimeHours: 100 - appid }),
  )

  it('leads with the most-played title and collapses the tail', () => {
    const parts = partitionLibrary(games, true)
    expect(parts.lead?.name).toBe('Game 1')
    expect(parts.visible.map((game) => game.name)).toEqual(['Game 2', 'Game 3'])
    expect(parts.hidden).toHaveLength(2)
  })

  it('shows every match when a search or filter is active', () => {
    const parts = partitionLibrary(games, false)
    expect(parts.visible).toHaveLength(4)
    expect(parts.hidden).toHaveLength(0)
  })
})

describe('isDefaultLibraryView', () => {
  it('is the unsorted, unfiltered library', () => {
    expect(isDefaultLibraryView({ search: '', filter: 'all', sort: 'playtime' })).toBe(true)
    expect(
      isDefaultLibraryView({
        search: 'hades',
        filter: 'all',
        sort: 'playtime',
      }),
    ).toBe(false)
  })
})

describe('arrangeProjects', () => {
  it('puts Gobby alone on the first row', () => {
    const { lead, rest } = arrangeProjects([
      { name: 'rng-react-components' },
      { name: 'Gobby' },
      { name: 'CKTree' },
    ])
    expect(lead?.name).toBe('Gobby')
    expect(rest.map((project) => project.name)).toEqual(['rng-react-components', 'CKTree'])
  })
})

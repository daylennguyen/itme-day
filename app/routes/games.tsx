import { GamesShowcase } from '@/components/GamesShowcase'
import { SimpleLayout } from '@/components/SimpleLayout'
import { pageMeta } from '@/lib/seo'
import { getSteamData } from '@/lib/steam.server'

import type { Route } from './+types/games'

// Runs at build time only (pre-render). The Steam key never reaches the browser; a daily rebuild refreshes it.
export async function loader() {
  return await getSteamData()
}

export const meta = () =>
  pageMeta({
    title: 'Games',
    description: 'The games with the most hours, then the rest of the library.',
    path: '/games',
  })

export default function GamesPage({ loaderData }: Route.ComponentProps) {
  let { player, mostPlayed, recentlyPlayed, stats } = loaderData
  return (
    <SimpleLayout
      title="Games I’ve sunk the most hours into."
      intro="The title with the most hours comes first. The rest of the library is underneath."
    >
      <GamesShowcase
        player={player}
        mostPlayed={mostPlayed}
        recentlyPlayed={recentlyPlayed}
        stats={stats}
      />
    </SimpleLayout>
  )
}

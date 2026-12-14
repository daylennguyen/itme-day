import fs from 'node:fs'

export interface SteamGame {
  appid: number
  name: string
  playtimeForever: number // in minutes
  playtimeHours: number // in hours (1 decimal place)
  playtime2Weeks?: number // in minutes
  playtime2WeeksHours?: number // in hours (1 decimal place)
  playtimeDeckHours?: number
  headerImage: string
  hasValidHeader: boolean
  capsuleImage: string
  iconUrl?: string
  lastPlayed?: Date | null
  steamUrl: string
}

export interface SteamPlayerSummary {
  steamId: string
  personaName: string
  profileUrl: string
  avatar: string
  avatarMedium: string
  avatarFull: string
  personaState: number // 0: Offline, 1: Online, 2: Busy, 3: Away, 4: Snooze, 5: Trade, 6: Play
  statusLabel: string
  isOnline: boolean
  currentlyPlaying?: {
    gameName: string
    gameId?: string
  }
}

export interface SteamData {
  player: SteamPlayerSummary | null
  mostPlayed: SteamGame[]
  recentlyPlayed: SteamGame[]
  stats: {
    totalGames: number
    totalHours: number
    topGameHours: number
  }
}

function resolveSteamConfig() {
  let apiKey = process.env.STEAM_WEB_API_KEY
  let steamId = process.env.STEAM_ID || '76561198012571121'

  if (!apiKey) {
    try {
      const externalEnvPath = 'G:\\.env.steam'
      if (fs.existsSync(externalEnvPath)) {
        const content = fs.readFileSync(externalEnvPath, 'utf8')
        const match = content.match(/STEAM_WEB_API_KEY\s*=\s*([A-Za-z0-9]+)/)
        if (match?.[1]) {
          apiKey = match[1].trim()
        }
      }
    } catch {
      // Ignore read errors
    }
  }

  return { apiKey, steamId }
}

function getStatusLabel(state: number, gameName?: string): { label: string; isOnline: boolean } {
  if (gameName) {
    return { label: `Playing ${gameName}`, isOnline: true }
  }
  switch (state) {
    case 1:
      return { label: 'Online', isOnline: true }
    case 2:
      return { label: 'Busy', isOnline: true }
    case 3:
      return { label: 'Away', isOnline: true }
    case 4:
      return { label: 'Snooze', isOnline: true }
    case 5:
      return { label: 'Looking to Trade', isOnline: true }
    case 6:
      return { label: 'Looking to Play', isOnline: true }
    default:
      return { label: 'Offline', isOnline: false }
  }
}

function transformRawGame(raw: {
  appid: number
  name: string
  playtime_forever: number
  playtime_2weeks?: number
  playtime_deck_forever?: number
  img_icon_url?: string
  rtime_last_played?: number
}): SteamGame {
  const hours = Math.round((raw.playtime_forever / 60) * 10) / 10
  const recentHours = raw.playtime_2weeks
    ? Math.round((raw.playtime_2weeks / 60) * 10) / 10
    : undefined
  const deckHours = raw.playtime_deck_forever
    ? Math.round((raw.playtime_deck_forever / 60) * 10) / 10
    : undefined

  return {
    appid: raw.appid,
    name: raw.name,
    playtimeForever: raw.playtime_forever,
    playtimeHours: hours,
    playtime2Weeks: raw.playtime_2weeks,
    playtime2WeeksHours: recentHours,
    playtimeDeckHours: deckHours,
    headerImage: `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${raw.appid}/header.jpg`,
    hasValidHeader: true, // Will be verified in getSteamData
    capsuleImage: `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${raw.appid}/library_600x900_2x.jpg`,
    iconUrl: raw.img_icon_url
      ? `https://media.steampowered.com/steamcommunity/public/images/apps/${raw.appid}/${raw.img_icon_url}.jpg`
      : undefined,
    lastPlayed: raw.rtime_last_played ? new Date(raw.rtime_last_played * 1000) : null,
    steamUrl: `https://store.steampowered.com/app/${raw.appid}`,
  }
}

async function verifyHeaderImage(appid: number): Promise<boolean> {
  // Known playtest / private SDK appids without public CDN store assets
  if (appid === 4421010) return false
  try {
    const res = await fetch(
      `https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${appid}/header.jpg`,
      { method: 'HEAD' },
    )
    return res.ok
  } catch {
    return false
  }
}

export async function getSteamData(): Promise<SteamData> {
  const { apiKey, steamId } = resolveSteamConfig()

  if (!apiKey || !steamId) {
    return getFallbackSteamData()
  }

  try {
    const fetchOptions: RequestInit = {}

    const [summaryRes, ownedRes, recentRes] = await Promise.all([
      fetch(
        `https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v0002/?key=${apiKey}&steamids=${steamId}`,
        fetchOptions,
      ).catch(() => null),
      fetch(
        `https://api.steampowered.com/IPlayerService/GetOwnedGames/v0001/?key=${apiKey}&steamid=${steamId}&include_appinfo=1&include_played_free_games=1&format=json`,
        fetchOptions,
      ).catch(() => null),
      fetch(
        `https://api.steampowered.com/IPlayerService/GetRecentlyPlayedGames/v0001/?key=${apiKey}&steamid=${steamId}&format=json`,
        fetchOptions,
      ).catch(() => null),
    ])

    let player: SteamPlayerSummary | null = null
    if (summaryRes?.ok) {
      const summaryJson = await summaryRes.json()
      const rawPlayer = summaryJson.response?.players?.[0]
      if (rawPlayer) {
        const gameName = rawPlayer.gameextrainfo
        const { label, isOnline } = getStatusLabel(rawPlayer.personastate, gameName)
        player = {
          steamId: rawPlayer.steamid,
          personaName: rawPlayer.personaname,
          profileUrl:
            rawPlayer.profileurl || `https://steamcommunity.com/profiles/${rawPlayer.steamid}`,
          avatar: rawPlayer.avatar,
          avatarMedium: rawPlayer.avatarmedium,
          avatarFull: rawPlayer.avatarfull,
          personaState: rawPlayer.personastate,
          statusLabel: label,
          isOnline,
          currentlyPlaying: gameName
            ? {
                gameName,
                gameId: rawPlayer.gameid,
              }
            : undefined,
        }
      }
    }

    let mostPlayed: SteamGame[] = []
    let totalGames = 0
    let totalMinutes = 0

    if (ownedRes?.ok) {
      const ownedJson = await ownedRes.json()
      const rawGames: Array<{
        appid: number
        name: string
        playtime_forever: number
        playtime_deck_forever?: number
        img_icon_url?: string
        rtime_last_played?: number
      }> = ownedJson.response?.games || []

      totalGames = ownedJson.response?.game_count || rawGames.length
      totalMinutes = rawGames.reduce((acc, g) => acc + (g.playtime_forever || 0), 0)

      const sorted = [...rawGames].sort(
        (a, b) => (b.playtime_forever || 0) - (a.playtime_forever || 0),
      )

      mostPlayed = sorted.slice(0, 30).map(transformRawGame)
    }

    let recentlyPlayed: SteamGame[] = []
    if (recentRes?.ok) {
      const recentJson = await recentRes.json()
      const rawRecent = recentJson.response?.games || []
      recentlyPlayed = rawRecent.map(transformRawGame)
    }

    // Verify all header images so broken ones are flagged ahead of time
    await Promise.all([
      ...mostPlayed.map(async (g) => {
        g.hasValidHeader = await verifyHeaderImage(g.appid)
      }),
      ...recentlyPlayed.map(async (g) => {
        g.hasValidHeader = await verifyHeaderImage(g.appid)
      }),
    ])

    const totalHours = Math.round(totalMinutes / 60)
    const topGameHours = mostPlayed[0]?.playtimeHours || 0

    return {
      player,
      mostPlayed: mostPlayed.length > 0 ? mostPlayed : getFallbackSteamData().mostPlayed,
      recentlyPlayed,
      stats: {
        totalGames: totalGames || 403,
        totalHours: totalHours || 6559,
        topGameHours,
      },
    }
  } catch (err) {
    console.error('Failed to fetch Steam data:', err)
    return getFallbackSteamData()
  }
}

function getFallbackSteamData(): SteamData {
  const fallbackRaw = [
    { appid: 730, name: 'Counter-Strike 2', playtime_forever: 57014 },
    { appid: 3405340, name: 'Megabonk', playtime_forever: 43596 },
    { appid: 686060, name: 'Mewgenics', playtime_forever: 21666 },
    { appid: 807120, name: 'Iratus: Lord of the Dead', playtime_forever: 15984 },
    { appid: 1086940, name: "Baldur's Gate 3", playtime_forever: 14322 },
    { appid: 244210, name: 'Assetto Corsa', playtime_forever: 13842 },
    { appid: 440, name: 'Team Fortress 2', playtime_forever: 10920 },
    { appid: 1105670, name: 'The Last Spell', playtime_forever: 10620 },
    { appid: 45760, name: 'Ultra Street Fighter IV', playtime_forever: 10422 },
    { appid: 570, name: 'Dota 2', playtime_forever: 9480 },
    { appid: 289070, name: "Sid Meier's Civilization VI", playtime_forever: 8840 },
    { appid: 230410, name: 'Warframe', playtime_forever: 7650 },
  ]

  const mostPlayed = fallbackRaw.map(transformRawGame)

  return {
    player: {
      steamId: '76561198012571121',
      personaName: 'it me day 🐢',
      profileUrl: 'https://steamcommunity.com/id/itmeday/',
      avatar: 'https://avatars.steamstatic.com/a3acae24a29c5b6629a38b1bfcc0a9c78969d187.jpg',
      avatarMedium:
        'https://avatars.steamstatic.com/a3acae24a29c5b6629a38b1bfcc0a9c78969d187_medium.jpg',
      avatarFull:
        'https://avatars.steamstatic.com/a3acae24a29c5b6629a38b1bfcc0a9c78969d187_full.jpg',
      personaState: 1,
      statusLabel: 'Online',
      isOnline: true,
    },
    mostPlayed,
    recentlyPlayed: [],
    stats: {
      totalGames: 403,
      totalHours: 6559,
      topGameHours: mostPlayed[0]?.playtimeHours || 950.2,
    },
  }
}

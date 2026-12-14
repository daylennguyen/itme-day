export type ProjectPoster = 'gobby' | 'dice' | 'hub' | 'tree' | 'archive'

export type Project = {
  name: string
  description: string
  href: string
  label: string
  poster: ProjectPoster
}

export const projects: readonly Project[] = [
  {
    name: 'Gobby',
    description:
      'An AI dungeon master for solo Dungeons & Dragons. It rolls the dice and keeps the scene moving.',
    href: 'https://gobby.itme.day/',
    label: 'gobby.itme.day',
    poster: 'gobby',
  },
  {
    name: 'rng-react-components',
    description: 'A React library of dice, coins, wheels, and a D20 roller.',
    href: 'https://github.com/itmedotday/rng-react-components',
    label: 'github.com',
    poster: 'dice',
  },
  {
    name: 'itme.day',
    description: 'The hub where the current experiments live.',
    href: 'https://itme.day',
    label: 'itme.day',
    poster: 'hub',
  },
  {
    name: 'CKTree',
    description: 'A family-tree visualizer for CryptoKitties lineages.',
    href: 'https://github.com/daylennguyen/CryptokittiesFamilyTree',
    label: 'github.com',
    poster: 'tree',
  },
  {
    name: 'daylen.net',
    description: 'The first personal site, now archived on Gatsby and Netlify CMS.',
    href: 'https://rerun-daylennet.vercel.app/',
    label: 'rerun-daylennet.vercel.app',
    poster: 'archive',
  },
]

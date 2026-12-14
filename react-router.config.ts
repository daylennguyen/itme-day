import { readdirSync } from 'node:fs'

import type { Config } from '@react-router/dev/config'

const articleSlugs = readdirSync('content/articles', { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)

export const prerenderPaths = [
  '/',
  '/about',
  '/articles',
  '/projects',
  '/games',
  ...articleSlugs.map((slug) => `/articles/${slug}`),
  '/feed.xml',
  '/sitemap.xml',
  '/robots.txt',
  '/404',
]

export default {
  ssr: false,
  prerender: prerenderPaths,
} satisfies Config

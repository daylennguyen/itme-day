import { index, type RouteConfig, route } from '@react-router/dev/routes'

export default [
  index('routes/home.tsx'),
  route('about', 'routes/about.tsx'),
  route('articles', 'routes/articles._index.tsx'),
  route('articles/:slug', 'routes/articles.$slug.tsx'),
  route('projects', 'routes/projects.tsx'),
  route('games', 'routes/games.tsx'),
  route('feed.xml', 'routes/feed.xml.ts'),
  route('sitemap.xml', 'routes/sitemap.xml.ts'),
  route('robots.txt', 'routes/robots.txt.ts'),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig

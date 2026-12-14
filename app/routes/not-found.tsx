import { NotFound } from '@/components/NotFound'
import { pageMeta } from '@/lib/seo'

export const meta = () => [
  ...pageMeta({ title: 'Page Not Found', path: '/404' }),
  { name: 'robots', content: 'noindex' },
]

/** Catch-all. Pre-rendered at /404 and copied to 404.html, which Vercel serves for unknown paths. */
export default function NotFoundRoute() {
  return <NotFound />
}

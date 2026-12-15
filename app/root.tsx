import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import { Layout as SiteLayout } from '@/components/Layout'
import { NotFound } from '@/components/NotFound'
import { Providers } from '@/lib/providers'
import { siteUrl } from '@/lib/seo'
import { themeColor, themeScript } from '@/lib/theme'

import type { Route } from './+types/root'
import 'lenis/dist/lenis.css'
import './styles/app.css'

export const links: Route.LinksFunction = () => [
  { rel: 'icon', href: '/icon.png', type: 'image/png' },
  {
    rel: 'alternate',
    type: 'application/rss+xml',
    title: 'Daylen Nguyen',
    href: `${siteUrl}/feed.xml`,
  },
  { rel: 'preconnect', href: 'https://shared.cloudflare.steamstatic.com' },
]

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className="dark h-full antialiased"
      style={{ colorScheme: 'dark' }}
      suppressHydrationWarning
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content={themeColor.dark} />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static, first-party theme script that must run before paint */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Meta />
        <Links />
      </head>
      <body className="flex h-full bg-zinc-50 dark:bg-black">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return (
    <Providers>
      <div className="flex w-full">
        <SiteLayout>
          <Outlet />
        </SiteLayout>
      </div>
    </Providers>
  )
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let notFound = isRouteErrorResponse(error) && error.status === 404
  return (
    <Providers>
      <div className="flex w-full">
        <SiteLayout>
          {notFound ? (
            <NotFound />
          ) : (
            <NotFound
              code="Error"
              title="Something went wrong"
              message="Sorry, this page hit an error. Try again in a moment."
            />
          )}
        </SiteLayout>
      </div>
    </Providers>
  )
}

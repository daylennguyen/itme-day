import { getAllArticles } from '@/lib/articles'
import { absoluteUrl } from '@/lib/seo'

const pages = ['/', '/about', '/articles', '/projects', '/games']

export async function loader() {
  let articles = await getAllArticles()
  let urls = [
    ...pages.map((path) => ({ loc: absoluteUrl(path), lastmod: undefined as string | undefined })),
    ...articles.map((article) => ({
      loc: absoluteUrl(`/articles/${article.slug}`),
      lastmod: article.date,
    })),
  ]
  let body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(({ loc, lastmod }) => `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`
  return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8' } })
}

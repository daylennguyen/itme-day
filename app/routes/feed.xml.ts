import { Feed } from 'feed'

import { getAllArticles } from '@/lib/articles'
import { absoluteUrl, defaultDescription, siteName, siteUrl } from '@/lib/seo'

export async function loader() {
  let author = { name: siteName, email: 'daylen@itme.day', link: siteUrl }
  let feed = new Feed({
    title: siteName,
    description: defaultDescription,
    author,
    id: siteUrl,
    link: siteUrl,
    language: 'en',
    image: absoluteUrl('/icon.png'),
    favicon: absoluteUrl('/icon.png'),
    copyright: `All rights reserved ${new Date().getFullYear()}`,
    feedLinks: { rss2: absoluteUrl('/feed.xml') },
  })

  for (let article of await getAllArticles()) {
    let url = absoluteUrl(`/articles/${article.slug}`)
    feed.addItem({
      title: article.title,
      id: url,
      link: url,
      description: article.description,
      image: absoluteUrl(article.thumbnail.img.src),
      author: [author],
      date: new Date(article.date),
    })
  }

  return new Response(feed.rss2(), {
    headers: { 'content-type': 'application/xml; charset=utf-8' },
  })
}

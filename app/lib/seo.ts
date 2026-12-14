import type { MetaDescriptor } from 'react-router'

export const siteUrl = (import.meta.env.VITE_SITE_URL ?? 'https://itme.day').replace(/\/$/, '')

export const siteName = 'Daylen Nguyen'
export const defaultTitle = 'Daylen Nguyen - Software development engineer'
export const defaultDescription =
  'I’m Daylen, a software development engineer in Seattle. I build small, useful things and care about clean code, dice, and goblins.'
export const defaultImage = '/og-default.jpg'

export function absoluteUrl(path: string) {
  return path.startsWith('http') ? path : `${siteUrl}${path.startsWith('/') ? '' : '/'}${path}`
}

/** Title, description, canonical, Open Graph and Twitter tags for one page. */
export function pageMeta({
  title,
  description = defaultDescription,
  path,
  image = defaultImage,
  type = 'website',
  publishedTime,
}: {
  title?: string
  description?: string
  path: string
  image?: string
  type?: 'website' | 'article'
  publishedTime?: string
}): MetaDescriptor[] {
  let fullTitle = title ? `${title} - ${siteName}` : defaultTitle
  let url = absoluteUrl(path)
  let imageUrl = absoluteUrl(image)
  return [
    { title: fullTitle },
    { name: 'description', content: description },
    { tagName: 'link', rel: 'canonical', href: url },
    { property: 'og:type', content: type },
    { property: 'og:site_name', content: siteName },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:image', content: imageUrl },
    ...(publishedTime ? [{ property: 'article:published_time', content: publishedTime }] : []),
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: fullTitle },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: imageUrl },
  ]
}

export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Daylen Nguyen',
  url: siteUrl,
  jobTitle: 'Software Development Engineer',
  address: { '@type': 'PostalAddress', addressLocality: 'Seattle', addressRegion: 'WA' },
  sameAs: [
    'https://github.com/daylennguyen',
    'https://www.linkedin.com/in/daylen-nguyen/',
    'https://www.instagram.com/itmedaylen/',
  ],
}

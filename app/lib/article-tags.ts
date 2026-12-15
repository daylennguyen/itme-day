export const articleTags = {
  'side-projects': 'Side Projects',
  ai: 'AI',
  games: 'Games',
  react: 'React',
  'open-source': 'Open Source',
  'ai-images': 'AI Images',
  'ai-video': 'AI Video',
  prompting: 'Prompting',
  blocking: 'Blocking',
  qa: 'QA',
  references: 'References',
} as const

export type ArticleTag = keyof typeof articleTags

export function isArticleTag(tag: string): tag is ArticleTag {
  return Object.hasOwn(articleTags, tag)
}

export function parseArticleTags(tags: readonly string[] | undefined, slug: string): ArticleTag[] {
  if (!tags || tags.length === 0) {
    throw new Error(`Article ${slug} needs at least one tag`)
  }

  return tags.map((tag) => {
    if (!isArticleTag(tag)) {
      throw new Error(`Unknown tag "${tag}" on ${slug}`)
    }
    return tag
  })
}

export function articleTagLabel(tag: ArticleTag) {
  return articleTags[tag]
}

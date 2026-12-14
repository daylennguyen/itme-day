import { describe, expect, it } from 'vitest'

import { articleTagLabel, isArticleTag, parseArticleTags } from './article-tags'

describe('parseArticleTags', () => {
  it('accepts known tags', () => {
    expect(parseArticleTags(['ai-video', 'qa'], 'prove-the-clip')).toEqual(['ai-video', 'qa'])
    expect(articleTagLabel('ai-video')).toBe('AI Video')
  })

  it('rejects an unknown tag', () => {
    expect(() => parseArticleTags(['nope'], 'example')).toThrow(/Unknown tag/)
  })

  it('rejects an article with no tags', () => {
    expect(() => parseArticleTags([], 'example')).toThrow(/at least one tag/)
    expect(isArticleTag('react')).toBe(true)
    expect(isArticleTag('nope')).toBe(false)
  })
})

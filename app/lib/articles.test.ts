import { describe, expect, it } from 'vitest'

import { compareArticles } from './compare-articles'

describe('compareArticles', () => {
  it('puts a newer date first', () => {
    const newer = { date: '2026-11-13', slug: 'prove-the-clip' }
    const older = { date: '2026-11-09', slug: 'viewer-relative-handedness' }
    expect(compareArticles(older, newer)).toBeGreaterThan(0)
    expect(compareArticles(newer, older)).toBeLessThan(0)
  })

  it('breaks a same-day tie by slug', () => {
    const blocking = { date: '2026-11-13', slug: 'check-the-blocking' }
    const clip = { date: '2026-11-13', slug: 'prove-the-clip' }
    expect([clip, blocking].sort(compareArticles).map((article) => article.slug)).toEqual([
      'check-the-blocking',
      'prove-the-clip',
    ])
  })
})

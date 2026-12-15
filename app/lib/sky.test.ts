import { describe, expect, it } from 'vitest'

import { hexToRgb, navDirection } from './sky'

describe('hexToRgb', () => {
  it('reads six-digit colours', () => {
    expect(hexToRgb('#ff8000')).toEqual([1, 128 / 255, 0])
  })

  it('expands three-digit colours', () => {
    expect(hexToRgb('#fff')).toEqual([1, 1, 1])
    expect(hexToRgb('000')).toEqual([0, 0, 0])
  })
})

describe('navDirection', () => {
  it('goes forward to later sections and back to earlier ones', () => {
    expect(navDirection('/', '/about')).toBe(1)
    expect(navDirection('/games', '/articles')).toBe(-1)
  })

  it('treats an article as deeper than the list', () => {
    expect(navDirection('/articles', '/articles/some-post')).toBe(1)
    expect(navDirection('/articles/some-post', '/articles')).toBe(-1)
  })

  it('is zero for the same place', () => {
    expect(navDirection('/about', '/about/')).toBe(0)
  })
})

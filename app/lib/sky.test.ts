import { describe, expect, it } from 'vitest'

import { hexToRgb } from './sky'

describe('hexToRgb', () => {
  it('reads six-digit colours', () => {
    expect(hexToRgb('#ff8000')).toEqual([1, 128 / 255, 0])
  })

  it('expands three-digit colours', () => {
    expect(hexToRgb('#fff')).toEqual([1, 1, 1])
    expect(hexToRgb('000')).toEqual([0, 0, 0])
  })
})

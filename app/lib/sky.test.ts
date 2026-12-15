import { describe, expect, it } from 'vitest'

import { beamFrame, hexToRgb, scrollProgress } from './sky'

describe('hexToRgb', () => {
  it('reads six-digit colours', () => {
    expect(hexToRgb('#ff8000')).toEqual([1, 128 / 255, 0])
  })

  it('expands three-digit colours', () => {
    expect(hexToRgb('#fff')).toEqual([1, 1, 1])
    expect(hexToRgb('000')).toEqual([0, 0, 0])
  })
})

describe('scrollProgress', () => {
  it('maps the scroll range to 0..1', () => {
    expect(scrollProgress(0, 3000, 1000)).toBe(0)
    expect(scrollProgress(1000, 3000, 1000)).toBe(0.5)
    expect(scrollProgress(2000, 3000, 1000)).toBe(1)
  })

  it('clamps overscroll', () => {
    expect(scrollProgress(-50, 3000, 1000)).toBe(0)
    expect(scrollProgress(2500, 3000, 1000)).toBe(1)
  })

  it('is 0 on a page that does not scroll', () => {
    expect(scrollProgress(0, 800, 1000)).toBe(0)
  })
})

describe('beamFrame', () => {
  const beam = { x: 50, start: 0.2, end: 0.6, length: 40 }

  it('waits above the viewport before its window', () => {
    expect(beamFrame(beam, 0.1, 800)).toEqual({ y: -40, visible: false, hit: false })
  })

  it('falls through the viewport during its window', () => {
    const frame = beamFrame(beam, 0.4, 800)
    expect(frame.y).toBeCloseTo(-40 + 0.5 * 800)
    expect(frame.visible).toBe(true)
    expect(frame.hit).toBe(false)
  })

  it('rests its tip on the bottom edge and hides once it hits', () => {
    expect(beamFrame(beam, 0.6, 800)).toEqual({ y: 760, visible: false, hit: true })
    expect(beamFrame(beam, 1, 800).hit).toBe(true)
  })
})

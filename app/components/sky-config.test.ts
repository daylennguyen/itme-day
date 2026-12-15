import { describe, expect, it } from 'vitest'

import { SKIES } from './SkyBackground'
import { BEAMS } from './ui/background-beams-with-collision'

describe('sky palettes', () => {
  it('has a starless day sky and a starry night sky', () => {
    expect(SKIES.light.stars).toBe(0)
    expect(SKIES.dark.stars).toBe(1)
  })

  it('uses hex colours the shader can read', () => {
    for (const sky of Object.values(SKIES)) {
      for (const colour of [sky.skyTopColor, sky.skyBottomColor, sky.cloudColor, sky.sunColor]) {
        expect(colour).toMatch(/^#[0-9a-f]{6}$/i)
      }
    }
  })
})

describe('beam windows', () => {
  it('fall within the page and land before it ends', () => {
    for (const beam of BEAMS) {
      expect(beam.start).toBeGreaterThanOrEqual(0)
      expect(beam.end).toBeGreaterThan(beam.start)
      expect(beam.end).toBeLessThanOrEqual(1)
      expect(beam.x).toBeGreaterThanOrEqual(0)
      expect(beam.x).toBeLessThanOrEqual(100)
    }
  })

  it('keep a beam landing near the bottom of the page', () => {
    expect(Math.max(...BEAMS.map((beam) => beam.end))).toBeGreaterThan(0.95)
  })

  it('use a different column for each beam', () => {
    expect(new Set(BEAMS.map((beam) => beam.x)).size).toBe(BEAMS.length)
  })
})

import { describe, expect, it } from 'vitest'

import { SKIES } from './SkyBackground'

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

import { type RefObject, useRef } from 'react'

import { useGSAP } from './gsap'
import { applyPreset, type PresetName } from './presets'

/**
 * Attach a motion preset to an element: `const ref = useReveal<HTMLDivElement>('fadeUp')`.
 * `useGSAP` scopes and reverts everything on unmount, so callers never clean up by hand.
 */
export function useReveal<T extends HTMLElement>(preset: PresetName): RefObject<T | null> {
  let ref = useRef<T>(null)
  useGSAP(
    () => {
      if (ref.current) applyPreset(ref.current, preset)
    },
    { scope: ref },
  )
  return ref
}

/** Same as `useReveal`, for markup you can't attach a hook to (MDX, mapped lists): `<Reveal preset="fadeUp">`. */
export { Reveal } from './Reveal'

import { useEffect, useRef, useState } from 'react'

import { Image } from '@/components/Image'
import { useWavePause } from '@/components/WavePause'
import { useHydrated } from '@/lib/useHydrated'
import { ScrollTrigger, useGSAP } from '@/motion/gsap'

import { FRAMES_QUERY } from './heroAssets'
import poster from './poster.png'
import { ScrollFrames } from './ScrollFrames'
import { ScrollVideo } from './ScrollVideo'

type Mode = 'still' | 'video' | 'frames'

function useHeroMode(): Mode {
  let hydrated = useHydrated()
  let [mode, setMode] = useState<Mode>('still')

  useEffect(() => {
    if (!hydrated) return
    let saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ===
      true
    // The clip only moves when the reader scrolls, so it stays on under reduced motion
    // (Windows with animations off reports reduced motion). Save-Data gets the still.
    if (saveData) {
      setMode('still')
      return
    }
    let query = window.matchMedia(FRAMES_QUERY)
    let update = () => setMode(query.matches ? 'frames' : 'video')
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [hydrated])

  return mode
}

/**
 * The home page background: a fixed, full-screen clip that only moves when you scroll.
 * Scroll progress across `trackRef` (the whole home page) maps to a position in the clip.
 * Nothing autoplays; the poster is the first paint and the Save-Data still.
 */
export function ScrollHero({ trackRef }: { trackRef: React.RefObject<HTMLElement | null> }) {
  let mode = useHeroMode()
  let progress = useRef(0)
  let { setHidden } = useWavePause()

  // The clip is opaque, so the animated wave behind it can stop while home is open.
  useEffect(() => {
    setHidden(true)
    return () => setHidden(false)
  }, [setHidden])

  useGSAP(
    () => {
      if (mode === 'still' || !trackRef.current) return
      ScrollTrigger.create({
        trigger: trackRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          progress.current = self.progress
        },
      })
    },
    { dependencies: [mode] },
  )

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-[5] overflow-hidden bg-black"
    >
      <Image src={poster} alt="" fill priority sizes="100vw" className="object-cover" />
      {mode === 'video' ? <ScrollVideo progress={progress} /> : null}
      {mode === 'frames' ? <ScrollFrames progress={progress} /> : null}
      {/* Keeps text and glass cards readable over bright frames. */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/60" />
    </div>
  )
}

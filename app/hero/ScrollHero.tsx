import { useEffect, useRef } from 'react'

import { CloudShader } from '@/components/ui/cloud-shader'
import { useWavePause } from '@/components/WavePause'
import { useTheme } from '@/lib/theme'
import { ScrollTrigger } from '@/motion/gsap'

/** Light theme: a clear day. Dark theme: night with stars and moonlit clouds. */
const SKIES = {
  light: {
    skyTopColor: '#2f6fb8',
    skyBottomColor: '#a8d3f2',
    cloudColor: '#ffffff',
    sunColor: '#fff2d6',
    stars: 0,
  },
  dark: {
    skyTopColor: '#03050f',
    skyBottomColor: '#14204a',
    cloudColor: '#7d88ad',
    sunColor: '#b9c6ff',
    stars: 1,
  },
} as const

/**
 * The home page background: a fixed, full-screen cloud shader that only moves when you scroll.
 * Scroll progress across `trackRef` (the whole home page) drives the clouds. Nothing moves on
 * its own, so it stays on under reduced motion (Windows with animations off reports it).
 */
export function ScrollHero({ trackRef }: { trackRef: React.RefObject<HTMLElement | null> }) {
  let progress = useRef(0)
  let { resolvedTheme } = useTheme()
  let sky = SKIES[resolvedTheme ?? 'dark']
  let { setHidden } = useWavePause()

  // The sky is opaque, so the animated wave behind it can stop while home is open.
  useEffect(() => {
    setHidden(true)
    return () => setHidden(false)
  }, [setHidden])

  // A passive effect, not a layout effect: the parent's ref is attached only after the
  // children's layout effects have run.
  useEffect(() => {
    if (!trackRef.current) return
    let trigger = ScrollTrigger.create({
      trigger: trackRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        progress.current = self.progress
      },
    })
    return () => trigger.kill()
  }, [trackRef])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-[5] overflow-hidden">
      <CloudShader
        progress={progress}
        className="h-full w-full"
        {...sky}
      />
      {/* Keeps text and glass cards readable over bright clouds. */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-white/30 dark:from-black/30 dark:to-black/45" />
    </div>
  )
}

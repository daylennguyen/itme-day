import { useEffect, useRef } from 'react'

import { CloudShader } from '@/components/ui/cloud-shader'
import { useTheme } from '@/lib/theme'
import { ScrollTrigger } from '@/motion/gsap'

/** Light theme: a clear day. Dark theme: night with stars and moonlit clouds. */
export const SKIES = {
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
 * The site background on every page: a fixed, full-screen cloud shader that only moves when you
 * scroll. Scrolling down makes the clouds rise past, like falling through them. Nothing moves on its own, so it
 * stays on under reduced motion (Windows with animations off reports it).
 */
export function SkyBackground() {
  let progress = useRef(0)
  let { resolvedTheme } = useTheme()
  let sky = SKIES[resolvedTheme ?? 'dark']

  // Measured from the top of the document to the bottom of the scroll range, so it fits any page;
  // MotionProvider refreshes ScrollTrigger on each route change, which re-measures `max`.
  useEffect(() => {
    let trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        // Viewport heights scrolled, so clouds pass at the same speed on short and long pages.
        progress.current = self.scroll() / window.innerHeight
      },
    })
    return () => trigger.kill()
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <CloudShader progress={progress} className="h-full w-full" {...sky} />
      {/* Keeps text and glass cards readable over bright clouds. */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-white/30 dark:from-black/30 dark:to-black/45" />
    </div>
  )
}

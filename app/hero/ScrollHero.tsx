import { useEffect, useRef } from 'react'

import { CloudShader } from '@/components/ui/cloud-shader'
import { useWavePause } from '@/components/WavePause'
import { ScrollTrigger } from '@/motion/gsap'

/**
 * The home page background: a fixed, full-screen cloud shader that only moves when you scroll.
 * Scroll progress across `trackRef` (the whole home page) drives the clouds. Nothing moves on
 * its own, so it stays on under reduced motion (Windows with animations off reports it).
 */
export function ScrollHero({ trackRef }: { trackRef: React.RefObject<HTMLElement | null> }) {
  let progress = useRef(0)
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
        skyTopColor="#1e1145"
        skyBottomColor="#7c5cc4"
        cloudColor="#f3eeff"
        sunColor="#f5c6ec"
      />
      {/* Keeps text and glass cards readable over bright clouds. */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/45" />
    </div>
  )
}

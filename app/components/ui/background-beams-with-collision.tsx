import { useEffect, useRef } from 'react'

import { gsap } from '@/motion/gsap'

type Beam = {
  /** Horizontal position, % of the viewport width. */
  x: number
  /** Scroll progress (0..1) at which the beam drops in from above the viewport. */
  start: number
  /** Scroll progress at which it hits the bottom of the viewport and bursts. */
  end: number
  /** Beam length in px. */
  length: number
}

// Staggered windows across the whole page, so there is always a beam or two falling and
// bursts keep happening on the way down, with the last ones landing as the page ends.
const BEAMS: Beam[] = [
  { x: 6, start: 0, end: 0.16, length: 56 },
  { x: 71, start: 0.04, end: 0.22, length: 96 },
  { x: 24, start: 0.1, end: 0.3, length: 80 },
  { x: 88, start: 0.18, end: 0.36, length: 48 },
  { x: 45, start: 0.24, end: 0.44, length: 72 },
  { x: 13, start: 0.32, end: 0.5, length: 40 },
  { x: 60, start: 0.38, end: 0.58, length: 88 },
  { x: 35, start: 0.46, end: 0.64, length: 48 },
  { x: 80, start: 0.52, end: 0.72, length: 64 },
  { x: 4, start: 0.6, end: 0.78, length: 72 },
  { x: 52, start: 0.66, end: 0.86, length: 56 },
  { x: 93, start: 0.72, end: 0.9, length: 80 },
  { x: 28, start: 0.78, end: 0.96, length: 64 },
  { x: 66, start: 0.84, end: 0.99, length: 48 },
]

/**
 * Thin beams of light that fall faster than the page scrolls and burst into sparks when they
 * hit the bottom of the screen, then vanish. Like the clouds, nothing moves on its own: each
 * beam follows scroll progress through its own window, the last landing as the page ends.
 * Scrolling back up brings them back. Being input-driven, it stays on under reduced motion
 * (Windows with animations off reports it).
 */
export function BackgroundBeamsWithCollision() {
  let layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let layer = layerRef.current
    if (!layer) return
    let beams = [...layer.querySelectorAll<HTMLElement>('[data-beam]')]
    let landed = BEAMS.map(() => false)
    let last = ""
    let primed = false

    let explode = (beam: Beam, floor: number) => {
      let spark = document.createElement('div')
      spark.className = 'absolute'
      spark.style.left = `${beam.x}%`
      spark.style.top = `${floor}px`
      layer.append(spark)

      let glow = document.createElement('div')
      glow.className =
        'absolute -top-1 left-0 h-1 w-20 -translate-x-1/2 rounded-full bg-gradient-to-r from-transparent via-indigo-500 to-transparent blur-sm dark:via-sky-300'
      spark.append(glow)

      let tl = gsap.timeline({ onComplete: () => spark.remove() })
      tl.fromTo(glow, { opacity: 1, scaleX: 0.4 }, { opacity: 0, scaleX: 1.5, duration: 1.2 })
      for (let i = 0; i < 20; i++) {
        let dot = document.createElement('span')
        dot.className =
          'absolute top-0 left-0 h-1 w-1 rounded-full bg-gradient-to-b from-indigo-500 to-purple-500 dark:from-sky-200 dark:to-violet-300'
        spark.append(dot)
        tl.fromTo(
          dot,
          { x: 0, y: 0, opacity: 1 },
          {
            x: gsap.utils.random(-48, 48),
            y: gsap.utils.random(-60, -10),
            opacity: 0,
            duration: gsap.utils.random(0.5, 1.8),
            ease: 'power2.out',
          },
          0,
        )
      }
    }

    let tick = () => {
      let pageHeight = document.documentElement.scrollHeight
      let maxScroll = pageHeight - window.innerHeight
      let scroll = window.scrollY
      let key = `${scroll}:${pageHeight}:${window.innerHeight}`
      if (key === last) return
      last = key
      let progress = maxScroll > 0 ? Math.min(1, Math.max(0, scroll / maxScroll)) : 0

      BEAMS.forEach((beam, index) => {
        let el = beams[index]
        if (!el) return
        let t = (progress - beam.start) / (beam.end - beam.start)
        let falling = t > 0 && t < 1
        // Screen position: from just above the top to resting on the bottom edge at t = 1.
        let y = -beam.length + Math.min(1, Math.max(0, t)) * window.innerHeight
        el.style.transform = `translate3d(0, ${y}px, 0)`
        el.style.opacity = falling ? '1' : '0'

        let hit = t >= 1
        // No bursts for beams already past on the first frame (e.g. a reload halfway down).
        if (hit && !landed[index] && primed) explode(beam, window.innerHeight)
        landed[index] = hit
      })
      primed = true
    }

    tick()
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [])

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-[5] overflow-hidden"
    >
      {BEAMS.map((beam) => (
        <div
          key={beam.x}
          data-beam
          className="absolute top-0 w-px rounded-full bg-gradient-to-t from-indigo-500 via-purple-500 to-transparent opacity-0 will-change-transform dark:from-sky-200 dark:via-violet-300"
          style={{ left: `${beam.x}%`, height: beam.length }}
        />
      ))}
    </div>
  )
}

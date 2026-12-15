import { useEffect, useRef } from 'react'

import { gsap } from '@/motion/gsap'

type Beam = {
  /** Horizontal position, % of the viewport width. */
  x: number
  /** Scroll progress (0..1) at which the beam starts falling from above the page top. */
  start: number
  /** Beam length in px. */
  length: number
}

const BEAMS: Beam[] = [
  { x: 4, start: 0, length: 56 },
  { x: 13, start: 0.35, length: 40 },
  { x: 24, start: 0.1, length: 88 },
  { x: 35, start: 0.55, length: 48 },
  { x: 47, start: 0.2, length: 72 },
  { x: 58, start: 0.65, length: 40 },
  { x: 69, start: 0.05, length: 96 },
  { x: 80, start: 0.45, length: 52 },
  { x: 91, start: 0.25, length: 80 },
]

/**
 * Thin beams of light that fall down the page as you scroll and burst into sparks when they hit
 * the very bottom of the page. Like the clouds, nothing moves on its own: each beam's place on
 * the page follows scroll progress, starting at its own point and landing on the page floor
 * exactly when the reader reaches the end. Scrolling back up lifts them again. Being input-driven,
 * it stays on under reduced motion (Windows with animations off reports it).
 */
export function BackgroundBeamsWithCollision() {
  let layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let layer = layerRef.current
    if (!layer) return
    let beams = [...layer.querySelectorAll<HTMLElement>('[data-beam]')]
    let landed = BEAMS.map(() => false)
    let last = Number.NaN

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
      let key = scroll * 1e6 + pageHeight
      if (key === last) return
      last = key
      let progress = maxScroll > 0 ? Math.min(1, Math.max(0, scroll / maxScroll)) : 0
      // The page floor, in viewport coordinates (it reaches the viewport bottom at progress 1).
      let floor = pageHeight - scroll

      BEAMS.forEach((beam, index) => {
        let el = beams[index]
        if (!el) return
        let t = Math.min(1, Math.max(0, (progress - beam.start) / (1 - beam.start)))
        // Position on the page: from just above the top to resting on the floor.
        let pageY = -beam.length + t * pageHeight
        el.style.transform = `translate3d(0, ${pageY - scroll}px, 0)`
        el.style.opacity = t > 0 ? '1' : '0'

        let atFloor = t >= 1
        if (atFloor && !landed[index]) explode(beam, floor)
        landed[index] = atFloor
      })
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

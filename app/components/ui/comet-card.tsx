import clsx from 'clsx'
import { useRef } from 'react'

import { gsap, useGSAP } from '@/motion/gsap'
import { useReducedMotion } from '@/motion/useReducedMotion'

/** A photo card that tilts toward the pointer with a moving glare. GSAP `quickTo` keeps it springy without React re-renders. */
export const CometCard = ({
  rotateDepth = 17.5,
  translateDepth = 20,
  className,
  children,
}: {
  rotateDepth?: number
  translateDepth?: number
  className?: string
  children: React.ReactNode
}) => {
  let ref = useRef<HTMLDivElement>(null)
  let glareRef = useRef<HTMLDivElement>(null)
  let reduceMotion = useReducedMotion()

  let { contextSafe } = useGSAP({ scope: ref })

  let move = contextSafe((xPct: number, yPct: number) => {
    let el = ref.current
    if (!el) return
    let options = { duration: 0.5, ease: 'power3.out', overwrite: 'auto' as const }
    gsap.to(el, {
      rotateX: yPct * 2 * rotateDepth,
      rotateY: -xPct * 2 * rotateDepth,
      x: xPct * 2 * translateDepth,
      y: -yPct * 2 * translateDepth,
      ...options,
    })
    gsap.to(glareRef.current, {
      '--glare-x': `${(xPct + 0.5) * 100}%`,
      '--glare-y': `${(yPct + 0.5) * 100}%`,
      ...options,
    })
  })

  let lift = contextSafe((scale: number, z: number) => {
    if (reduceMotion) return
    gsap.to(ref.current, { scale, z, duration: 0.2, ease: 'power2.out' })
  })

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return
    let rect = ref.current.getBoundingClientRect()
    move(
      (event.clientX - rect.left) / rect.width - 0.5,
      (event.clientY - rect.top) / rect.height - 0.5,
    )
  }

  return (
    <div className={clsx('perspective-distant transform-3d', className)}>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: pointer-only tilt; purely decorative. */}
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => lift(1.03, 50)}
        onMouseLeave={() => {
          move(0, 0)
          lift(1, 0)
        }}
        onPointerDown={() => lift(0.98, 20)}
        onPointerUp={() => lift(1.03, 50)}
        style={{
          boxShadow:
            '0px 22px 35px -20px rgba(15, 23, 42, 0.5), 0px 12px 20px -16px rgba(15, 23, 42, 0.35)',
        }}
        className="relative rounded-2xl select-none will-change-transform"
      >
        {children}
        <div
          ref={glareRef}
          className="pointer-events-none absolute inset-0 z-50 h-full w-full rounded-[16px] mix-blend-overlay"
          style={
            {
              '--glare-x': '50%',
              '--glare-y': '50%',
              background:
                'radial-gradient(circle at var(--glare-x) var(--glare-y), rgba(255, 255, 255, 0.9) 10%, rgba(255, 255, 255, 0.75) 20%, rgba(255, 255, 255, 0) 80%)',
              opacity: 0.6,
            } as React.CSSProperties
          }
        />
      </div>
    </div>
  )
}

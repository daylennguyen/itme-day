import { useRef } from 'react'

import { useWavePause } from '@/components/WavePause'
import { gsap, useGSAP } from '@/motion/gsap'
import { useReducedMotion } from '@/motion/useReducedMotion'

const KEYFRAMES = [
  'M0,160 C320,300,420,240,640,160 C880,80,1200,220,1440,200 V320 H0 Z',
  'M0,200 C320,100,420,260,640,200 C880,140,1200,180,1440,240 V320 H0 Z',
] as const

function WavePath({ index, playing }: { index: number; playing: boolean }) {
  let pathRef = useRef<SVGPathElement>(null)
  let tweenRef = useRef<gsap.core.Tween | null>(null)

  // One looping morph per layer; each layer is a little faster than the one behind it.
  useGSAP(() => {
    tweenRef.current = gsap.to(pathRef.current, {
      attr: { d: KEYFRAMES[1] },
      duration: (8 - index * 1.5) / 2,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      paused: true,
    })
  })

  useGSAP(
    () => {
      if (playing) tweenRef.current?.play()
      else tweenRef.current?.pause()
    },
    { dependencies: [playing] },
  )

  return (
    <path
      ref={pathRef}
      fill={`url(#wave-grad-${index})`}
      stroke="rgba(255,255,255,0.15)"
      strokeWidth={1}
      d={KEYFRAMES[0]}
    />
  )
}

export function GeminiWave() {
  let reduceMotion = useReducedMotion()
  let { paused, hidden } = useWavePause()
  let playing = !reduceMotion && !paused && !hidden

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, var(--wave-bg-from), var(--wave-bg-to))',
      }}
    >
      <div
        className="absolute inset-0 opacity-80"
        style={{
          background: 'radial-gradient(70% 45% at 18% 8%, var(--wave-to), transparent 62%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-90"
        style={{
          background: 'radial-gradient(120% 80% at 50% 100%, var(--wave-via), transparent 70%)',
        }}
      />
      {[0, 1, 2].map((index) => (
        <svg
          key={index}
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-[92vh] w-full"
          style={{ opacity: 0.7 - index * 0.2 }}
        >
          <defs>
            <linearGradient id={`wave-grad-${index}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--wave-to)" />
              <stop offset="50%" stopColor="var(--wave-via)" />
              <stop offset="100%" stopColor="var(--wave-bg-from)" />
            </linearGradient>
          </defs>
          <WavePath index={index} playing={playing} />
        </svg>
      ))}
    </div>
  )
}

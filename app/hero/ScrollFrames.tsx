import { useRef } from 'react'

import { gsap, useGSAP } from '@/motion/gsap'

import { HERO_FRAME_COUNT, heroFrameUrl } from './heroAssets'

/** Every 8th frame first, so the whole clip scrubs coarsely almost at once, then the gaps. */
function loadOrder(count: number) {
  let order: number[] = []
  for (let step of [8, 4, 2, 1]) {
    for (let i = 0; i < count; i += step) if (!order.includes(i)) order.push(i)
  }
  return order
}

/** Phones: decoded WebP frames drawn to a canvas, cover-fit, nearest loaded frame wins. */
export function ScrollFrames({ progress }: { progress: React.RefObject<number> }) {
  let canvasRef = useRef<HTMLCanvasElement>(null)

  useGSAP(() => {
    let canvas = canvasRef.current
    let ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let frames: (ImageBitmap | null)[] = Array(HERO_FRAME_COUNT).fill(null)
    let cancelled = false
    let drawn = -1

    async function load() {
      for (let index of loadOrder(HERO_FRAME_COUNT)) {
        if (cancelled) return
        try {
          let blob = await (await fetch(heroFrameUrl(index))).blob()
          frames[index] = await createImageBitmap(blob)
          drawn = -1
        } catch {
          // A missed frame falls back to its nearest neighbour.
        }
      }
    }

    function resize() {
      if (!canvas) return
      let dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
      drawn = -1
    }

    function nearest(index: number) {
      for (let d = 0; d < HERO_FRAME_COUNT; d++) {
        let before = frames[index - d]
        if (before) return { frame: before, at: index - d }
        let after = frames[index + d]
        if (after) return { frame: after, at: index + d }
      }
      return null
    }

    function tick() {
      if (!canvas || !ctx) return
      let wanted = Math.round(progress.current * (HERO_FRAME_COUNT - 1))
      let hit = nearest(wanted)
      if (!hit || hit.at === drawn) return
      let { frame } = hit
      let scale = Math.max(canvas.width / frame.width, canvas.height / frame.height)
      let w = frame.width * scale
      let h = frame.height * scale
      ctx.drawImage(frame, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h)
      drawn = hit.at
    }

    resize()
    window.addEventListener('resize', resize)
    gsap.ticker.add(tick)
    void load()

    return () => {
      cancelled = true
      gsap.ticker.remove(tick)
      window.removeEventListener('resize', resize)
      for (let frame of frames) frame?.close()
    }
  })

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
}

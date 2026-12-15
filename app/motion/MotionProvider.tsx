import { type LenisRef, ReactLenis, useLenis } from 'lenis/react'
import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

import { gsap, ScrollTrigger } from './gsap'

/** Every Lenis scroll event moves ScrollTrigger in the same frame. */
function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update)
  return null
}

/**
 * New route: jump to the top (or the hash target, which honors the html
 * scroll-padding-top) without smoothing, then let
 * ScrollTrigger re-measure once the new page has painted.
 */
function RouteScrollReset() {
  let { pathname, hash } = useLocation()
  let lenis = useLenis()

  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname is the trigger; reset scroll on every route change.
  useEffect(() => {
    if (!lenis) return
    if (hash) {
      lenis.scrollTo(hash, { immediate: true })
    } else {
      lenis.scrollTo(0, { immediate: true })
    }
    let frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, lenis])

  return null
}

/**
 * Smooth scrolling on every page. Lower `lerp` = longer glide (Lenis default is 0.1).
 * Scrolling only follows the reader's input, so it stays smooth under reduced motion too:
 * Windows with animations off reports reduced motion.
 */
const LENIS_OPTIONS = {
  autoRaf: false,
  anchors: true,
  lerp: 0.075,
  smoothWheel: true,
  respectReducedMotion: false,
}

/** One frame loop for the whole site: GSAP's ticker drives Lenis, Lenis drives ScrollTrigger. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  let lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    function tick(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // Fonts and late images change layout; re-measure triggers when they settle.
    let refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)

    return () => {
      gsap.ticker.remove(tick)
      window.removeEventListener('load', refresh)
    }
  }, [])

  return (
    <ReactLenis root ref={lenisRef} options={LENIS_OPTIONS}>
      <ScrollTriggerSync />
      <RouteScrollReset />
      {children}
    </ReactLenis>
  )
}

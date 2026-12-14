import { gsap, ScrollTrigger, SplitText } from './gsap'
import { REDUCED_MOTION_QUERY } from './useReducedMotion'

export type PresetName = 'fadeUp' | 'stagger' | 'parallax' | 'splitReveal'

type Preset = (element: HTMLElement) => void

const START = 'top 85%'

/** Each preset builds its tweens for full motion, and only `gsap.set`s the end state when reduced motion is on. */
const presets: Record<PresetName, { full: Preset; reduced: Preset }> = {
  fadeUp: {
    full: (el) => {
      gsap.from(el, {
        autoAlpha: 0,
        y: 32,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: START, once: true },
      })
    },
    reduced: (el) => {
      gsap.set(el, { autoAlpha: 1, y: 0 })
    },
  },
  stagger: {
    full: (el) => {
      gsap.from(el.children, {
        autoAlpha: 0,
        y: 24,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: START, once: true },
      })
    },
    reduced: (el) => {
      gsap.set(el.children, { autoAlpha: 1, y: 0 })
    },
  },
  parallax: {
    full: (el) => {
      let depth = Number(el.dataset.parallax ?? 12)
      gsap.fromTo(
        el,
        { yPercent: -depth / 2 },
        {
          yPercent: depth / 2,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      )
    },
    reduced: (el) => {
      gsap.set(el, { yPercent: 0 })
    },
  },
  splitReveal: {
    full: (el) => {
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 0.9,
            ease: 'power4.out',
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: START, once: true },
          }),
      })
    },
    reduced: () => {},
  },
}

/**
 * Run a preset on an element. Call it inside `useGSAP` so everything it creates
 * (tweens, ScrollTriggers, SplitText) is reverted on unmount.
 */
export function applyPreset(element: HTMLElement, name: PresetName) {
  let preset = presets[name]
  let mm = gsap.matchMedia()
  mm.add(
    { reduce: REDUCED_MOTION_QUERY, full: `not all and ${REDUCED_MOTION_QUERY}` },
    (context) => {
      if (context.conditions?.reduce) preset.reduced(element)
      else preset.full(element)
    },
  )
  return mm
}

export { ScrollTrigger }

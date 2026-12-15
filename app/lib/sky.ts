/** Pure helpers behind the cloud sky and the falling beams, kept here so they can be unit tested. */

/** `#rgb` or `#rrggbb` to 0..1 channels for a WebGL uniform. */
export function hexToRgb(hex: string): [number, number, number] {
  let value = hex.replace('#', '')
  if (value.length === 3) value = [...value].map((c) => c + c).join('')
  let n = Number.parseInt(value, 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

/** Scroll position as 0..1 of the page's scroll range; 0 when the page doesn't scroll. */
export function scrollProgress(scroll: number, pageHeight: number, viewportHeight: number) {
  let maxScroll = pageHeight - viewportHeight
  if (maxScroll <= 0) return 0
  return Math.min(1, Math.max(0, scroll / maxScroll))
}

export type Beam = {
  /** Horizontal position, % of the viewport width. */
  x: number
  /** Scroll progress (0..1) at which the beam drops in from above the viewport. */
  start: number
  /** Scroll progress at which it hits the bottom of the viewport and bursts. */
  end: number
  /** Beam length in px. */
  length: number
}

/**
 * Where a beam is on screen for a scroll progress: above the top before `start`, falling through
 * its window, and `hit` (burst, then hidden) once progress reaches `end`.
 */
export function beamFrame(beam: Beam, progress: number, viewportHeight: number) {
  let t = (progress - beam.start) / (beam.end - beam.start)
  let clamped = Math.min(1, Math.max(0, t))
  return {
    y: -beam.length + clamped * viewportHeight,
    visible: t > 0 && t < 1,
    hit: t >= 1,
  }
}

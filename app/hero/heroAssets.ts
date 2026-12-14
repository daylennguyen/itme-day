/** Scroll-scrubbed hero assets. Re-encode with scripts/encode-hero.sh; keep these numbers in step with its output. */
export const HERO_VIDEO = '/hero/scrub.mp4'
export const HERO_FRAME_COUNT = 180
export const heroFrameUrl = (index: number) =>
  `/hero/frames/${String(index + 1).padStart(4, '0')}.webp`

/** Phones, touch screens and narrow windows scrub frames on a canvas; desktops scrub the video. */
export const FRAMES_QUERY = '(pointer: coarse), (max-width: 767px)'

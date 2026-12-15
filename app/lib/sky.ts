/** Pure helpers behind the cloud sky, kept here so they can be unit tested. */

/** `#rgb` or `#rrggbb` to 0..1 channels for a WebGL uniform. */
export function hexToRgb(hex: string): [number, number, number] {
  let value = hex.replace('#', '')
  if (value.length === 3) value = [...value].map((c) => c + c).join('')
  let n = Number.parseInt(value, 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

/** Left-to-right order of the main sections, used to decide which way a page change travels. */
const SECTION_ORDER = ['/', '/about', '/articles', '/games']

function sectionIndex(pathname: string) {
  let path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return 0
  let index = SECTION_ORDER.findIndex((section) => section !== '/' && path.startsWith(section))
  // Unknown pages (404) sit after everything.
  let base = index === -1 ? SECTION_ORDER.length : index
  // An article is one step deeper than the articles list.
  return path.startsWith('/articles/') ? base + 0.5 : base
}

/** 1 when going to a later section, -1 for an earlier one, 0 when it is the same place. */
export function navDirection(from: string, to: string): -1 | 0 | 1 {
  let diff = sectionIndex(to) - sectionIndex(from)
  return diff > 0 ? 1 : diff < 0 ? -1 : 0
}

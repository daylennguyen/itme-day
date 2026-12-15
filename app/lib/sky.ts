/** Pure helpers behind the cloud sky, kept here so they can be unit tested. */

/** `#rgb` or `#rrggbb` to 0..1 channels for a WebGL uniform. */
export function hexToRgb(hex: string): [number, number, number] {
  let value = hex.replace('#', '')
  if (value.length === 3) value = [...value].map((c) => c + c).join('')
  let n = Number.parseInt(value, 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

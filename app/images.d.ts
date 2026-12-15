// Raster images go through vite-imagetools with `as=picture` by default (see vite.config.ts).
declare module '*.png' {
  const picture: import('./components/Image').Picture
  export default picture
}
declare module '*.jpg' {
  const picture: import('./components/Image').Picture
  export default picture
}
declare module '*.jpeg' {
  const picture: import('./components/Image').Picture
  export default picture
}
declare module '*.webp' {
  const picture: import('./components/Image').Picture
  export default picture
}

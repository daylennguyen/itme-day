import clsx from 'clsx'

/** What vite-imagetools returns for a raster import (`as=picture`). */
export type Picture = {
  sources: Record<string, string>
  img: { src: string; w: number; h: number }
}

export type ImageSource = Picture | string

export type ImageProps = Omit<React.ComponentPropsWithoutRef<'img'>, 'src' | 'width' | 'height'> & {
  src: ImageSource
  alt: string
  sizes?: string
  priority?: boolean
  fill?: boolean
  width?: number
  height?: number
  /** Kept for parity with the old Next.js props; has no effect. */
  unoptimized?: boolean
}

export function imageUrl(src: ImageSource) {
  return typeof src === 'string' ? src : src.img.src
}

/** Responsive <picture> for images processed by vite-imagetools; SVGs and URLs render as a plain <img>. */
export function Image({
  src,
  alt,
  sizes = '100vw',
  priority = false,
  fill = false,
  width,
  height,
  className,
  loading,
  fetchPriority,
  unoptimized: _unoptimized,
  ...props
}: ImageProps) {
  let imgClass = clsx(fill && 'absolute inset-0 h-full w-full', className)
  let common = {
    className: imgClass,
    loading: loading ?? (priority ? 'eager' : 'lazy'),
    fetchPriority: fetchPriority ?? (priority ? 'high' : undefined),
    decoding: 'async' as const,
    ...props,
  }

  if (typeof src === 'string') {
    return <img src={src} alt={alt} width={width} height={height} {...common} />
  }

  return (
    <picture className={clsx(fill && 'contents')}>
      {Object.entries(src.sources).map(([format, srcSet]) => (
        <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
      ))}
      <img
        src={src.img.src}
        alt={alt}
        width={fill ? undefined : (width ?? src.img.w)}
        height={fill ? undefined : (height ?? src.img.h)}
        {...common}
      />
    </picture>
  )
}

export default Image

import { useRef } from 'react'

import { useGSAP } from './gsap'
import { applyPreset } from './presets'

/** An <h1> whose lines rise into view with GSAP SplitText. The text stays plain in the HTML for search and screen readers. */
export function SplitHeading({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  let ref = useRef<HTMLHeadingElement>(null)
  useGSAP(
    () => {
      if (ref.current) applyPreset(ref.current, 'splitReveal')
    },
    { scope: ref },
  )
  return (
    <h1 ref={ref} className={className}>
      {children}
    </h1>
  )
}

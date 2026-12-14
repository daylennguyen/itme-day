import { useRef } from 'react'
import { useGSAP } from './gsap'
import { applyPreset, type PresetName } from './presets'

export function Reveal<T extends React.ElementType = 'div'>({
  as,
  preset = 'fadeUp',
  children,
  ...props
}: { as?: T; preset?: PresetName; children: React.ReactNode } & Omit<
  React.ComponentPropsWithoutRef<T>,
  'as' | 'children'
>) {
  let ref = useRef<HTMLElement>(null)
  let Component = (as ?? 'div') as React.ElementType
  useGSAP(
    () => {
      if (ref.current) applyPreset(ref.current, preset)
    },
    { scope: ref },
  )
  return (
    <Component ref={ref} {...props}>
      {children}
    </Component>
  )
}

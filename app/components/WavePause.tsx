import { createContext, useContext, useState } from 'react'
import { useReducedMotion } from '@/motion/useReducedMotion'

const WavePauseContext = createContext<{
  paused: boolean
  /** True while something opaque (the home scroll video) covers the wave. */
  hidden: boolean
  setHidden: (hidden: boolean) => void
  toggle: () => void
} | null>(null)

export function WavePauseProvider({ children }: { children: React.ReactNode }) {
  const [paused, setPaused] = useState(false)
  const [hidden, setHidden] = useState(false)

  return (
    <WavePauseContext.Provider
      value={{
        paused,
        hidden,
        setHidden,
        toggle: () => setPaused((current) => !current),
      }}
    >
      {children}
    </WavePauseContext.Provider>
  )
}

export function useWavePause() {
  const value = useContext(WavePauseContext)
  if (!value) {
    throw new Error('useWavePause must be used within WavePauseProvider')
  }
  return value
}

function PauseIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 5.25A.75.75 0 0 1 8.75 6v12a.75.75 0 0 1-1.5 0V6A.75.75 0 0 1 8 5.25Zm8 0a.75.75 0 0 1 .75.75v12a.75.75 0 0 1-1.5 0V6a.75.75 0 0 1 .75-.75Z" />
    </svg>
  )
}

function PlayIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M7.5 5.4c0-.9.98-1.46 1.76-1.01l10.2 5.9c.78.45.78 1.57 0 2.02l-10.2 5.9A1.16 1.16 0 0 1 7.5 17.2V5.4Z" />
    </svg>
  )
}

export function WavePauseButton() {
  const reduceMotion = useReducedMotion()
  const { paused, hidden, toggle } = useWavePause()

  if (reduceMotion || hidden) return null

  return (
    <button
      type="button"
      aria-pressed={paused}
      aria-label={paused ? 'Play background animation' : 'Pause background animation'}
      onClick={toggle}
      className="flex h-10 w-10 items-center justify-center rounded-full glass text-zinc-700 transition-[background-color,box-shadow,color] hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:text-zinc-200 dark:hover:text-white dark:focus-visible:outline-teal-400"
    >
      {paused ? <PlayIcon className="h-4 w-4" /> : <PauseIcon className="h-4 w-4" />}
    </button>
  )
}

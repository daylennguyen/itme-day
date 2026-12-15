import { createContext, useEffect, useRef } from 'react'

import { usePathname } from '@/lib/navigation'
import { ThemeProvider } from '@/lib/theme'
import { MotionProvider } from '@/motion/MotionProvider'

function usePrevious<T>(value: T) {
  let ref = useRef<T | undefined>(undefined)
  useEffect(() => {
    ref.current = value
  }, [value])
  return ref.current
}

export const AppContext = createContext<{ previousPathname?: string }>({})

export function Providers({ children }: { children: React.ReactNode }) {
  let pathname = usePathname()
  let previousPathname = usePrevious(pathname)

  return (
    <AppContext.Provider value={{ previousPathname }}>
      <ThemeProvider>
        <MotionProvider>{children}</MotionProvider>
      </ThemeProvider>
    </AppContext.Provider>
  )
}

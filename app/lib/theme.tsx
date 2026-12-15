import { createContext, useCallback, useContext, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const DEFAULT_THEME: Theme = 'dark'

export const themeColor: Record<Theme, string> = {
  light: '#e0e7ff',
  dark: '#1a1033',
}

/** Runs before paint (inlined in <head>) so the first frame already has the right theme. */
export const themeScript = `(function(){try{var t=localStorage.getItem('${STORAGE_KEY}');if(t!=='light'&&t!=='dark')t='${DEFAULT_THEME}';var r=document.documentElement;r.classList.toggle('dark',t==='dark');r.style.colorScheme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='dark'?'${themeColor.dark}':'${themeColor.light}')}catch(e){}})()`

const ThemeContext = createContext<{
  resolvedTheme: Theme | undefined
  setTheme: (theme: Theme) => void
}>({ resolvedTheme: undefined, setTheme: () => {} })

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  let [theme, setThemeState] = useState<Theme | undefined>(undefined)

  useEffect(() => {
    setThemeState(document.documentElement.classList.contains('dark') ? 'dark' : 'light')
  }, [])

  let setTheme = useCallback((next: Theme) => {
    let root = document.documentElement
    root.classList.toggle('dark', next === 'dark')
    root.style.colorScheme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor[next])
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {}
    setThemeState(next)
  }, [])

  return (
    <ThemeContext.Provider value={{ resolvedTheme: theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}

import { useEffect } from 'react'
import { useLocation } from 'react-router'

import { navDirection } from '@/lib/sky'

/**
 * Tells the page-transition CSS which way a navigation travels (`data-nav` on <html>), so content
 * slides forward to later sections and back to earlier ones. Set on link click and back/forward,
 * before the view transition captures the old page; cleared once the new page is in.
 */
export function NavDirection() {
  let { pathname } = useLocation()

  useEffect(() => {
    let current = pathname
    let set = (to: string) => {
      let direction = navDirection(current, to)
      if (direction === 0) delete document.documentElement.dataset.nav
      else document.documentElement.dataset.nav = direction > 0 ? 'forward' : 'back'
    }
    let onClick = (event: MouseEvent) => {
      let anchor = (event.target as Element | null)?.closest?.('a[href]')
      if (!(anchor instanceof HTMLAnchorElement) || anchor.origin !== window.location.origin) return
      set(anchor.pathname)
    }
    let onPop = () => set(window.location.pathname)
    document.addEventListener('click', onClick, true)
    window.addEventListener('popstate', onPop)
    return () => {
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('popstate', onPop)
      // Leave the attribute until the next navigation has finished its transition.
      setTimeout(() => delete document.documentElement.dataset.nav, 900)
    }
  }, [pathname])

  return null
}

import { useSyncExternalStore } from 'react'

const noop = () => () => {}

/**
 * False during pre-render and the hydration pass, true after. Pages are pre-rendered
 * without a query string, so anything read from `?…` waits for this to avoid a hydration mismatch.
 */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  )
}

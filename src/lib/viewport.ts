import { useSyncExternalStore } from 'react'

// Keep in sync with Tailwind's lg breakpoint.
const desktop = window.matchMedia('(min-width: 64rem)')
const subscribe = (notify: () => void) => {
  desktop.addEventListener('change', notify)
  return () => desktop.removeEventListener('change', notify)
}

export function useIsDesktop() {
  return useSyncExternalStore(subscribe, () => desktop.matches)
}

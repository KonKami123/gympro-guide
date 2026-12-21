import { useEffect, useState } from 'react'

export const KEYS = {
  prefs: 'gp:prefs',
  favourites: 'gp:favourites',
  equipmentFilter: 'gp:equipment-filter',
} as const

export function usePersistentState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? (JSON.parse(raw) as T) : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue] as const
}

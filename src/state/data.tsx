import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { EXERCISE_BY_ID } from '../data/exercises'
import { KEYS, usePersistentState } from '../lib/storage'

interface DataApi {
  favourites: string[]
  toggleFavourite: (id: string) => void
}

const DataContext = createContext<DataApi | null>(null)

function sanitize(ids: unknown): string[] {
  if (!Array.isArray(ids)) return []
  return ids.filter((id): id is string => typeof id === 'string' && id in EXERCISE_BY_ID)
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [stored, setFavourites] = usePersistentState<string[]>(KEYS.favourites, [])
  const favourites = useMemo(() => sanitize(stored), [stored])

  const api = useMemo<DataApi>(
    () => ({
      favourites,
      toggleFavourite: (id) =>
        setFavourites((current) => {
          const list = sanitize(current)
          return list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
        }),
    }),
    [favourites, setFavourites],
  )

  return <DataContext.Provider value={api}>{children}</DataContext.Provider>
}

export function useData(): DataApi {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used inside DataProvider')
  return ctx
}

import { createContext, useContext, useLayoutEffect, useMemo, type ReactNode } from 'react'
import { APP_NAME_MAX, DEFAULT_APP_NAME } from '../config'
import { KEYS, usePersistentState } from '../lib/storage'

export type Accent = 'cyan' | 'lime'
export type Readiness = 'standard' | 'flare'

export const ACCENTS: { value: Accent; label: string; hex: string }[] = [
  { value: 'cyan', label: 'Cyan', hex: '#22d3ee' },
  { value: 'lime', label: 'Lime', hex: '#b7f34d' },
]

interface Prefs {
  name: string
  accent: Accent
  readiness: Readiness
}

interface PrefsApi extends Prefs {
  displayName: string
  setName: (name: string) => void
  setAccent: (accent: Accent) => void
  setReadiness: (readiness: Readiness) => void
}

const DEFAULT_PREFS: Prefs = { name: DEFAULT_APP_NAME, accent: 'cyan', readiness: 'standard' }

const PrefsContext = createContext<PrefsApi | null>(null)

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [stored, setPrefs] = usePersistentState<Prefs>(KEYS.prefs, DEFAULT_PREFS)
  const prefs = useMemo<Prefs>(() => ({ ...DEFAULT_PREFS, ...stored }), [stored])

  useLayoutEffect(() => {
    document.documentElement.dataset.accent = prefs.accent
  }, [prefs.accent])

  const displayName = prefs.name.trim() || DEFAULT_APP_NAME
  useLayoutEffect(() => {
    document.title = displayName
  }, [displayName])

  const api = useMemo<PrefsApi>(
    () => ({
      ...prefs,
      displayName,
      setName: (name) => setPrefs((p) => ({ ...DEFAULT_PREFS, ...p, name: name.slice(0, APP_NAME_MAX) })),
      setAccent: (accent) => setPrefs((p) => ({ ...DEFAULT_PREFS, ...p, accent })),
      setReadiness: (readiness) => setPrefs((p) => ({ ...DEFAULT_PREFS, ...p, readiness })),
    }),
    [prefs, displayName, setPrefs],
  )

  return <PrefsContext.Provider value={api}>{children}</PrefsContext.Provider>
}

export function usePrefs(): PrefsApi {
  const ctx = useContext(PrefsContext)
  if (!ctx) throw new Error('usePrefs must be used inside PrefsProvider')
  return ctx
}

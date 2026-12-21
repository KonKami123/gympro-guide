import { useEffect, useState } from 'react'
import { EXERCISE_BY_ID } from '../data/exercises'
import { isBodyRegion, type BodyRegion } from '../utils/recovery'

export type Tab = 'body' | 'exercises' | 'routine'

export type Route = { name: Tab; region?: BodyRegion } | { name: 'exercise'; id: string }

export function parseHash(hash: string): Route {
  const exercise = hash.match(/^#\/exercise\/([\w-]+)$/)
  if (exercise && exercise[1] in EXERCISE_BY_ID) return { name: 'exercise', id: exercise[1] }
  const library = hash.match(/^#\/exercises(?:\/([\w-]+))?$/)
  if (library) return { name: 'exercises', region: isBodyRegion(library[1]) ? library[1] : undefined }
  const tab = hash.replace(/^#\/?/, '') as Tab
  if (tab === 'body' || tab === 'routine') return { name: tab }
  return { name: 'exercises' }
}

export const hrefFor = {
  home: '#/',
  tab: (t: Tab) => (t === 'exercises' ? '#/' : `#/${t}`),
  exercise: (id: string) => `#/exercise/${id}`,
  exercises: (region?: BodyRegion) => (region ? `#/exercises/${region}` : '#/exercises'),
}

export function routeKey(r: Route): string {
  if (r.name === 'exercise') return `exercise:${r.id}`
  if (r.name === 'exercises' && r.region) return `exercises:${r.region}`
  return r.name
}

let inAppNavigations = 0

export function navigate(hash: string) {
  if (window.location.hash !== hash) window.location.hash = hash
}

export function goBack(fallback = hrefFor.exercises()) {
  if (inAppNavigations > 0) history.back()
  else navigate(fallback)
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseHash(window.location.hash))
  useEffect(() => {
    const onHash = () => {
      inAppNavigations++
      setRoute(parseHash(window.location.hash))
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return route
}

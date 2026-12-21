import { EXERCISE_BY_ID, PLANK_LADDER, PUSH_UP_LADDER } from '../data/exercises'

export type LadderTrack = 'push-up' | 'plank'

export const PROGRESSIONS: { track: LadderTrack; title: string; ids: string[] }[] = [
  { track: 'push-up', title: 'Push-Up', ids: [...PUSH_UP_LADDER] },
  { track: 'plank', title: 'Plank', ids: [...PLANK_LADDER] },
]

export function progressionOf(id: string) {
  const exercise = EXERCISE_BY_ID[id]
  if (!exercise || (exercise.progressionTrack !== 'push-up' && exercise.progressionTrack !== 'plank')) return null
  const ladder = PROGRESSIONS.find((p) => p.track === exercise.progressionTrack)
  if (!ladder) return null
  const index = ladder.ids.indexOf(id)
  if (index < 0) return null
  return {
    ...ladder,
    index,
    easier: ladder.ids[index - 1] ?? null,
    harder: ladder.ids[index + 1] ?? null,
  }
}

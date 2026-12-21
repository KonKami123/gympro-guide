import { FOCUS_LABEL, type Exercise } from '../data/exercises'

export function matchesQuery(e: Exercise, query: string): boolean {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return (
    e.name.toLowerCase().includes(q) ||
    e.muscleGroup.toLowerCase().includes(q) ||
    FOCUS_LABEL[e.focus].toLowerCase().includes(q) ||
    e.beltAnchor.toLowerCase().includes(q) ||
    e.equipment.toLowerCase().includes(q) ||
    e.targetMuscles.some((m) => m.toLowerCase().includes(q))
  )
}

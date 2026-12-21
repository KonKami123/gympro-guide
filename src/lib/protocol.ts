import { PROTOCOL_BUDGETS, PROTOCOL_DOSE, SECONDS_PER_REP_SET } from '../config'
import { EXERCISE_BY_ID, EXERCISES, type Exercise, type MuscleGroup, type ProgressionTrack } from '../data/exercises'
import type { LadderTrack } from './progression'
import type { Readiness } from '../state/prefs'

export type Budget = keyof typeof PROTOCOL_BUDGETS
export type Goal = 'pushup-plank' | 'upper' | 'core' | 'lower' | 'full' | 'recovery'
export type EquipmentMode = 'all' | 'gymproluxe' | 'bodyweight'
export type Phase = 'activation' | 'strength' | 'finisher'

export interface ProtocolInputs {
  minutes: Budget
  goal: Goal
  equipment: EquipmentMode
  readiness: Readiness
}

export interface ProtocolItem {
  exerciseId: string
  phase: Phase
  sets: number
  dose: string
  rest: number
}

export interface Protocol {
  inputs: ProtocolInputs
  items: ProtocolItem[]
}

interface GoalSpec {
  label: string
  strength: MuscleGroup[]
  activation: MuscleGroup[]
  finisherTracks: ProgressionTrack[]
  strengthLadder?: LadderTrack
  finisherLadder?: LadderTrack
}

export const GOALS: Record<Goal, GoalSpec> = {
  'pushup-plank': {
    label: 'Push-Up & Plank Prep',
    strength: ['Chest', 'Shoulders', 'Arms'],
    activation: ['Shoulders', 'Chest'],
    finisherTracks: ['plank'],
    strengthLadder: 'push-up',
    finisherLadder: 'plank',
  },
  upper: {
    label: 'Upper Strength',
    strength: ['Chest', 'Back', 'Shoulders', 'Arms'],
    activation: ['Shoulders'],
    finisherTracks: ['core-brace', 'plank'],
  },
  core: {
    label: 'Core & Spine Control',
    strength: ['Core'],
    activation: ['Core'],
    finisherTracks: ['plank', 'core-brace'],
    finisherLadder: 'plank',
  },
  lower: {
    label: 'Lower Body & Joint Stability',
    strength: ['Legs & Glutes'],
    activation: ['Legs & Glutes'],
    finisherTracks: ['core-brace'],
  },
  full: {
    label: 'Full Body Strength',
    strength: ['Chest', 'Back', 'Legs & Glutes', 'Shoulders'],
    activation: ['Shoulders', 'Legs & Glutes'],
    finisherTracks: ['plank', 'core-brace'],
    finisherLadder: 'plank',
  },
  recovery: {
    label: 'Recovery & Stability',
    strength: ['Shoulders', 'Legs & Glutes', 'Chest'],
    activation: ['Core', 'Legs & Glutes'],
    finisherTracks: ['core-brace'],
  },
}

export const EQUIPMENT_MODES: { value: EquipmentMode; label: string }[] = [
  { value: 'all', label: 'All Available' },
  { value: 'gymproluxe', label: 'Gymproluxe Only' },
  { value: 'bodyweight', label: 'Bodyweight Only' },
]

export const PHASES: { value: Phase; label: string }[] = [
  { value: 'activation', label: 'Warm-Up' },
  { value: 'strength', label: 'Main Work' },
  { value: 'finisher', label: 'Core / Finisher' },
]

const ORDER = new Map(EXERCISES.map((e, i) => [e.id, i]))

const isGymproluxe = (e: Exercise) => e.equipment === 'bar' || e.equipment === 'handles'

const isFlare = (inputs: ProtocolInputs) => inputs.readiness === 'flare' || inputs.goal === 'recovery'

const flareSafe = (e: Exercise, inputs: ProtocolInputs) =>
  !isFlare(inputs) || (e.jointSafeOnFlare && e.difficultyTier <= PROTOCOL_DOSE.flare.maxTier)

const ladderTrackOf = (e: Exercise): LadderTrack | null =>
  e.progressionTrack === 'push-up' || e.progressionTrack === 'plank' ? e.progressionTrack : null

function ladderPick(track: LadderTrack | undefined, inputs: ProtocolInputs): Exercise | null {
  if (!track) return null
  const rungs = EXERCISES.filter((e) => ladderTrackOf(e) === track && flareSafe(e, inputs)).sort(
    (a, b) => a.difficultyTier - b.difficultyTier || Number(b.jointSafeOnFlare) - Number(a.jointSafeOnFlare),
  )
  return rungs[0] ?? null
}

function inEquipment(e: Exercise, mode: EquipmentMode): boolean {
  if (mode === 'gymproluxe') return isGymproluxe(e)
  if (mode === 'bodyweight') return e.equipment === 'bodyweight'
  return e.focus !== 'stability'
}

export function phasePool(phase: Phase, inputs: ProtocolInputs): Exercise[] {
  const goal = GOALS[inputs.goal]
  const safe = (e: Exercise) => flareSafe(e, inputs)
  const noLadder = (e: Exercise) => ladderTrackOf(e) === null

  if (phase === 'activation') {
    return EXERCISES.filter((e) => e.focus === 'stability' && safe(e))
  }

  if (phase === 'strength') {
    const ladder = ladderPick(goal.strengthLadder, inputs)
    const base =
      inputs.goal === 'recovery'
        ? EXERCISES.filter((e) => e.focus === 'stability' && safe(e))
        : EXERCISES.filter(
            (e) =>
              inEquipment(e, inputs.equipment) &&
              safe(e) &&
              noLadder(e) &&
              goal.strength.includes(e.muscleGroup) &&
              (inputs.goal === 'core' || e.progressionTrack !== 'core-brace'),
          )
    return ladder && inputs.equipment !== 'gymproluxe' ? [ladder, ...base] : base
  }

  const ladder = ladderPick(goal.finisherLadder, inputs)
  const core = EXERCISES.filter(
    (e) =>
      safe(e) &&
      noLadder(e) &&
      (e.muscleGroup === 'Core' || (e.progressionTrack !== undefined && goal.finisherTracks.includes(e.progressionTrack))) &&
      (inputs.equipment !== 'bodyweight' || e.equipment === 'bodyweight'),
  )
  return ladder ? [ladder, ...core] : core
}

function preferredTier(inputs: ProtocolInputs): number {
  return isFlare(inputs) ? 1 : 2.5
}

function score(e: Exercise, phase: Phase, inputs: ProtocolInputs): number {
  let s = -Math.abs(e.difficultyTier - preferredTier(inputs))
  if (isFlare(inputs) && e.isHold) s += 1
  if (isFlare(inputs) && isGymproluxe(e)) s += 0.5
  if (phase === 'finisher' && inputs.equipment === 'gymproluxe' && isGymproluxe(e)) s += 1.5
  if (ladderTrackOf(e)) s += 4
  return s
}

function rank(list: Exercise[], phase: Phase, inputs: ProtocolInputs): Exercise[] {
  return [...list].sort((a, b) => score(b, phase, inputs) - score(a, phase, inputs) || ORDER.get(a.id)! - ORDER.get(b.id)!)
}

function pick(pool: Exercise[], groups: MuscleGroup[], count: number, used: Set<string>): Exercise[] {
  const out: Exercise[] = []
  for (let i = 0; out.length < count && i < count * 4; i++) {
    const group = groups[i % groups.length]
    const next = pool.find((e) => !used.has(e.id) && e.muscleGroup === group) ?? (i >= groups.length ? pool.find((e) => !used.has(e.id)) : undefined)
    if (!next) continue
    used.add(next.id)
    out.push(next)
  }
  return out
}

export function doseFor(e: Exercise, phase: Phase, inputs: ProtocolInputs): Omit<ProtocolItem, 'exerciseId' | 'phase'> {
  const flare = isFlare(inputs)
  const restBonus = flare ? PROTOCOL_DOSE.flare.restBonus : 0
  if (phase === 'strength') {
    const d = PROTOCOL_DOSE.strength
    const hold = flare ? PROTOCOL_DOSE.flare.holdSeconds : d.holdSeconds
    return {
      sets: PROTOCOL_BUDGETS[inputs.minutes].sets,
      dose: e.isHold ? `${hold}s hold` : `${flare ? PROTOCOL_DOSE.flare.reps : d.reps} reps`,
      rest: d.rest + restBonus,
    }
  }
  const d = PROTOCOL_DOSE[phase]
  return { sets: d.sets, dose: e.isHold ? `${d.holdSeconds}s hold` : `${d.reps} reps`, rest: d.rest + restBonus }
}

const item = (e: Exercise, phase: Phase, inputs: ProtocolInputs): ProtocolItem => ({
  exerciseId: e.id,
  phase,
  ...doseFor(e, phase, inputs),
})

export function buildProtocol(inputs: ProtocolInputs): Protocol {
  const goal = GOALS[inputs.goal]
  const budget = PROTOCOL_BUDGETS[inputs.minutes]
  const used = new Set<string>()
  const phase = (p: Phase, groups: MuscleGroup[], count: number) =>
    pick(rank(phasePool(p, inputs), p, inputs), groups, count, used).map((e) => item(e, p, inputs))

  return {
    inputs,
    items: [
      ...phase('activation', goal.activation, budget.activation),
      ...phase('strength', goal.strength, budget.strength),
      ...phase('finisher', ['Core', ...goal.activation], budget.finisher),
    ],
  }
}

export function swapAlternative(protocol: Protocol, index: number): ProtocolItem | null {
  const current = protocol.items[index]
  const ex = EXERCISE_BY_ID[current.exerciseId]
  if (!ex) return null
  const taken = new Set(protocol.items.filter((_, i) => i !== index).map((i) => i.exerciseId))
  const pool = phasePool(current.phase, protocol.inputs).filter((e) => !taken.has(e.id))
  const same = pool.filter((e) => e.muscleGroup === ex.muscleGroup)
  const list = (same.length > 1 ? same : pool).sort((a, b) => ORDER.get(a.id)! - ORDER.get(b.id)!)
  if (!list.some((e) => e.id !== ex.id)) return null
  const at = list.findIndex((e) => e.id === ex.id)
  const next = list[(at + 1) % list.length]
  return item(next, current.phase, protocol.inputs)
}

export function estimateMinutes(items: ProtocolItem[]): number {
  let seconds = 0
  for (const i of items) {
    const ex = EXERCISE_BY_ID[i.exerciseId]
    if (!ex) continue
    const work = ex.isHold ? (parseInt(i.dose, 10) || PROTOCOL_DOSE.strength.holdSeconds) + 15 : SECONDS_PER_REP_SET
    seconds += i.sets * work + Math.max(0, i.sets - 1) * i.rest
  }
  return Math.max(1, Math.round(seconds / 60))
}

import { EXERCISES, type MuscleGroup } from '../data/exercises'

export const BODY_REGIONS = [
  'chest',
  'front-deltoids',
  'back-deltoids',
  'trapezius',
  'upper-back',
  'lower-back',
  'biceps',
  'triceps',
  'forearm',
  'abs',
  'obliques',
  'quadriceps',
  'hamstring',
  'gluteal',
  'calves',
  'adductor',
  'abductors',
] as const

export type BodyRegion = (typeof BODY_REGIONS)[number]

export const REGION_LABEL: Record<BodyRegion, string> = {
  chest: 'Chest',
  'front-deltoids': 'Front deltoids',
  'back-deltoids': 'Back deltoids',
  trapezius: 'Trapezius',
  'upper-back': 'Upper back',
  'lower-back': 'Lower back',
  biceps: 'Biceps',
  triceps: 'Triceps',
  forearm: 'Forearms',
  abs: 'Abs',
  obliques: 'Obliques',
  quadriceps: 'Quadriceps',
  hamstring: 'Hamstrings',
  gluteal: 'Glutes',
  calves: 'Calves',
  adductor: 'Adductors',
  abductors: 'Abductors',
}

export const REGION_GROUP: Record<BodyRegion, MuscleGroup> = {
  chest: 'Chest',
  'front-deltoids': 'Shoulders',
  'back-deltoids': 'Shoulders',
  trapezius: 'Shoulders',
  'upper-back': 'Back',
  'lower-back': 'Back',
  biceps: 'Arms',
  triceps: 'Arms',
  forearm: 'Arms',
  abs: 'Core',
  obliques: 'Core',
  quadriceps: 'Legs & Glutes',
  hamstring: 'Legs & Glutes',
  gluteal: 'Legs & Glutes',
  calves: 'Legs & Glutes',
  adductor: 'Legs & Glutes',
  abductors: 'Legs & Glutes',
}

export interface MuscleInvolvement {
  primary: BodyRegion[]
  secondary: BodyRegion[]
}

const inv = (primary: BodyRegion[], secondary: BodyRegion[] = []): MuscleInvolvement => ({ primary, secondary })

export const EXERCISE_MUSCLES: Record<string, MuscleInvolvement> = {
  'wall-push-up': inv(['chest'], ['triceps']),
  'incline-push-up': inv(['chest'], ['triceps', 'abs']),
  'floor-push-up': inv(['chest'], ['triceps', 'front-deltoids', 'abs']),
  'seated-chest-press': inv(['chest'], ['front-deltoids', 'triceps']),
  'floor-bench-press': inv(['chest'], ['front-deltoids', 'triceps']),
  'banded-chest-fly': inv(['chest'], ['front-deltoids']),
  'seated-overhead-press': inv(['front-deltoids'], ['triceps']),
  'banded-lateral-raise': inv(['front-deltoids']),
  'floor-tricep-extension': inv(['triceps']),
  'seated-wide-row': inv(['upper-back'], ['back-deltoids', 'biceps']),
  'seated-narrow-row': inv(['upper-back'], ['biceps']),
  'single-arm-row': inv(['upper-back'], ['biceps']),
  'bent-over-row': inv(['upper-back', 'lower-back'], ['back-deltoids', 'biceps']),
  'seated-face-pull': inv(['back-deltoids', 'trapezius']),
  'banded-rear-delt-fly': inv(['back-deltoids'], ['upper-back']),
  'standing-bicep-curl': inv(['biceps'], ['forearm']),
  'hammer-curl': inv(['biceps'], ['forearm']),
  'glute-bridge': inv(['gluteal'], ['hamstring']),
  'box-squat': inv(['quadriceps', 'gluteal'], ['adductor']),
  'goblet-squat': inv(['quadriceps', 'gluteal'], ['adductor', 'abs']),
  'banded-back-squat': inv(['quadriceps', 'gluteal'], ['adductor']),
  'romanian-deadlift': inv(['hamstring', 'gluteal'], ['lower-back']),
  'split-squat': inv(['quadriceps', 'gluteal']),
  'standing-calf-raise': inv(['calves']),
  'wall-tibialis-raise': inv(['calves']),
  'wall-plank': inv(['abs']),
  'wall-side-plank': inv(['obliques'], ['abs', 'abductors']),
  'incline-plank': inv(['abs'], ['gluteal']),
  'forearm-floor-plank': inv(['abs'], ['gluteal', 'front-deltoids']),
  'dead-bug-brace': inv(['abs']),
  'banded-woodchopper': inv(['obliques'], ['abs', 'front-deltoids']),
  'scapular-wall-slides': inv(['trapezius'], ['back-deltoids']),
  'wall-external-rotation': inv(['back-deltoids']),
  'prone-y-hold': inv(['trapezius', 'back-deltoids']),
  'prone-t-hold': inv(['trapezius', 'upper-back', 'back-deltoids']),
  'foot-tripod-drill': inv(['gluteal', 'abductors']),
}

for (const exercise of EXERCISES) {
  if (!EXERCISE_MUSCLES[exercise.id]) {
    throw new Error(`Missing muscle map for ${exercise.id}`)
  }
}

export function isBodyRegion(value: string | undefined | null): value is BodyRegion {
  return !!value && (BODY_REGIONS as readonly string[]).includes(value)
}

export function exerciseHitsRegion(exerciseId: string, region: BodyRegion): boolean {
  const map = EXERCISE_MUSCLES[exerciseId]
  return !!map && (map.primary.includes(region) || map.secondary.includes(region))
}

for (const region of BODY_REGIONS) {
  if (!EXERCISES.some((exercise) => exerciseHitsRegion(exercise.id, region))) {
    throw new Error(`No exercises mapped for ${region}`)
  }
}

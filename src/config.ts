export const TIMER_PRESETS = [30, 45, 60, 90] as const

export const DEFAULT_APP_NAME = 'GymPro Guide'
export const APP_NAME_MAX = 24

export const PROTOCOL_BUDGETS = {
  10: { label: 'Express', activation: 1, strength: 2, finisher: 1, sets: 2 },
  20: { label: 'Focused', activation: 1, strength: 3, finisher: 1, sets: 3 },
  30: { label: 'Standard', activation: 2, strength: 3, finisher: 2, sets: 3 },
} as const
export const BUILDER_BUDGETS = [10, 20, 30] as const

export const PROTOCOL_DOSE = {
  activation: { sets: 2, reps: '8 slow', holdSeconds: 20, rest: 30 },
  strength: { reps: '8-12', holdSeconds: 30, rest: 75 },
  finisher: { sets: 2, reps: '8 slow', holdSeconds: 25, rest: 45 },
  flare: { reps: '6-8', holdSeconds: 20, restBonus: 15, maxTier: 3 },
  conditioningMinutes: 8,
} as const
export const SECONDS_PER_REP_SET = 45

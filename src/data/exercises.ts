export type MuscleGroup = 'Chest' | 'Back' | 'Shoulders' | 'Arms' | 'Core' | 'Legs & Glutes'

export type Equipment = 'bar' | 'handles' | 'weights' | 'bodyweight'

export type Focus = 'push' | 'pull' | 'legs' | 'core' | 'stability'

export type Tier = 1 | 2 | 3 | 4 | 5

export type ProgressionTrack = 'push-up' | 'plank' | 'core-brace' | 'squat'

export type Surface = 'wall' | 'counter' | 'bench' | 'floor'

export interface Exercise {
  id: string
  name: string
  muscleGroup: MuscleGroup
  focus: Focus
  equipment: Equipment
  beltAnchor: string
  targetMuscles: string[]
  setupSteps: string[]
  formCues: string[]
  isHold: boolean
  image: string
  difficultyTier: Tier
  jointSafeOnFlare: boolean
  hedsGuard: string
  progressionTrack?: ProgressionTrack
  surface?: Surface
}

export const MUSCLE_GROUPS: MuscleGroup[] = ['Chest', 'Back', 'Shoulders', 'Arms', 'Core', 'Legs & Glutes']

export const FOCUSES: { id: Focus; label: string }[] = [
  { id: 'push', label: 'Push & Chest' },
  { id: 'pull', label: 'Pull & Back' },
  { id: 'legs', label: 'Legs & Glutes' },
  { id: 'core', label: 'Core & Planks' },
  { id: 'stability', label: 'Joint Stability' },
]

export const FOCUS_LABEL = Object.fromEntries(FOCUSES.map((f) => [f.id, f.label])) as Record<Focus, string>

type Definition = Omit<Exercise, 'image'>

const define = (d: Definition): Exercise => ({
  ...d,
  image: `/images/exercises/${d.id}.png`,
})

const BAR = { equipment: 'bar' } as const
const HANDLES = { equipment: 'handles' } as const
const WEIGHTS = { equipment: 'weights' } as const
const BODY = { equipment: 'bodyweight' } as const

const FEET_BELT = 'Belt flat on the floor under both feet'
const SEATED_FEET_BELT = 'Belt looped around both feet, seated with legs extended'
const SEATED_SHOE_BELT = 'Padded belt looped around both trainers, seated upright on a floor mat'

export const EXERCISES: Exercise[] = [
  define({
    ...BODY,
    id: 'wall-push-up',
    name: 'Wall Push-Up',
    muscleGroup: 'Chest',
    focus: 'push',
    isHold: false,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    progressionTrack: 'push-up',
    surface: 'wall',
    beltAnchor: 'Hands on a solid wall at chest height',
    targetMuscles: ['Pectorals', 'Triceps', 'Serratus'],
    setupSteps: [
      'Stand an arm length from a wall and place hands at chest height, slightly wider than shoulders.',
      'Walk the feet back until the body is a straight lean.',
    ],
    formCues: [
      'Lower the chest toward the wall as one plank, elbows at 45 degrees.',
      'Push the wall away and spread the shoulder blades.',
    ],
    hedsGuard: 'Stop at 95% elbow extension. Fingers spread to share load across the wrist.',
  }),
  define({
    ...BODY,
    id: 'incline-push-up',
    name: 'Incline Push-Up',
    muscleGroup: 'Chest',
    focus: 'push',
    isHold: false,
    difficultyTier: 2,
    jointSafeOnFlare: true,
    progressionTrack: 'push-up',
    surface: 'counter',
    beltAnchor: 'Hands on a stable counter, desk, or bench edge',
    targetMuscles: ['Pectorals', 'Triceps', 'Core'],
    setupSteps: [
      'Place hands on a fixed counter or bench edge, shoulder-width apart.',
      'Step back into a straight incline plank and brace.',
    ],
    formCues: [
      'Lower until the chest is a fist from the edge, body rigid from head to heel.',
      'Press back up without sagging the hips.',
    ],
    hedsGuard: 'Check the surface cannot slide. Stop at 95% elbow extension.',
  }),
  define({
    ...BODY,
    id: 'floor-push-up',
    name: 'Floor Push-Up',
    muscleGroup: 'Chest',
    focus: 'push',
    isHold: false,
    difficultyTier: 4,
    jointSafeOnFlare: false,
    progressionTrack: 'push-up',
    surface: 'floor',
    beltAnchor: 'Hands flat on the floor, fingers spread',
    targetMuscles: ['Pectorals', 'Triceps', 'Front delts', 'Core'],
    setupSteps: [
      'Place hands flat under the shoulders, fingers spread.',
      'Step back into a full plank with glutes squeezed.',
    ],
    formCues: [
      'Lower until the chest is a fist from the floor, body moving as one rigid lever.',
      'Press up and spread the shoulder blades at the top.',
    ],
    hedsGuard: 'Stop at 95% elbow extension. Grip the floor with the fingers to protect the wrists.',
  }),
  define({
    ...BAR,
    id: 'seated-chest-press',
    name: 'Seated Chest Press',
    muscleGroup: 'Chest',
    focus: 'push',
    isHold: false,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    beltAnchor: 'Belt around upper back at chest height, seated',
    targetMuscles: ['Pectorals', 'Front delts', 'Triceps'],
    setupSteps: [
      'Sit upright on a sturdy bench or chair without arms.',
      'Wrap the belt around your upper back at nipple line and clip the bands to the bar ends.',
    ],
    formCues: [
      'Press the bar straight out at chest height, back staying against the belt.',
      'Squeeze the chest at full extension, then return under control.',
    ],
    hedsGuard: 'Stop at 95% elbow extension. 3-second controlled band return.',
  }),
  define({
    ...BAR,
    id: 'floor-bench-press',
    name: 'Floor / Bed Bench Press',
    muscleGroup: 'Chest',
    focus: 'push',
    isHold: false,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    beltAnchor: 'Belt behind upper back, lying on it just below the shoulder blades',
    targetMuscles: ['Pectorals', 'Front delts', 'Triceps'],
    setupSteps: [
      'Lay the belt flat on the floor or bed and lie on it so it sits under your shoulder blades.',
      'Clip the bands to the bar ends, bend the knees, and grip the bar just wider than shoulder width.',
    ],
    formCues: [
      'Press straight up over the chest with elbows around 45 degrees from the torso.',
      'Pause briefly near lockout, then lower under control.',
    ],
    hedsGuard: 'Stop at 95% elbow extension. The floor caps shoulder depth, so never force past it.',
  }),
  define({
    ...HANDLES,
    id: 'banded-chest-fly',
    name: 'Banded Chest Fly',
    muscleGroup: 'Chest',
    focus: 'push',
    isHold: false,
    difficultyTier: 2,
    jointSafeOnFlare: false,
    beltAnchor: 'Belt around upper back at chest height, handles clipped to each side',
    targetMuscles: ['Pectorals', 'Front delts'],
    setupSteps: [
      'Wrap the belt around your upper back at chest height and clip a band and handle to each side.',
      'Open the arms to just in front of the body with a slight elbow bend.',
    ],
    formCues: [
      'Hug a big tree, bringing the handles together in front with a fixed elbow angle.',
      'Open only until the hands are level with the chest.',
    ],
    hedsGuard: 'Never let the hands drift behind the body. Active muscle brace only, no passive chest stretch.',
  }),
  define({
    ...BAR,
    id: 'seated-overhead-press',
    name: 'Seated Overhead Press',
    muscleGroup: 'Shoulders',
    focus: 'push',
    isHold: false,
    difficultyTier: 2,
    jointSafeOnFlare: true,
    beltAnchor: 'Belt under the seat or under your hips, seated',
    targetMuscles: ['Front delts', 'Side delts', 'Triceps'],
    setupSteps: [
      'Lay the belt across a bench or chair and sit on it.',
      'Clip the bands to the bar ends and bring the bar to shoulder height with palms forward.',
    ],
    formCues: [
      'Press overhead and finish with biceps near the ears, ribs down, no leaning back.',
      'Lower to chin height under control.',
    ],
    hedsGuard: 'Stop at 95% elbow extension overhead. Back supported, ribs down.',
  }),
  define({
    ...HANDLES,
    id: 'banded-lateral-raise',
    name: 'Banded Lateral Raise',
    muscleGroup: 'Shoulders',
    focus: 'push',
    isHold: false,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    beltAnchor: 'Belt flat on the floor under both feet, handles clipped to each end',
    targetMuscles: ['Side delts'],
    setupSteps: [
      'Stand on the belt with feet hip-width apart and clip a band and handle to each end.',
      'Hold the handles at your sides with palms facing in.',
    ],
    formCues: [
      'Raise the arms out to shoulder height with soft elbows, leading with the elbows.',
      'Do not shrug or swing, then lower under control.',
    ],
    hedsGuard: 'Stop at shoulder height. Raise slightly forward of the body to keep the joint centred.',
  }),
  define({
    ...BAR,
    id: 'floor-tricep-extension',
    name: 'Floor Tricep Extension',
    muscleGroup: 'Arms',
    focus: 'push',
    isHold: false,
    difficultyTier: 2,
    jointSafeOnFlare: true,
    surface: 'floor',
    beltAnchor: 'Padded belt anchored flat under the upper back on a floor mat or bench',
    targetMuscles: ['Triceps'],
    setupSteps: [
      'Lie on a floor mat or bench with the padded belt flat under your upper back and clip the bands to the bar ends.',
      'Hold the bar at forehead height with elbows pointing up and upper arms still.',
    ],
    formCues: [
      'Press the bar straight up until the arms are almost straight, stopping just shy of elbow lockout.',
      'Lower the bar back toward the forehead under control, keeping the upper arms fixed.',
    ],
    hedsGuard: 'Stop just shy of elbow lockout. Keep the upper arms still so the elbows stay centred.',
  }),

  define({
    ...BAR,
    id: 'seated-wide-row',
    name: 'Seated Wide Row',
    muscleGroup: 'Back',
    focus: 'pull',
    isHold: false,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    beltAnchor: SEATED_FEET_BELT,
    targetMuscles: ['Upper back', 'Rear delts', 'Lats', 'Biceps'],
    setupSteps: [
      'Sit with legs out and a slight knee bend, then loop the belt around the soles of both feet.',
      'Clip the bands to the bar ends and take a wide overhand grip with arms extended.',
    ],
    formCues: [
      'Pull the bar toward the upper chest with elbows flared and squeeze the shoulder blades together.',
      'Stay tall and do not rock backward.',
    ],
    hedsGuard: 'Keep a micro-bend in the knees. Do not let the band yank the shoulders forward on the return.',
  }),
  define({
    ...HANDLES,
    id: 'seated-narrow-row',
    name: 'Seated Narrow Row',
    muscleGroup: 'Back',
    focus: 'pull',
    isHold: false,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    beltAnchor: SEATED_SHOE_BELT,
    targetMuscles: ['Lats', 'Mid back', 'Biceps'],
    setupSteps: [
      'Sit upright on a floor mat with legs extended and loop the padded belt around both trainers.',
      'Clip a band and D-ring handle to each side and take a narrow neutral grip with arms extended.',
    ],
    formCues: [
      'Drive the elbows back close to the ribs and pull the handles to the lower ribs.',
      'Keep the chest up, wrists neutral, and shoulders down.',
    ],
    hedsGuard: 'Stop the reach at 95% elbow extension. 3-second controlled band return.',
  }),
  define({
    ...HANDLES,
    id: 'single-arm-row',
    name: 'Single-Arm Row',
    muscleGroup: 'Back',
    focus: 'pull',
    isHold: false,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    beltAnchor: 'Belt flat on the floor under the front foot in a split stance, one handle clipped',
    targetMuscles: ['Lats', 'Mid back', 'Biceps'],
    setupSteps: [
      'Stand in a split stance with the belt under the front foot and clip one handle to the free end.',
      'Hinge slightly and brace the free hand on the front thigh, arm long toward the floor.',
    ],
    formCues: [
      'Row the elbow back past the ribs while keeping hips and shoulders square.',
      'Pause one second with the shoulder blade drawn back, then lower under control.',
    ],
    hedsGuard: 'Neutral wrists on handles. Do not let the band pull the shoulder forward at the reach.',
  }),
  define({
    ...BAR,
    id: 'bent-over-row',
    name: 'Bent-Over Row',
    muscleGroup: 'Back',
    focus: 'pull',
    isHold: false,
    difficultyTier: 3,
    jointSafeOnFlare: false,
    beltAnchor: FEET_BELT,
    targetMuscles: ['Lats', 'Mid back', 'Rear delts', 'Biceps'],
    setupSteps: [
      'Stand on the belt with feet hip-width apart and clip the bands to the bar ends.',
      'Hinge at the hips until your torso is about 45 degrees, arms hanging straight down.',
    ],
    formCues: [
      'Keep a flat back and pull the bar to the belly button, leading with the elbows.',
      'Lower under control without rounding the spine.',
    ],
    hedsGuard: 'Brace the spine before the hinge and hold it. Soft knees, never locked.',
  }),
  define({
    ...HANDLES,
    id: 'seated-face-pull',
    name: 'Seated Face Pull',
    muscleGroup: 'Back',
    focus: 'pull',
    isHold: false,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    beltAnchor: SEATED_SHOE_BELT,
    targetMuscles: ['Rear delts', 'Upper traps', 'Rotator cuff'],
    setupSteps: [
      'Sit upright on a floor mat with legs extended and loop the padded belt around both trainers.',
      'Clip a band and handle to each side and hold the handles out in front at about chest height.',
    ],
    formCues: [
      'Pull high and wide toward the forehead, finishing with the hands beside the ears and elbows out.',
      'Keep the chest tall and return the handles slowly without rounding the shoulders.',
    ],
    hedsGuard: 'Light band only. Elbows no higher than the shoulders.',
  }),
  define({
    ...HANDLES,
    id: 'banded-rear-delt-fly',
    name: 'Banded Rear Delt Fly',
    muscleGroup: 'Shoulders',
    focus: 'pull',
    isHold: false,
    difficultyTier: 2,
    jointSafeOnFlare: true,
    beltAnchor: 'Padded belt flat on the floor under both feet, handles clipped to each end',
    targetMuscles: ['Rear delts', 'Upper back', 'Rotator cuff'],
    setupSteps: [
      'Stand on the padded floor belt with feet hip-width apart and clip a band and handle to each end.',
      'Hinge about 45 degrees at the hips with a flat spine and let the arms hang toward the floor.',
    ],
    formCues: [
      'Raise both arms wide to the sides with soft elbows until they are level with the shoulders.',
      'Pause briefly, then lower under control without rounding the back.',
    ],
    hedsGuard: 'Light band only. Soft elbows, and stop at shoulder height so the joint stays centred.',
  }),
  define({
    ...BAR,
    id: 'standing-bicep-curl',
    name: 'Standing Bicep Curl',
    muscleGroup: 'Arms',
    focus: 'pull',
    isHold: false,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    beltAnchor: FEET_BELT,
    targetMuscles: ['Biceps', 'Forearms'],
    setupSteps: [
      'Stand on the belt with feet hip-width apart and clip the bands to the bar ends.',
      'Hold the bar with an underhand shoulder-width grip.',
    ],
    formCues: [
      'Pin the elbows to your sides, curl to the shoulders, and squeeze at the top.',
      'Lower to just short of straight arms each rep.',
    ],
    hedsGuard: 'Stop at 95% elbow extension at the bottom. Never let the elbow snap straight.',
  }),
  define({
    ...HANDLES,
    id: 'hammer-curl',
    name: 'Hammer Curl',
    muscleGroup: 'Arms',
    focus: 'pull',
    isHold: false,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    beltAnchor: 'Belt flat on the floor under both feet, handles clipped to each end',
    targetMuscles: ['Brachialis', 'Brachioradialis', 'Biceps'],
    setupSteps: [
      'Stand on the belt with feet hip-width apart and clip a band and handle to each end.',
      'Hold the handles with palms facing each other.',
    ],
    formCues: [
      'Curl with thumbs pointing up, elbows fixed by the ribs.',
      'Lower for a three-second count.',
    ],
    hedsGuard: 'Neutral wrists on handles. 3-second controlled band return.',
  }),

  define({
    ...BODY,
    id: 'glute-bridge',
    name: 'Glute Bridge',
    muscleGroup: 'Legs & Glutes',
    focus: 'legs',
    isHold: false,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    beltAnchor: 'Lying on the floor with knees bent and feet flat',
    targetMuscles: ['Glutes', 'Hamstrings'],
    setupSteps: [
      'Lie on your back with knees bent, feet flat on the floor, and arms resting at your sides.',
      'Brace the trunk and keep the ribs down before you lift.',
    ],
    formCues: [
      'Drive through the heels, lift the hips, and squeeze the glutes hard at the top for one second.',
      'Keep ribs down to avoid arching the lower back.',
    ],
    hedsGuard: 'Ribs down at the top. Keep the neck relaxed on the floor.',
  }),
  define({
    ...BODY,
    id: 'box-squat',
    name: 'Box Squat (Controlled Tempo)',
    muscleGroup: 'Legs & Glutes',
    focus: 'legs',
    isHold: false,
    difficultyTier: 2,
    jointSafeOnFlare: true,
    progressionTrack: 'squat',
    surface: 'bench',
    beltAnchor: 'Sturdy chair or bench behind you',
    targetMuscles: ['Quads', 'Glutes', 'Adductors'],
    setupSteps: [
      'Stand in front of a sturdy chair or bench, set the foot tripod, and reach the arms forward.',
      'Sit back for a three-second count.',
    ],
    formCues: [
      'Touch the box lightly without collapsing onto it.',
      'Stand up through the whole foot.',
    ],
    hedsGuard: 'Soft lockout at the top. Knees track over the second toe.',
  }),
  define({
    ...WEIGHTS,
    id: 'goblet-squat',
    name: 'Goblet Squat',
    muscleGroup: 'Legs & Glutes',
    focus: 'legs',
    isHold: false,
    difficultyTier: 2,
    jointSafeOnFlare: true,
    progressionTrack: 'squat',
    surface: 'floor',
    beltAnchor: 'Standing on a firm floor, kettlebell or dumbbell held at the chest',
    targetMuscles: ['Quads', 'Glutes', 'Adductors', 'Core'],
    setupSteps: [
      'Stand with feet about shoulder-width apart and hold a kettlebell or dumbbell upright against the centre of the chest.',
      'Brace the trunk and keep the weight close so it acts as a natural counterbalance.',
    ],
    formCues: [
      'Sit the hips down and back, keeping the knees tracking cleanly over the toes.',
      'Drive through the whole foot to stand, stopping short of a hard knee lockout.',
    ],
    hedsGuard: 'Soft lockout at the top. Keep the weight close to the chest and the knees tracking over the toes.',
  }),
  define({
    ...BAR,
    id: 'banded-back-squat',
    name: 'Banded Back Squat',
    muscleGroup: 'Legs & Glutes',
    focus: 'legs',
    isHold: false,
    difficultyTier: 3,
    jointSafeOnFlare: false,
    progressionTrack: 'squat',
    beltAnchor: FEET_BELT,
    targetMuscles: ['Quads', 'Glutes', 'Adductors'],
    setupSteps: [
      'Stand on the belt with feet shoulder-width apart and clip the bands to the bar ends.',
      'Squat down, place the bar across the upper back, and stand up to start.',
    ],
    formCues: [
      'Sit the hips back and down with knees tracking over the toes, chest up and back flat.',
      'Drive through the whole foot to stand.',
    ],
    hedsGuard: 'Soft lockout at the top, never snap the knees straight. Knees track over the second toe.',
  }),
  define({
    ...BAR,
    id: 'romanian-deadlift',
    name: 'Romanian Deadlift',
    muscleGroup: 'Legs & Glutes',
    focus: 'legs',
    isHold: false,
    difficultyTier: 3,
    jointSafeOnFlare: false,
    beltAnchor: FEET_BELT,
    targetMuscles: ['Hamstrings', 'Glutes', 'Spinal erectors'],
    setupSteps: [
      'Stand on the belt with feet hip-width apart, clip the bands, and hold the bar at the thighs.',
      'Unlock the knees slightly.',
    ],
    formCues: [
      'Push the hips back, sliding the bar down the thighs, and stop just below the knee with a flat back.',
      'Drive the hips forward to stand.',
    ],
    hedsGuard: 'Stop the hinge before the hamstrings feel a passive stretch. Soft knees throughout.',
  }),
  define({
    ...BODY,
    id: 'split-squat',
    name: 'Split Squat',
    muscleGroup: 'Legs & Glutes',
    focus: 'legs',
    isHold: false,
    difficultyTier: 3,
    jointSafeOnFlare: false,
    beltAnchor: 'Standing in a split stance on a firm floor, hands on hips',
    targetMuscles: ['Quads', 'Glutes'],
    setupSteps: [
      'Step into a long split stance and place both hands on the hips.',
      'Keep the torso tall and the front foot planted.',
    ],
    formCues: [
      'Lower straight down until the back knee is just above the floor, front knee over the mid-foot.',
      'Finish all reps on one side before switching.',
    ],
    hedsGuard: 'Hold a wall for balance if needed. Front knee never caves inward.',
  }),
  define({
    ...BODY,
    id: 'standing-calf-raise',
    name: 'Standing Calf Raise',
    muscleGroup: 'Legs & Glutes',
    focus: 'legs',
    isHold: false,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    beltAnchor: 'Standing on a firm floor with hands on hips',
    targetMuscles: ['Calves', 'Ankle stabilisers'],
    setupSteps: [
      'Stand with feet hip-width apart and place both hands on the hips.',
      'Stand near a wall if you need light balance support.',
    ],
    formCues: [
      'Rise onto the balls of the feet and pause one second at the top.',
      'Lower slowly to flat feet.',
    ],
    hedsGuard: 'Ankles stacked, no rolling outward. Soft knees, never locked.',
  }),
  define({
    ...BODY,
    id: 'wall-tibialis-raise',
    name: 'Wall Tibialis Raise',
    muscleGroup: 'Legs & Glutes',
    focus: 'legs',
    isHold: false,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    surface: 'wall',
    beltAnchor: 'Back resting against a wall, heels forward',
    targetMuscles: ['Tibialis anterior', 'Ankle stabilisers'],
    setupSteps: [
      'Lean your back against a wall and walk the heels a foot forward.',
      'Keep the knees soft.',
    ],
    formCues: [
      'Lift the toes as high as possible and pause one second at the top.',
      'Lower slowly.',
    ],
    hedsGuard: 'Small controlled range. Keep the ankles straight, no rolling.',
  }),

  define({
    ...BODY,
    id: 'wall-plank',
    name: 'Wall Plank',
    muscleGroup: 'Core',
    focus: 'core',
    isHold: true,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    progressionTrack: 'plank',
    surface: 'wall',
    beltAnchor: 'Forearms on a solid wall at shoulder height',
    targetMuscles: ['Transverse abdominis', 'Rectus abdominis', 'Serratus'],
    setupSteps: [
      'Place forearms on the wall at shoulder height and walk the feet back into a straight lean.',
      'Tuck the pelvis slightly and brace.',
    ],
    formCues: [
      'Push the forearms into the wall with ribs pulled down toward the hips.',
      'Breathe behind the brace.',
    ],
    hedsGuard: 'Active muscle brace only, never hang on passive ligaments. Elbows under shoulders.',
  }),
  define({
    ...BODY,
    id: 'wall-side-plank',
    name: 'Wall Side Plank',
    muscleGroup: 'Core',
    focus: 'core',
    isHold: true,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    progressionTrack: 'plank',
    surface: 'wall',
    beltAnchor: 'One forearm flat against a vertical wall at shoulder height',
    targetMuscles: ['Obliques', 'Transverse abdominis', 'Glute medius'],
    setupSteps: [
      'Stand sideways to a wall and place one forearm flat against it at shoulder height.',
      'Step the feet out until the body forms a rigid diagonal line from head to heel.',
    ],
    formCues: [
      'Brace the underside waist and hip so the body stays in one straight line.',
      'Hold steady and breathe, then switch sides.',
    ],
    hedsGuard: 'Keep the supporting shoulder stacked and the hips lifted. End the hold if the waist sags.',
  }),
  define({
    ...BODY,
    id: 'incline-plank',
    name: 'Incline Plank',
    muscleGroup: 'Core',
    focus: 'core',
    isHold: true,
    difficultyTier: 2,
    jointSafeOnFlare: true,
    progressionTrack: 'plank',
    surface: 'counter',
    beltAnchor: 'Forearms on a stable counter or bench edge',
    targetMuscles: ['Transverse abdominis', 'Rectus abdominis', 'Glutes'],
    setupSteps: [
      'Rest forearms on a fixed counter or bench edge and step back into a straight incline line.',
      'Squeeze glutes and quads.',
    ],
    formCues: [
      'Keep a straight line from head to heel and push the surface away through the forearms.',
      'Breathe slowly and steadily.',
    ],
    hedsGuard: 'Shoulders stacked over elbows. End the set the moment the hips sag.',
  }),
  define({
    ...BODY,
    id: 'forearm-floor-plank',
    name: 'Forearm Floor Plank',
    muscleGroup: 'Core',
    focus: 'core',
    isHold: true,
    difficultyTier: 4,
    jointSafeOnFlare: false,
    progressionTrack: 'plank',
    surface: 'floor',
    beltAnchor: 'Forearms on a mat on the floor',
    targetMuscles: ['Transverse abdominis', 'Rectus abdominis', 'Glutes', 'Shoulders'],
    setupSteps: [
      'Set forearms on a mat with elbows under shoulders and step the feet back hip-width apart.',
      'Squeeze glutes and quads.',
    ],
    formCues: [
      'Pull the elbows toward the toes isometrically and keep a neutral neck.',
      'Breathe short and steady.',
    ],
    hedsGuard: 'Elbows under shoulders, shoulders pushed away from the floor. End the set when form breaks.',
  }),
  define({
    ...BODY,
    id: 'dead-bug-brace',
    name: 'Dead Bug Brace',
    muscleGroup: 'Core',
    focus: 'core',
    isHold: true,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    progressionTrack: 'core-brace',
    surface: 'floor',
    beltAnchor: 'Lying face up on a mat',
    targetMuscles: ['Transverse abdominis', 'Pelvic floor', 'Diaphragm'],
    setupSteps: [
      'Lie face up with knees and hips at 90 degrees and reach the arms up over the shoulders.',
      'Press the lower back gently into the mat.',
    ],
    formCues: [
      'Exhale fully and keep the ribs down, holding lower-back contact the whole time.',
      'Breathe behind the brace.',
    ],
    hedsGuard: 'Active muscle brace only. Gentle low-back contact, never a forced flatten.',
  }),
  define({
    ...HANDLES,
    id: 'banded-woodchopper',
    name: 'Banded Woodchopper',
    muscleGroup: 'Core',
    focus: 'core',
    isHold: false,
    difficultyTier: 3,
    jointSafeOnFlare: false,
    beltAnchor: 'Padded belt flat on the floor under one foot, one handle clipped',
    targetMuscles: ['Obliques', 'Deep core', 'Shoulders'],
    setupSteps: [
      'Stand with the padded belt under one foot, feet wide, and clip one handle to the free end.',
      'Hold the handle with both hands down beside the loaded hip.',
    ],
    formCues: [
      'Pull diagonally up across the body toward the opposite shoulder, rotating through the hips.',
      'Control the return to the start, then switch sides.',
    ],
    hedsGuard: 'Rotate through the hips, not the lower back. Keep the knees soft and the spine tall.',
  }),

  define({
    ...BODY,
    id: 'scapular-wall-slides',
    name: 'Scapular Wall Slides',
    muscleGroup: 'Shoulders',
    focus: 'stability',
    isHold: false,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    surface: 'wall',
    beltAnchor: 'Forearms on a wall, facing it',
    targetMuscles: ['Serratus anterior', 'Lower traps', 'Rotator cuff'],
    setupSteps: [
      'Face a wall with forearms on it, elbows at shoulder height, and lean in slightly.',
      'Press the forearms gently into the wall.',
    ],
    formCues: [
      'Slide the forearms up while spreading the shoulder blades, stopping before the shoulders shrug.',
      'Slide back down under control.',
    ],
    hedsGuard: 'Stop below full overhead. Keep the forearm pressure light and constant.',
  }),
  define({
    ...BODY,
    id: 'wall-external-rotation',
    name: 'Wall External Rotation',
    muscleGroup: 'Shoulders',
    focus: 'stability',
    isHold: true,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    surface: 'wall',
    beltAnchor: 'Standing with the back against a wall, elbows bent and tucked',
    targetMuscles: ['Infraspinatus', 'Teres minor', 'Rotator cuff'],
    setupSteps: [
      'Stand with your back against a wall, elbows bent to 90 degrees and tucked toward the ribs.',
      'Keep the wrists in line with the forearms and the shoulders relaxed.',
    ],
    formCues: [
      'Rotate the forearms outward, pressing the backs of the wrists toward the wall without shrugging.',
      'Hold a moderate effort, then return under control.',
    ],
    hedsGuard: 'Moderate effort, build in slowly. Elbows stay close to the ribs.',
  }),
  define({
    ...BODY,
    id: 'prone-y-hold',
    name: 'Prone Y Isometric Hold',
    muscleGroup: 'Shoulders',
    focus: 'stability',
    isHold: true,
    difficultyTier: 2,
    jointSafeOnFlare: true,
    surface: 'floor',
    beltAnchor: 'Lying face down on a mat or bench',
    targetMuscles: ['Lower traps', 'Rear delts', 'Rotator cuff'],
    setupSteps: [
      'Lie face down with arms overhead in a Y shape, thumbs pointing up.',
      'Rest the forehead on a folded towel.',
    ],
    formCues: [
      'Lift the arms a few centimetres off the floor and draw the shoulder blades down and back.',
      'Hold without shrugging.',
    ],
    hedsGuard: 'Tiny lift only. Never force the arms higher than the muscles can hold.',
  }),
  define({
    ...BODY,
    id: 'prone-t-hold',
    name: 'Prone T Isometric Hold',
    muscleGroup: 'Shoulders',
    focus: 'stability',
    isHold: true,
    difficultyTier: 2,
    jointSafeOnFlare: true,
    surface: 'floor',
    beltAnchor: 'Lying face down on a mat or bench',
    targetMuscles: ['Mid traps', 'Rhomboids', 'Rear delts'],
    setupSteps: [
      'Lie face down with arms out to the sides in a T, thumbs pointing up.',
      'Rest the forehead on a folded towel.',
    ],
    formCues: [
      'Lift the arms just off the floor and squeeze the shoulder blades together.',
      'Keep the neck long.',
    ],
    hedsGuard: 'Arms level with the body, never pulled behind. Soft elbows.',
  }),
  define({
    ...BODY,
    id: 'foot-tripod-drill',
    name: 'Foot Tripod Drill',
    muscleGroup: 'Legs & Glutes',
    focus: 'stability',
    isHold: true,
    difficultyTier: 1,
    jointSafeOnFlare: true,
    surface: 'floor',
    beltAnchor: 'Standing barefoot on a firm floor',
    targetMuscles: ['Foot intrinsics', 'Glute medius', 'Hip rotators'],
    setupSteps: [
      'Stand barefoot with feet hip-width apart and feel the heel, big toe base, and little toe base on the floor.',
      'Unlock the knees slightly.',
    ],
    formCues: [
      'Grip the floor and screw the feet outward without moving them, feeling the arches lift and the glutes switch on.',
      'Hold the torque while breathing.',
    ],
    hedsGuard: 'Knees stay over the toes, never twisted. Soft knees, no locking back.',
  }),
]

export const EXERCISE_BY_ID: Record<string, Exercise> = Object.fromEntries(EXERCISES.map((e) => [e.id, e]))

export const PUSH_UP_LADDER = ['wall-push-up', 'incline-push-up', 'floor-push-up'] as const
export const PLANK_LADDER = ['wall-plank', 'wall-side-plank', 'incline-plank', 'forearm-floor-plank'] as const

export const LADDER_SHORT: Record<string, string> = {
  'wall-push-up': 'Wall',
  'incline-push-up': 'Incline',
  'floor-push-up': 'Floor',
  'wall-plank': 'Wall',
  'wall-side-plank': 'Wall Side',
  'incline-plank': 'Incline',
  'forearm-floor-plank': 'Floor',
}

export function compareExercises(a: Exercise, b: Exercise): number {
  if (a.difficultyTier !== b.difficultyTier) return a.difficultyTier - b.difficultyTier
  if (a.jointSafeOnFlare !== b.jointSafeOnFlare) return a.jointSafeOnFlare ? -1 : 1
  return a.name.localeCompare(b.name)
}

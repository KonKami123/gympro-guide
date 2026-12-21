import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { SearchX, Star, X } from 'lucide-react'
import ExerciseCard from '../components/ExerciseCard'
import FadeScroller from '../components/ui/FadeScroller'
import {
  compareExercises,
  EXERCISE_BY_ID,
  EXERCISES,
  FOCUSES,
  FOCUS_LABEL,
  LADDER_SHORT,
  PLANK_LADDER,
  PUSH_UP_LADDER,
  type Equipment,
  type Exercise,
  type Focus,
} from '../data/exercises'
import { cn } from '../lib/cn'
import { hrefFor, navigate } from '../lib/router'
import { KEYS, usePersistentState } from '../lib/storage'
import { useData } from '../state/data'
import { usePrefs } from '../state/prefs'
import { exerciseHitsRegion, REGION_LABEL, type BodyRegion } from '../utils/recovery'

type FocusTab = 'all' | Focus | 'favourites'
type EquipmentFilter = 'all' | 'gymproluxe' | Equipment

const FOCUS_TABS: { id: FocusTab; label: string }[] = [
  { id: 'all', label: 'All' },
  ...FOCUSES.map((f) => ({ id: f.id, label: f.label })),
  { id: 'favourites', label: 'Favourites' },
]

const EQUIPMENT_TABS: { id: EquipmentFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'gymproluxe', label: 'Gymproluxe' },
  { id: 'bar', label: 'Bar' },
  { id: 'handles', label: 'Handles' },
  { id: 'bodyweight', label: 'Bodyweight' },
  { id: 'weights', label: 'Weights' },
]

const EQUIPMENT_FILTERS = new Set<EquipmentFilter>(EQUIPMENT_TABS.map((t) => t.id))

function isEquipmentFilter(value: string): value is EquipmentFilter {
  return EQUIPMENT_FILTERS.has(value as EquipmentFilter)
}

function matchesFocus(exercise: Exercise, focus: FocusTab, favourites: string[]): boolean {
  if (focus === 'all') return true
  if (focus === 'favourites') return favourites.includes(exercise.id)
  return exercise.focus === focus
}

function matchesEquipment(exercise: Exercise, equipment: EquipmentFilter): boolean {
  if (equipment === 'all') return true
  if (equipment === 'gymproluxe') return exercise.equipment === 'bar' || exercise.equipment === 'handles'
  return exercise.equipment === equipment
}

function Pill({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        'press flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium',
        on ? 'border-line-strong bg-pill text-ink' : 'border-line text-muted hover:text-ink',
      )}
    >
      {children}
    </button>
  )
}

function ProgressionStrip({ title, ids }: { title: string; ids: readonly string[] }) {
  return (
    <section className="mb-4 overflow-x-auto border border-line bg-surface px-3 py-2.5">
      <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{title}</h2>
      <ol className="mt-2 flex min-w-max items-center gap-1.5">
        {ids.map((id, i) => {
          const exercise = EXERCISE_BY_ID[id]
          if (!exercise) return null
          return (
            <li key={id} className="flex items-center gap-1.5">
              <a
                href={hrefFor.exercise(id)}
                className="press flex min-h-11 items-center gap-2 border border-line bg-inset px-3 text-sm font-medium text-ink"
              >
                <span>{LADDER_SHORT[id] ?? exercise.name}</span>
                <span className="text-xs font-medium text-muted">L{exercise.difficultyTier}</span>
              </a>
              {i < ids.length - 1 && (
                <span className="text-muted" aria-hidden>
                  -&gt;
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function ExerciseGrid({
  exercises,
  favourites,
  region,
  onToggleStar,
}: {
  exercises: Exercise[]
  favourites: string[]
  region?: BodyRegion
  onToggleStar: (id: string) => void
}) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
      {exercises.map((e) => (
        <ExerciseCard
          key={e.id}
          exercise={e}
          starred={favourites.includes(e.id)}
          highlighted={!!region && exerciseHitsRegion(e.id, region)}
          onToggleStar={() => onToggleStar(e.id)}
        />
      ))}
    </div>
  )
}

export default function ExercisesView({ region }: { region?: BodyRegion }) {
  const { favourites, toggleFavourite } = useData()
  const { readiness } = usePrefs()
  const [focus, setFocus] = useState<FocusTab>('all')
  const [storedEquipment, setStoredEquipment] = usePersistentState<string>(KEYS.equipmentFilter, 'all')
  const equipment: EquipmentFilter = isEquipmentFilter(storedEquipment) ? storedEquipment : 'all'
  const flareOnly = readiness === 'flare'

  const scoped = useMemo(
    () =>
      EXERCISES.filter(
        (e) => (!region || exerciseHitsRegion(e.id, region)) && (!flareOnly || e.jointSafeOnFlare),
      ),
    [region, flareOnly],
  )

  const focusCounts = useMemo(() => {
    const counts = Object.fromEntries(FOCUS_TABS.map((tab) => [tab.id, 0])) as Record<FocusTab, number>
    for (const exercise of scoped) {
      if (!matchesEquipment(exercise, equipment)) continue
      counts.all += 1
      counts[exercise.focus] += 1
      if (favourites.includes(exercise.id)) counts.favourites += 1
    }
    return counts
  }, [scoped, equipment, favourites])

  const equipmentCounts = useMemo(() => {
    const inFocus = scoped.filter((e) => matchesFocus(e, focus, favourites))
    const counts = Object.fromEntries(EQUIPMENT_TABS.map((tab) => [tab.id, 0])) as Record<EquipmentFilter, number>
    counts.all = inFocus.length
    for (const exercise of inFocus) {
      counts[exercise.equipment] += 1
      if (exercise.equipment === 'bar' || exercise.equipment === 'handles') counts.gymproluxe += 1
    }
    return counts
  }, [scoped, focus, favourites])

  useEffect(() => {
    if (equipment !== 'all' && equipmentCounts[equipment] === 0) setStoredEquipment('all')
  }, [equipment, equipmentCounts, setStoredEquipment])

  const visible = useMemo(
    () =>
      scoped
        .filter((e) => matchesFocus(e, focus, favourites) && matchesEquipment(e, equipment))
        .sort(compareExercises),
    [scoped, focus, favourites, equipment],
  )

  const grouped = useMemo(() => {
    if (focus !== 'all') return null
    return FOCUSES.map((group) => ({
      ...group,
      items: visible.filter((e) => e.focus === group.id),
    })).filter((group) => group.items.length > 0)
  }, [focus, visible])

  const bodyweightVisible = visible.some((e) => e.equipment === 'bodyweight')
  const showPushLadder = focus === 'push' && bodyweightVisible
  const showPlankLadder = focus === 'core' && bodyweightVisible

  const selectFocus = (next: FocusTab) => {
    setFocus(next)
    if (equipment === 'all') return
    const nextCount = scoped.filter((e) => matchesFocus(e, next, favourites) && matchesEquipment(e, equipment)).length
    if (nextCount === 0) setStoredEquipment('all')
  }

  const clearRegion = () => navigate(hrefFor.exercises())

  return (
    <div className="mx-auto w-full max-w-6xl px-3.5 pb-28 pt-3 lg:px-6 lg:pt-4">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h1 className="text-xl font-semibold leading-tight tracking-[-0.01em] lg:text-2xl">Exercises</h1>
        <p className="text-sm text-muted">
          {visible.length} of {EXERCISES.length}
        </p>
      </div>

      <div className="sticky top-0 z-10 -mx-3.5 mb-4 space-y-2 border-b border-line bg-[rgb(3_5_8_/_0.96)] px-3.5 py-2 lg:-mx-6 lg:px-6">
        <FadeScroller className="touch-pan-x">
          {FOCUS_TABS.map((tab) => (
            <Pill key={tab.id} on={focus === tab.id} onClick={() => selectFocus(tab.id)}>
              {tab.id === 'favourites' && (
                <Star className={cn('size-3.5', focus === 'favourites' && 'text-accent')} fill={focus === 'favourites' ? 'currentColor' : 'none'} />
              )}
              {tab.label} ({focusCounts[tab.id]})
            </Pill>
          ))}
        </FadeScroller>
        <div className="flex items-center gap-2">
          <FadeScroller className="min-w-0 flex-1 touch-pan-x">
            {EQUIPMENT_TABS.filter((tab) => tab.id === 'all' || equipmentCounts[tab.id] > 0).map((tab) => (
              <Pill key={tab.id} on={equipment === tab.id} onClick={() => setStoredEquipment(tab.id)}>
                {tab.label} ({equipmentCounts[tab.id]})
              </Pill>
            ))}
          </FadeScroller>
          {region && (
            <button
              type="button"
              onClick={clearRegion}
              className="press flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3.5 text-sm font-medium text-accent"
            >
              {REGION_LABEL[region]}
              <X className="size-3.5" />
            </button>
          )}
        </div>
      </div>

      {showPushLadder && <ProgressionStrip title="Push-Up Ladder" ids={PUSH_UP_LADDER} />}
      {showPlankLadder && <ProgressionStrip title="Plank Ladder" ids={PLANK_LADDER} />}

      {visible.length === 0 ? (
        <div className="card flex flex-col items-center px-6 py-14 text-center">
          <SearchX className="size-8 text-muted" strokeWidth={1.5} />
          <p className="mt-3 font-medium">No exercises match</p>
          <p className="mt-1 max-w-xs text-sm text-muted">Clear the filters to see the full list.</p>
          <button
            type="button"
            onClick={() => {
              setFocus('all')
              setStoredEquipment('all')
              if (region) navigate(hrefFor.exercises())
            }}
            className="press mt-5 min-h-11 border border-line-strong bg-pill px-4 text-sm font-medium"
          >
            Reset filters
          </button>
        </div>
      ) : grouped ? (
        <div className="space-y-7">
          {grouped.map((group) => (
            <section key={group.id}>
              <h2 className="mb-3 flex items-baseline gap-2 text-sm font-semibold text-ink">
                {FOCUS_LABEL[group.id]}
                <span className="text-xs font-medium text-muted">({group.items.length})</span>
              </h2>
              <ExerciseGrid exercises={group.items} favourites={favourites} region={region} onToggleStar={toggleFavourite} />
            </section>
          ))}
        </div>
      ) : (
        <ExerciseGrid exercises={visible} favourites={favourites} region={region} onToggleStar={toggleFavourite} />
      )}
    </div>
  )
}

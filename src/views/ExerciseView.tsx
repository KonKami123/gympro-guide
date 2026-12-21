import { ChevronLeft, ChevronRight } from 'lucide-react'
import ExerciseImage from '../components/ExerciseImage'
import HoldRestTimer from '../components/HoldRestTimer'
import JointGuard from '../components/JointGuard'
import StarButton from '../components/ui/StarButton'
import { EQUIPMENT_LABEL } from '../components/ui/EquipmentBadge'
import { EXERCISE_BY_ID, FOCUS_LABEL } from '../data/exercises'
import { progressionOf } from '../lib/progression'
import { goBack, hrefFor, navigate } from '../lib/router'
import { useData } from '../state/data'

function startingLoad(equipment: string, tier: number): string {
  if (equipment === 'bar' || equipment === 'handles') {
    if (tier <= 2) return 'White band (20 kg)'
    if (tier === 3) return 'Green band (30 kg)'
    return 'Green or White + Green'
  }
  if (equipment === 'weights') return 'Light kettlebell or dumbbell'
  return `Level ${tier}`
}

export default function ExerciseView({ id }: { id: string }) {
  const exercise = EXERCISE_BY_ID[id]
  const { favourites, toggleFavourite } = useData()
  const progression = progressionOf(id)
  const steps = [...exercise.setupSteps, ...exercise.formCues].slice(0, 4)

  return (
    <div className="mx-auto w-full max-w-3xl pb-[calc(7rem+env(safe-area-inset-bottom))]">
      <div className="flex items-center gap-1 px-3.5 pt-3 lg:px-6 lg:pt-5">
        <button
          type="button"
          onClick={() => goBack()}
          aria-label="Back"
          className="press -ml-2 flex size-11 items-center justify-center text-muted hover:text-ink"
        >
          <ChevronLeft className="size-5" />
        </button>
        <p className="min-w-0 flex-1 truncate text-sm text-muted">{FOCUS_LABEL[exercise.focus]}</p>
        <StarButton starred={favourites.includes(id)} onToggle={() => toggleFavourite(id)} />
      </div>

      <figure className="mt-2">
        <ExerciseImage exercise={exercise} className="aspect-video w-full bg-[#0B0F17]" />
        <figcaption className="px-3.5 pt-2 text-center text-xs font-medium tracking-wide text-muted lg:px-6">
          Start -&gt; Finish
        </figcaption>
      </figure>

      <div className="px-3.5 lg:px-6">
        <h1 className="mt-4 text-[1.75rem] font-bold leading-tight tracking-[-0.025em] text-[#F1F5F9]">{exercise.name}</h1>
        <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{exercise.targetMuscles.join(' · ')}</p>

        <section className="mt-4 grid grid-cols-3 gap-2 border border-line bg-surface p-3">
          <div className="min-w-0">
            <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-muted">Equipment</p>
            <p className="mt-1 text-sm leading-snug text-[#F1F5F9]">{EQUIPMENT_LABEL[exercise.equipment]}</p>
          </div>
          <div className="min-w-0">
            <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-muted">Anchor or Surface</p>
            <p className="mt-1 text-sm leading-snug text-[#CBD5E1]">{exercise.beltAnchor}</p>
          </div>
          <div className="min-w-0">
            <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-muted">Starting Band or Level</p>
            <p className="mt-1 text-sm leading-snug text-[#CBD5E1]">{startingLoad(exercise.equipment, exercise.difficultyTier)}</p>
          </div>
        </section>

        <div className="mt-4">
          <JointGuard exercise={exercise} />
        </div>

        <section className="mt-4 border border-line bg-surface p-4">
          <h2 className="text-base font-semibold text-[#F1F5F9]">How To Do It</h2>
          <ol className="mt-4 space-y-4">
            {steps.map((step, i) => (
              <li key={`${i}-${step}`} className="flex gap-3">
                <span className="num flex size-8 shrink-0 items-center justify-center border border-line bg-pill text-sm text-[#F1F5F9]">
                  {i + 1}
                </span>
                <span className="pt-0.5 text-[0.9375rem] leading-7 text-[#CBD5E1]">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {progression && (
          <section className="mt-4 border border-line bg-surface p-4">
            <h2 className="text-base font-semibold text-[#F1F5F9]">{progression.title} progression</h2>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={!progression.easier}
                onClick={() => progression.easier && navigate(hrefFor.exercise(progression.easier))}
                className="press flex min-h-12 items-center justify-center gap-1 border border-line px-3 text-sm font-medium text-ink disabled:opacity-35"
              >
                <ChevronLeft className="size-4" />
                Easier
              </button>
              <button
                type="button"
                disabled={!progression.harder}
                onClick={() => progression.harder && navigate(hrefFor.exercise(progression.harder))}
                className="press flex min-h-12 items-center justify-center gap-1 border border-line px-3 text-sm font-medium text-ink disabled:opacity-35"
              >
                Harder
                <ChevronRight className="size-4" />
              </button>
            </div>
          </section>
        )}

        <div className="mt-4">
          <HoldRestTimer />
        </div>
      </div>
    </div>
  )
}

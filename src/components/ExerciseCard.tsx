import { ShieldCheck } from 'lucide-react'
import type { Exercise } from '../data/exercises'
import { cn } from '../lib/cn'
import { hrefFor } from '../lib/router'
import ExerciseImage from './ExerciseImage'
import EquipmentBadge from './ui/EquipmentBadge'
import StarButton from './ui/StarButton'

interface Props {
  exercise: Exercise
  starred: boolean
  highlighted?: boolean
  onToggleStar: () => void
}

export default function ExerciseCard({ exercise, starred, highlighted, onToggleStar }: Props) {
  return (
    <article
      className={cn(
        'card overflow-hidden transition-colors hover:border-line-strong',
        highlighted && 'border-accent/40 shadow-[0_0_0_1px_color-mix(in_srgb,var(--color-accent)_28%,transparent)]',
      )}
    >
      <a href={hrefFor.exercise(exercise.id)} className="block">
        <ExerciseImage exercise={exercise} zoomable={false} className="aspect-video w-full bg-[#0B0F17]" />
      </a>
      <div className="flex items-start gap-1 px-4 py-3.5">
        <a href={hrefFor.exercise(exercise.id)} className="min-w-0 flex-1">
          <h2 className="text-[1.0625rem] font-semibold leading-snug tracking-tight text-[#F1F5F9]">{exercise.name}</h2>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className="rounded-full border border-line bg-pill px-2.5 py-0.5 text-xs font-medium text-muted">
              Level {exercise.difficultyTier}
            </span>
            <EquipmentBadge equipment={exercise.equipment} withLabel />
            {exercise.jointSafeOnFlare && (
              <span className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent/[0.08] px-2.5 py-0.5 text-xs font-medium text-accent">
                <ShieldCheck className="size-3.5" aria-hidden />
                Flare-Safe
              </span>
            )}
          </div>
        </a>
        <StarButton starred={starred} onToggle={onToggleStar} />
      </div>
    </article>
  )
}

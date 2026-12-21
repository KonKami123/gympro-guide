import { ShieldCheck, ShieldAlert } from 'lucide-react'
import type { Exercise } from '../data/exercises'
import { cn } from '../lib/cn'

export default function JointGuard({ exercise, className }: { exercise: Exercise; className?: string }) {
  const Icon = exercise.jointSafeOnFlare ? ShieldCheck : ShieldAlert
  return (
    <div
      role="note"
      aria-label="hEDS Joint Safety"
      className={cn('flex gap-3 border border-accent/30 bg-accent/[0.08] p-4', className)}
    >
      <Icon className="mt-0.5 size-5 shrink-0 text-accent" strokeWidth={1.75} />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold tracking-wide text-accent">
          hEDS Joint Safety
          <span className={cn('ml-2 font-medium', exercise.jointSafeOnFlare ? 'text-muted' : 'text-amber-300')}>
            {exercise.jointSafeOnFlare ? 'Flare-safe' : 'Standard days only'}
          </span>
        </p>
        <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-[#F1F5F9]">{exercise.hedsGuard}</p>
      </div>
    </div>
  )
}

import { useMemo, useState } from 'react'
import { RefreshCw, ShieldCheck } from 'lucide-react'
import ExerciseImage from '../components/ExerciseImage'
import PageHeader from '../components/ui/PageHeader'
import { BUILDER_BUDGETS } from '../config'
import { EXERCISE_BY_ID } from '../data/exercises'
import { cn } from '../lib/cn'
import {
  buildProtocol,
  EQUIPMENT_MODES,
  GOALS,
  PHASES,
  swapAlternative,
  type Budget,
  type EquipmentMode,
  type Goal,
  type ProtocolInputs,
  type ProtocolItem,
} from '../lib/protocol'
import { hrefFor } from '../lib/router'
import { usePrefs, type Readiness } from '../state/prefs'

const DEFAULT_INPUTS: Omit<ProtocolInputs, 'readiness'> = { minutes: 20, goal: 'full', equipment: 'all' }

function Choice({ on, onClick, title }: { on: boolean; onClick: () => void; title: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        'press flex min-h-12 items-center justify-center border px-3 text-sm font-medium',
        on ? 'border-accent/50 bg-accent/[0.08] text-ink' : 'border-line bg-inset text-muted hover:border-line-strong',
      )}
    >
      {title}
    </button>
  )
}

export default function RoutineView() {
  const prefs = usePrefs()
  const [base, setBase] = useState(DEFAULT_INPUTS)
  const readiness = prefs.readiness
  const inputs = useMemo<ProtocolInputs>(() => ({ ...base, readiness }), [base, readiness])
  const generated = useMemo(() => buildProtocol(inputs), [inputs])
  const key = `${inputs.minutes}|${inputs.goal}|${inputs.equipment}|${inputs.readiness}`
  const [swaps, setSwaps] = useState<{ key: string; items: Record<number, ProtocolItem> }>({ key, items: {} })
  const items = generated.items.map((it, i) => (swaps.key === key ? (swaps.items[i] ?? it) : it))

  const swap = (index: number) => {
    const next = swapAlternative({ inputs, items }, index)
    if (!next) return
    setSwaps((s) => ({ key, items: { ...(s.key === key ? s.items : {}), [index]: next } }))
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-3.5 pb-28 pt-4 lg:px-6 lg:pt-5">
      <PageHeader title="Routine" subtitle="Pick time, focus, equipment, and flare-safe mode." />

      <section className="space-y-4 border border-line bg-surface p-4">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-muted">Time</p>
          <div className="grid grid-cols-3 gap-2">
            {BUILDER_BUDGETS.map((m) => (
              <Choice key={m} on={base.minutes === m} onClick={() => setBase((b) => ({ ...b, minutes: m as Budget }))} title={`${m} min`} />
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-muted">Focus</p>
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(GOALS) as Goal[]).map((g) => (
              <Choice key={g} on={base.goal === g} onClick={() => setBase((b) => ({ ...b, goal: g }))} title={GOALS[g].label} />
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-muted">Equipment</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {EQUIPMENT_MODES.map((m) => (
              <Choice
                key={m.value}
                on={base.equipment === m.value}
                onClick={() => setBase((b) => ({ ...b, equipment: m.value as EquipmentMode }))}
                title={m.label}
              />
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-muted">Flare-Safe</p>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { value: 'standard', label: 'Standard' },
                { value: 'flare', label: 'Flare-Safe' },
              ] as { value: Readiness; label: string }[]
            ).map((r) => (
              <Choice key={r.value} on={readiness === r.value} onClick={() => prefs.setReadiness(r.value)} title={r.label} />
            ))}
          </div>
        </div>
      </section>

      <div className="mt-6 space-y-6">
        {PHASES.map((phase) => {
          const rows = items.map((it, i) => ({ it, i })).filter(({ it }) => it.phase === phase.value)
          return (
            <section key={phase.value}>
              <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink">
                {phase.label}
                <span className="h-px flex-1 bg-line" />
              </h2>
              {rows.length === 0 && <p className="text-sm text-muted">No matching movements for this mode.</p>}
              <ul className="space-y-2">
                {rows.map(({ it, i }) => {
                  const ex = EXERCISE_BY_ID[it.exerciseId]
                  if (!ex) return null
                  return (
                    <li key={`${i}-${it.exerciseId}`} className="flex items-stretch gap-1 border border-line bg-inset">
                      <a href={hrefFor.exercise(ex.id)} className="flex min-w-0 flex-1 items-center gap-3 p-2">
                        <span className="relative block aspect-video w-28 shrink-0 overflow-hidden bg-[#0B0F17]">
                          <ExerciseImage exercise={ex} zoomable={false} compact />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-1.5">
                            <span className="truncate text-base font-semibold text-ink">{ex.name}</span>
                            {ex.jointSafeOnFlare && <ShieldCheck className="size-3.5 shrink-0 text-accent/80" aria-label="Flare-safe" />}
                          </span>
                          <span className="mt-1 block text-sm text-muted">
                            {it.sets} x {it.dose}
                          </span>
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={() => swap(i)}
                        aria-label={`Swap ${ex.name} for an alternative`}
                        className="press flex min-h-11 shrink-0 items-center gap-1.5 px-3 text-xs font-medium text-muted hover:text-accent"
                      >
                        <RefreshCw className="size-3.5" />
                        Swap
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}

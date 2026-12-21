import { useEffect, useRef, useState, type ComponentType } from 'react'
import { CornerDownLeft, House, Layers, LibraryBig, Palette, Search, Settings2, ShieldCheck } from 'lucide-react'
import { EXERCISES, FOCUS_LABEL } from '../data/exercises'
import { cn } from '../lib/cn'
import { hrefFor, navigate } from '../lib/router'
import { matchesQuery } from '../lib/search'
import { ACCENTS, usePrefs } from '../state/prefs'
import EquipmentBadge from './ui/EquipmentBadge'
import Sheet from './ui/Sheet'

interface Props {
  open: boolean
  onClose: () => void
  onSettings: () => void
  onLoadReference: () => void
}

interface Command {
  id: string
  label: string
  hint: string
  icon: ComponentType<{ className?: string }>
  run: () => void
}

const EXERCISE_LIMIT = 40

export default function CommandPalette(props: Props) {
  return (
    <Sheet open={props.open} onClose={props.onClose} title="Search" subtitle="Find an exercise or jump to a view">
      <CommandList {...props} />
    </Sheet>
  )
}

function CommandList({ onClose, onSettings, onLoadReference }: Props) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLUListElement>(null)
  const prefs = usePrefs()
  const other = ACCENTS.find((a) => a.value !== prefs.accent)!

  const actions: Command[] = [
    { id: 'body', label: 'Open Body', hint: 'Muscle picker', icon: House, run: () => navigate(hrefFor.tab('body')) },
    { id: 'exercises', label: 'Open Exercises', hint: 'Exercise library', icon: LibraryBig, run: () => navigate(hrefFor.tab('exercises')) },
    { id: 'routine', label: 'Open Routine', hint: 'Quick workout generator', icon: LibraryBig, run: () => navigate(hrefFor.tab('routine')) },
    {
      id: 'readiness',
      label: prefs.readiness === 'flare' ? 'Turn Flare-Safe off' : 'Turn Flare-Safe on',
      hint: 'Joint-safe filter',
      icon: ShieldCheck,
      run: () => prefs.setReadiness(prefs.readiness === 'flare' ? 'standard' : 'flare'),
    },
    { id: 'accent', label: `Switch theme: ${other.label}`, hint: 'Accent colour', icon: Palette, run: () => prefs.setAccent(other.value) },
    { id: 'load', label: 'Band Guide', hint: 'Band colours and weights', icon: Layers, run: onLoadReference },
    { id: 'settings', label: 'Settings', hint: 'Name and theme', icon: Settings2, run: onSettings },
  ]

  const q = query.trim().toLowerCase()
  const matchedActions = q ? actions.filter((a) => `${a.label} ${a.hint}`.toLowerCase().includes(q)) : actions
  const exercises = EXERCISES.filter((e) => matchesQuery(e, query)).slice(0, EXERCISE_LIMIT)
  const total = matchedActions.length + exercises.length
  const index = Math.min(active, Math.max(0, total - 1))

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${index}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [index])

  const run = (i: number) => {
    onClose()
    if (i < matchedActions.length) matchedActions[i].run()
    else {
      const ex = exercises[i - matchedActions.length]
      if (ex) navigate(hrefFor.exercise(ex.id))
    }
  }

  const row = (i: number) =>
    cn('press flex min-h-12 w-full items-center gap-3 px-2 py-1.5 text-left', i === index ? 'bg-pill' : 'hover:bg-white/[0.03]')

  return (
    <div>
      <div className="sticky top-0 z-10 bg-window pb-2">
        <label className="flex min-h-12 items-center gap-2.5 border border-line bg-inset pl-3 transition-colors focus-within:border-accent/50">
          <Search className="size-4 shrink-0 text-accent" />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                setActive(Math.min(total - 1, index + 1))
              } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                setActive(Math.max(0, index - 1))
              } else if (e.key === 'Enter' && total) {
                e.preventDefault()
                run(index)
              }
            }}
            placeholder="Exercise, muscle, focus, or action"
            aria-label="Search"
            className="h-12 w-full min-w-0 bg-transparent text-[0.9375rem] outline-none placeholder:text-faint"
          />
        </label>
      </div>

      <ul ref={listRef} className="pb-1">
        {matchedActions.length > 0 && <li className="px-2 pb-1 pt-2 text-xs font-medium uppercase tracking-[0.12em] text-muted">Quick actions</li>}
        {matchedActions.map((a, i) => (
          <li key={a.id}>
            <button type="button" data-index={i} onClick={() => run(i)} onMouseMove={() => setActive(i)} className={row(i)}>
              <span className="flex size-9 shrink-0 items-center justify-center border border-accent/20 bg-accent/[0.08] text-accent">
                <a.icon className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{a.label}</span>
                <span className="block truncate text-xs text-muted">{a.hint}</span>
              </span>
              {i === index && <CornerDownLeft className="size-4 shrink-0 text-faint max-lg:hidden" />}
            </button>
          </li>
        ))}
        {exercises.length > 0 && <li className="px-2 pb-1 pt-3 text-xs font-medium uppercase tracking-[0.12em] text-muted">Exercises</li>}
        {exercises.map((e, j) => {
          const i = matchedActions.length + j
          return (
            <li key={e.id}>
              <button type="button" data-index={i} onClick={() => run(i)} onMouseMove={() => setActive(i)} className={row(i)}>
                <EquipmentBadge equipment={e.equipment} className="size-9" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{e.name}</span>
                  <span className="block truncate text-xs text-muted">
                    {e.muscleGroup} · {FOCUS_LABEL[e.focus]}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
        {!total && <li className="py-10 text-center text-sm text-muted">No matches for "{query}"</li>}
      </ul>
    </div>
  )
}

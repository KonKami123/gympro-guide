import { Dumbbell, LibraryBig, PersonStanding, type LucideIcon } from 'lucide-react'
import { tapHaptic } from '../lib/haptics'
import { hrefFor, navigate, type Route, type Tab } from '../lib/router'

const ITEMS: { id: Tab; label: string; icon: LucideIcon }[] = [
  { id: 'body', label: 'Body', icon: PersonStanding },
  { id: 'exercises', label: 'Exercises', icon: LibraryBig },
  { id: 'routine', label: 'Routine', icon: Dumbbell },
]

function currentTab(route: Route): Tab {
  if (route.name === 'exercise' || route.name === 'exercises') return 'exercises'
  return route.name
}

export default function Dock({ route }: { route: Route }) {
  const lit = currentTab(route)
  return (
    <nav
      aria-label="Main"
      className="pointer-events-none fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] z-[45] flex justify-center px-3"
    >
      <ul className="nav-dock pointer-events-auto">
        {ITEMS.map(({ id, label, icon: Icon }) => {
          const on = lit === id
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => {
                  tapHaptic()
                  navigate(hrefFor.tab(id))
                }}
                aria-label={label}
                aria-current={on ? 'true' : undefined}
                className="nav-dock-item press"
              >
                <Icon className="size-5" strokeWidth={1.75} />
                <span className="nav-dock-label">{label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

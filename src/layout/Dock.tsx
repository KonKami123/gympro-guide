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
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center border-t border-line bg-surface px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md lg:bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] lg:border-t-0 lg:bg-transparent lg:px-3 lg:pb-0 lg:pt-0 lg:backdrop-blur-none"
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

import { Layers, Search, Settings2, ShieldCheck } from 'lucide-react'
import { useShell } from './shell'
import { cn } from '../lib/cn'
import { tapHaptic } from '../lib/haptics'
import { usePrefs } from '../state/prefs'

const iconBtn =
  'press flex size-11 shrink-0 items-center justify-center border border-white/10 bg-black/30 text-muted hover:border-accent/40 hover:text-ink'

export default function TopBar() {
  const { displayName, readiness, setReadiness } = usePrefs()
  const { openCommand, openSettings, openLoadReference } = useShell()
  const flare = readiness === 'flare'

  return (
    <header className="relative z-20 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-line bg-[rgb(3_5_8_/_0.92)] px-3 pt-[env(safe-area-inset-top)] lg:h-16 lg:px-6">
      <p className="min-w-0 truncate text-lg font-semibold tracking-tight text-ink lg:text-xl">{displayName}</p>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => {
            tapHaptic()
            setReadiness(flare ? 'standard' : 'flare')
          }}
          aria-pressed={flare}
          className={cn(
            'press flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[13px] font-medium',
            flare ? 'border-amber-300/45 bg-amber-300/10 text-amber-200' : 'border-accent/35 bg-accent/[0.07] text-accent',
          )}
        >
          <ShieldCheck className="size-3.5" />
          Flare-Safe
        </button>
        <button type="button" onClick={openCommand} aria-label="Search" className={iconBtn}>
          <Search className="size-4" />
        </button>
        <button
          type="button"
          onClick={openLoadReference}
          className="press flex min-h-11 shrink-0 items-center gap-1.5 border border-white/10 bg-black/30 px-2.5 text-[13px] font-medium text-muted hover:border-accent/40 hover:text-ink lg:px-3"
        >
          <Layers className="size-3.5" />
          <span className="max-sm:hidden">Band Guide</span>
          <span className="sm:hidden">Bands</span>
        </button>
        <button type="button" onClick={openSettings} aria-label="Settings" className={iconBtn}>
          <Settings2 className="size-4" />
        </button>
      </div>
    </header>
  )
}

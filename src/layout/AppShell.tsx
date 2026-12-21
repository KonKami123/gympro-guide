import { useEffect, useMemo, useState, type ReactNode } from 'react'
import CommandPalette from '../components/CommandPalette'
import LoadReferenceSheet from '../components/LoadReferenceSheet'
import SettingsModal from '../components/SettingsModal'
import type { Route } from '../lib/router'
import Dock from './Dock'
import { ShellContext } from './shell'
import TopBar from './TopBar'

type Overlay = 'settings' | 'loadRef' | 'command' | null

export default function AppShell({ route, children }: { route: Route; children: ReactNode }) {
  const [overlay, setOverlay] = useState<Overlay>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOverlay((o) => (o === 'command' ? null : 'command'))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const actions = useMemo(
    () => ({
      openSettings: () => setOverlay('settings'),
      openLoadReference: () => setOverlay('loadRef'),
      openCommand: () => setOverlay('command'),
    }),
    [],
  )
  const close = () => setOverlay(null)

  return (
    <ShellContext.Provider value={actions}>
      <div className="flex h-full flex-col bg-canvas">
        <TopBar />
        <main className={route.name === 'body' ? 'relative z-0 min-h-0 flex-1 overflow-hidden pb-[calc(6.5rem+env(safe-area-inset-bottom))]' : 'relative z-0 min-h-0 flex-1 overflow-y-auto pb-[calc(6.5rem+env(safe-area-inset-bottom))]'}>
          {children}
        </main>
        <Dock route={route} />
      </div>

      <SettingsModal open={overlay === 'settings'} onClose={close} />
      <LoadReferenceSheet open={overlay === 'loadRef'} onClose={close} />
      <CommandPalette open={overlay === 'command'} onClose={close} onSettings={actions.openSettings} onLoadReference={actions.openLoadReference} />
    </ShellContext.Provider>
  )
}

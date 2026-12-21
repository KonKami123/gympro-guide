import { Check } from 'lucide-react'
import { APP_NAME_MAX, DEFAULT_APP_NAME } from '../config'
import { cn } from '../lib/cn'
import { ACCENTS, usePrefs } from '../state/prefs'
import Sheet from './ui/Sheet'

export default function SettingsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const prefs = usePrefs()

  return (
    <Sheet open={open} onClose={onClose} title="Settings">
      <div className="space-y-4">
        <label className="block">
          <span className="block text-[13px] text-muted">App name</span>
          <input
            value={prefs.name}
            onChange={(e) => prefs.setName(e.target.value)}
            onBlur={() => !prefs.name.trim() && prefs.setName(DEFAULT_APP_NAME)}
            maxLength={APP_NAME_MAX}
            placeholder={DEFAULT_APP_NAME}
            className="mt-1.5 h-11 w-full border border-line bg-inset px-3 text-[0.9375rem] font-medium outline-none transition-colors focus:border-accent/50"
          />
        </label>
        <div>
          <span className="block text-[13px] text-muted">Theme</span>
          <div className="mt-1.5 grid grid-cols-2 gap-2">
            {ACCENTS.map((a) => {
              const on = prefs.accent === a.value
              return (
                <button
                  key={a.value}
                  type="button"
                  onClick={() => prefs.setAccent(a.value)}
                  aria-pressed={on}
                  className={cn(
                    'press flex min-h-12 items-center gap-2.5 border px-3 text-left text-sm font-medium',
                    on ? 'border-line-strong bg-pill text-ink' : 'border-line bg-inset text-muted hover:text-ink',
                  )}
                >
                  <span className="size-4 shrink-0 rounded-full" style={{ background: a.hex, boxShadow: on ? `0 0 12px ${a.hex}80` : undefined }} />
                  <span className="min-w-0 flex-1">{a.label}</span>
                  {on && <Check className="size-4 shrink-0" />}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </Sheet>
  )
}

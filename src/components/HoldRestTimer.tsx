import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { TIMER_PRESETS } from '../config'
import { playChime, unlockAudio } from '../lib/audio'
import { cn } from '../lib/cn'
import { formatClock } from '../lib/format'
import { tapHaptic } from '../lib/haptics'

export default function HoldRestTimer() {
  const [duration, setDuration] = useState(30)
  const [endAt, setEndAt] = useState<number | null>(null)
  const [remaining, setRemaining] = useState(30)
  const [now, setNow] = useState(() => Date.now())
  const finished = useRef(false)

  const running = endAt !== null
  const left = running ? Math.max(0, Math.ceil((endAt - now) / 1000)) : remaining
  const done = !running && remaining === 0

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(id)
  }, [running])

  useEffect(() => {
    if (!running || left > 0 || finished.current) return
    finished.current = true
    setEndAt(null)
    setRemaining(0)
    playChime()
    navigator.vibrate?.([200, 80, 200])
  }, [running, left])

  const start = (seconds = duration) => {
    unlockAudio()
    tapHaptic()
    finished.current = false
    setDuration(seconds)
    setRemaining(seconds)
    setNow(Date.now())
    setEndAt(Date.now() + seconds * 1000)
  }

  const pause = () => {
    if (endAt === null) return
    tapHaptic()
    setRemaining(Math.max(0, Math.ceil((endAt - Date.now()) / 1000)))
    setEndAt(null)
  }

  const reset = () => {
    tapHaptic()
    finished.current = false
    setEndAt(null)
    setRemaining(duration)
  }

  return (
    <section className="border border-line bg-surface/80 p-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom))]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted">Hold / Rest timer</p>
          <p className={cn('num mt-1 text-2xl font-semibold', done ? 'text-accent' : 'text-ink')}>{formatClock(left)}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => (running ? pause() : start(left > 0 ? left : duration))}
            className="press flex min-h-11 items-center gap-1.5 border border-line-strong bg-pill px-3 text-sm font-medium text-ink"
          >
            {running ? <Pause className="size-4" /> : <Play className="size-4" />}
            {running ? 'Pause' : done ? 'Restart' : 'Start'}
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="Reset timer"
            className="press flex size-11 items-center justify-center border border-line text-muted hover:text-ink"
          >
            <RotateCcw className="size-4" />
          </button>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {TIMER_PRESETS.map((seconds) => (
          <button
            key={seconds}
            type="button"
            onClick={() => start(seconds)}
            className={cn(
              'press num min-h-11 border text-sm font-medium',
              duration === seconds && !done ? 'border-accent/40 bg-accent/10 text-accent' : 'border-line text-muted hover:text-ink',
            )}
          >
            {seconds}s
          </button>
        ))}
      </div>
    </section>
  )
}

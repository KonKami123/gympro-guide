import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Maximize2, X } from 'lucide-react'
import { FOCUS_LABEL, type Exercise } from '../data/exercises'
import { cn } from '../lib/cn'
import { EQUIPMENT_ICON, EQUIPMENT_LABEL } from './ui/EquipmentBadge'

type Status = 'loading' | 'ready' | 'missing'

export function ExercisePlaceholder({ exercise, compact }: { exercise: Exercise; compact?: boolean }) {
  const Icon = EQUIPMENT_ICON[exercise.equipment]
  return (
    <div className="blueprint absolute inset-0 flex flex-col items-center justify-center gap-2 p-4">
      <span className="flex size-14 items-center justify-center border border-accent/25 bg-black/40 text-accent/80">
        <Icon className="size-7" strokeWidth={1.25} />
      </span>
      {!compact && (
        <p className="text-center text-xs text-muted">
          {EQUIPMENT_LABEL[exercise.equipment]} · {FOCUS_LABEL[exercise.focus]}
        </p>
      )}
    </div>
  )
}

export default function ExerciseImage({
  exercise,
  zoomable = true,
  compact = false,
  className,
}: {
  exercise: Exercise
  zoomable?: boolean
  compact?: boolean
  className?: string
}) {
  const [status, setStatus] = useState<Status>('loading')
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    setStatus('loading')
    setZoomed(false)
  }, [exercise.id])

  useEffect(() => {
    if (!zoomed) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setZoomed(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoomed])

  return (
    <>
      <div className={cn('relative overflow-hidden bg-[#0B0F17]', compact ? 'size-full' : 'aspect-video w-full', className)}>
        {status !== 'ready' && <ExercisePlaceholder exercise={exercise} compact={compact || status === 'loading'} />}
        {status !== 'missing' &&
          (zoomable ? (
            <button
              type="button"
              onClick={() => status === 'ready' && setZoomed(true)}
              aria-label="View image full screen"
              className={cn('group absolute inset-0 transition-opacity duration-300', status === 'ready' ? 'opacity-100' : 'opacity-0')}
            >
              <img
                src={exercise.image}
                alt={exercise.name}
                onLoad={() => setStatus('ready')}
                onError={() => setStatus('missing')}
                className="aspect-video size-full w-full object-cover"
              />
              <span className="glass absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full border border-line-strong text-muted opacity-0 transition-opacity group-hover:opacity-100 max-lg:opacity-100">
                <Maximize2 className="size-4" />
              </span>
            </button>
          ) : (
            <img
              src={exercise.image}
              alt=""
              onLoad={() => setStatus('ready')}
              onError={() => setStatus('missing')}
              className={cn(
                'absolute inset-0 aspect-video size-full w-full object-cover transition-opacity duration-300',
                status === 'ready' ? 'opacity-100' : 'opacity-0',
              )}
            />
          ))}
      </div>

      {zoomed &&
        createPortal(
          <div
            role="dialog"
            aria-label={`${exercise.name} image`}
            onClick={() => setZoomed(false)}
            className="animate-fade fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl"
          >
            <img src={exercise.image} alt={exercise.name} className="animate-pop max-h-full max-w-full object-contain" />
            <button
              type="button"
              aria-label="Close"
              className="glass press absolute right-4 top-[calc(env(safe-area-inset-top)+1rem)] flex size-11 items-center justify-center rounded-full border border-line-strong text-ink"
            >
              <X className="size-5" />
            </button>
          </div>,
          document.body,
        )}
    </>
  )
}

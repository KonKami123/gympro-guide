import { memo, useEffect, useState, type CSSProperties } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '../../lib/cn'
import { REGION_LABEL, type BodyRegion } from '../../utils/recovery'

export type BodyView = 'front' | 'back'
type AvatarStatus = 'loading' | 'ready' | 'missing'

const AVATAR_SRC: Record<BodyView, string> = { front: '/images/avatar/front.png', back: '/images/avatar/back.png' }

interface ScanNode {
  region: BodyRegion
  x: number
  y: number
  mirror?: boolean
}

const NODES: Record<BodyView, ScanNode[]> = {
  front: [
    { region: 'front-deltoids', x: 31, y: 24 },
    { region: 'front-deltoids', x: 69, y: 24, mirror: true },
    { region: 'chest', x: 43, y: 28 },
    { region: 'chest', x: 57, y: 28, mirror: true },
    { region: 'biceps', x: 27, y: 34 },
    { region: 'forearm', x: 22, y: 43 },
    { region: 'abs', x: 50, y: 38 },
    { region: 'obliques', x: 39, y: 40 },
    { region: 'abductors', x: 35, y: 51 },
    { region: 'adductor', x: 46, y: 56 },
    { region: 'quadriceps', x: 40, y: 58 },
    { region: 'calves', x: 38, y: 75 },
  ],
  back: [
    { region: 'trapezius', x: 50, y: 20 },
    { region: 'back-deltoids', x: 31, y: 24 },
    { region: 'back-deltoids', x: 69, y: 24, mirror: true },
    { region: 'upper-back', x: 50, y: 29 },
    { region: 'triceps', x: 27, y: 34 },
    { region: 'lower-back', x: 50, y: 41 },
    { region: 'gluteal', x: 42, y: 50 },
    { region: 'hamstring', x: 40, y: 62 },
    { region: 'calves', x: 38, y: 75 },
  ],
}

const VIEWS: { value: BodyView; label: string }[] = [
  { value: 'front', label: 'Front' },
  { value: 'back', label: 'Back' },
]

function Wireframe({ loading }: { loading: boolean }) {
  return (
    <svg
      viewBox="0 0 90 160"
      className={cn('absolute inset-0 size-full text-accent', loading ? 'opacity-30' : 'opacity-20')}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.4"
      strokeDasharray="1.2 1.2"
      aria-hidden
    >
      <ellipse cx="45" cy="17" rx="6" ry="7.5" />
      <path d="M38 27 L52 27 L66 34 L72 70 M24 70 L28 34 L38 27 M33 40 L35 76 L55 76 L57 40 M36 76 L34 146 M54 76 L56 146 M45 80 L45 146" />
    </svg>
  )
}

interface Props {
  onSelect: (region: BodyRegion) => void
}

export default memo(function CharacterHUD({ onSelect }: Props) {
  const reduced = useReducedMotion()
  const [view, setView] = useState<BodyView>('front')
  const [hovered, setHovered] = useState<BodyRegion | null>(null)
  const [avatar, setAvatar] = useState<Record<BodyView, AvatarStatus>>({ front: 'loading', back: 'loading' })
  const status = avatar[view]

  useEffect(() => {
    let live = true
    for (const v of VIEWS) {
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => live && setAvatar((a) => ({ ...a, [v.value]: 'ready' }))
      img.onerror = () => live && setAvatar((a) => ({ ...a, [v.value]: 'missing' }))
      img.src = AVATAR_SRC[v.value]
    }
    return () => {
      live = false
    }
  }, [])

  return (
    <div className="flex flex-col items-center" aria-label="Body scanner">
      <div className="scanner-box">
        <div className="projector" aria-hidden>
          {!reduced && <span className="projector-arc" />}
          <span className="projector-ring" />
          <span className="projector-ring" data-inner="" />
        </div>

        {status !== 'ready' && <Wireframe loading={status === 'loading'} />}
        {status === 'ready' && (
          <motion.img
            key={view}
            src={AVATAR_SRC[view]}
            alt=""
            draggable={false}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.14, ease: 'linear' }}
            className="hologram pointer-events-none absolute inset-0 size-full select-none object-contain"
          />
        )}

        <motion.div
          key={`nodes-${view}`}
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.14, ease: 'linear' }}
          className="absolute inset-0"
          onPointerLeave={() => setHovered(null)}
        >
          {NODES[view].map(({ region, x, y, mirror }) => {
            const hover = hovered === region
            return (
              <button
                key={`${region}-${x}`}
                type="button"
                onClick={() => onSelect(region)}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setHovered(region)
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'mouse') setHovered((current) => (current === region ? null : current))
                }}
                aria-label={REGION_LABEL[region]}
                aria-hidden={mirror || undefined}
                tabIndex={mirror ? -1 : undefined}
                data-mirror={mirror ? '' : undefined}
                data-hover={hover ? '' : undefined}
                data-tip-left={x > 55 ? '' : undefined}
                className="hud-node"
                style={{ left: `${x}%`, top: `${y}%` } as CSSProperties}
              >
                <span className="hud-node-ring" aria-hidden />
                <span className="hud-node-core" aria-hidden />
                {hover && !mirror && <span className="hud-node-tip">{REGION_LABEL[region]}</span>}
              </button>
            )
          })}
        </motion.div>
      </div>

      <div role="radiogroup" aria-label="Body view" className="mt-1 flex border border-white/10 bg-black/40 p-0.5">
        {VIEWS.map((v) => {
          const on = v.value === view
          return (
            <button
              key={v.value}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setView(v.value)}
              className={cn(
                'press flex min-h-11 min-w-16 items-center justify-center px-3 text-[13px] font-medium',
                on ? 'bg-accent/15 text-accent' : 'text-muted hover:text-ink',
              )}
            >
              {v.label}
            </button>
          )
        })}
      </div>
    </div>
  )
})

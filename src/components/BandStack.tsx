import { useLayoutEffect } from 'react'
import { motion, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { BAND_BY_ID, type BandColor } from '../data/bands'
import { kgFor, slotsFor, type Slot } from '../lib/bandMath'
import { cn } from '../lib/cn'

type Size = 'xs' | 'sm' | 'md' | 'lg'

interface Props {
  band?: string
  colors?: BandColor[]
  size?: Size
  showKg?: boolean
  animateKg?: boolean
  className?: string
}

const SLOT_CLASS: Record<BandColor, string> = {
  white: 'bg-band-white shadow-[inset_0_-1px_0_rgb(0_0_0/0.18),0_0_6px_rgb(244_244_245/0.18)]',
  green: 'bg-band-green shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_0_6px_rgb(34_197_94/0.3)]',
  black: 'bg-band-black ring-1 ring-white/35 shadow-[inset_0_1px_0_rgb(255_255_255/0.18)]',
}

const SIZE: Record<Size, { capsule: string; gap: string; tray: string; kg: string; unit: string }> = {
  xs: { capsule: 'h-2.5 w-1', gap: 'gap-[2px]', tray: 'px-1 py-[3px] rounded-[5px]', kg: 'text-xs', unit: 'text-[12px]' },
  sm: { capsule: 'h-3.5 w-1.5', gap: 'gap-[3px]', tray: 'px-1.5 py-1 rounded-md', kg: 'text-sm', unit: 'text-[11px]' },
  md: { capsule: 'h-5 w-2', gap: 'gap-1', tray: 'px-2 py-1.5 rounded-lg', kg: 'text-lg', unit: 'text-xs' },
  lg: { capsule: 'h-8 w-3', gap: 'gap-1.5', tray: 'px-2.5 py-2 rounded-xl', kg: 'text-4xl', unit: 'text-base' },
}

function Capsule({ slot, className }: { slot: Slot; className: string }) {
  return (
    <span
      className={cn(
        'rounded-full transition-colors duration-300',
        className,
        slot ? SLOT_CLASS[slot] : 'bg-white/[0.04] ring-1 ring-inset ring-white/10',
      )}
    />
  )
}

function PeakKg({ kg, className }: { kg: number; className: string }) {
  const reduced = useReducedMotion()
  const value = useSpring(kg, { duration: 240, bounce: 0 })
  const rounded = useTransform(value, Math.round)
  useLayoutEffect(() => {
    if (reduced) value.jump(kg)
    else value.set(kg)
  }, [kg, reduced, value])

  return <motion.span className={className}>{rounded}</motion.span>
}

// The six attachment slots of the Gymproluxe bar, filled two at a time by each band pair.
export default function BandStack({ band, colors, size = 'sm', showKg = true, animateKg, className }: Props) {
  const resolved = colors ?? BAND_BY_ID[band ?? '']?.colors ?? []
  const s = SIZE[size]
  const kg = kgFor(resolved)
  const label = resolved.length ? `${kg} kg peak` : 'No bands'
  const kgClass = cn('num font-semibold text-ink', s.kg)
  return (
    <span className={cn('inline-flex items-center gap-2', className)} role="img" aria-label={label}>
      <span className={cn('inline-flex items-center bg-black/40 ring-1 ring-line', s.gap, s.tray)}>
        {slotsFor(resolved).map((slot, i) => (
          <Capsule key={i} slot={slot} className={s.capsule} />
        ))}
      </span>
      {showKg && (
        <span className="inline-flex items-baseline gap-0.5">
          {animateKg ? <PeakKg kg={kg} className={kgClass} /> : <span className={kgClass}>{kg}</span>}
          <span className={cn('font-medium text-faint', s.unit)}>kg</span>
        </span>
      )}
    </span>
  )
}

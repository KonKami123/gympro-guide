import { Dumbbell, Grab, Hand, Weight, type LucideIcon } from 'lucide-react'
import type { Equipment } from '../../data/exercises'
import { cn } from '../../lib/cn'

export const EQUIPMENT_ICON: Record<Equipment, LucideIcon> = {
  bar: Dumbbell,
  handles: Grab,
  weights: Weight,
  bodyweight: Hand,
}
export const EQUIPMENT_LABEL: Record<Equipment, string> = {
  bar: 'Bar',
  handles: 'Handles',
  weights: 'Weights',
  bodyweight: 'Bodyweight',
}

export default function EquipmentBadge({ equipment, withLabel, className }: { equipment: Equipment; withLabel?: boolean; className?: string }) {
  const Icon = EQUIPMENT_ICON[equipment]
  return (
    <span
      title={EQUIPMENT_LABEL[equipment]}
      className={cn(
        'chamfer inline-flex shrink-0 items-center justify-center gap-1.5 bg-gradient-to-b from-[#222832] to-[#151a21] text-muted',
        withLabel ? 'h-7 px-2.5 text-xs font-medium' : 'size-10',
        className,
      )}
    >
      <Icon className={withLabel ? 'size-3.5' : 'size-[1.125rem]'} strokeWidth={1.75} />
      {withLabel && EQUIPMENT_LABEL[equipment]}
    </span>
  )
}

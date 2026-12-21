import { BAND_LOADS, type BandColor } from '../data/bands'
import BandStack from './BandStack'
import Sheet from './ui/Sheet'

function Row({ label, kg, colors }: { label: string; kg: number; colors: BandColor[] }) {
  return (
    <li className="flex min-h-14 items-center gap-3 py-2">
      <BandStack colors={colors} size="sm" showKg={false} />
      <span className="min-w-0 flex-1 truncate text-sm font-medium">{label}</span>
      <span className="num text-lg font-semibold">
        {kg}
        <span className="ml-0.5 text-xs font-medium text-muted">kg</span>
      </span>
    </li>
  )
}

export default function LoadReferenceSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Sheet open={open} onClose={onClose} title="Band Guide" subtitle="Gymproluxe band colours and peak tension">
      <ul className="divide-y divide-line">
        {BAND_LOADS.map((b) => (
          <Row key={b.id} label={b.label} kg={b.kg} colors={b.colors} />
        ))}
      </ul>
    </Sheet>
  )
}

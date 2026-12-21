import { Star } from 'lucide-react'
import { cn } from '../../lib/cn'

export default function StarButton({ starred, onToggle, className }: { starred: boolean; onToggle: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={starred}
      aria-label={starred ? 'Remove from favourites' : 'Add to favourites'}
      className={cn(
        'press flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-white/5',
        starred ? 'text-accent' : 'text-faint hover:text-muted',
        className,
      )}
    >
      <Star
        className={cn('size-5 transition-transform duration-200', starred && 'scale-110')}
        fill={starred ? 'currentColor' : 'none'}
        strokeWidth={1.75}
      />
    </button>
  )
}

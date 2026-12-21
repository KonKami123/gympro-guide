import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { AnimatePresence, motion, useDragControls, useIsPresent, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { cn } from '../../lib/cn'
import { useIsDesktop } from '../../lib/viewport'

interface Props {
  open: boolean
  onClose: () => void
  title: string
  subtitle?: string
  children: ReactNode
  wide?: boolean
}

// Bottom sheet on mobile, centred dialog on desktop.
export default function Sheet({ open, ...props }: Props) {
  return createPortal(
    <AnimatePresence>{open && <SheetDialog {...props} />}</AnimatePresence>,
    document.body,
  )
}

function SheetDialog({ onClose, title, subtitle, children, wide }: Omit<Props, 'open'>) {
  const desktop = useIsDesktop()
  const isPresent = useIsPresent()
  const reduced = useReducedMotion()
  const drag = useDragControls()
  const y = useMotionValue<number | string>(0)
  const dragDim = useTransform(y, (offset) => {
    const distance = typeof offset === 'number' ? offset : 0
    return desktop ? 1 : Math.max(0, 1 - Math.max(0, distance) / 300)
  })
  useEffect(() => {
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
    }
  }, [])
  useEffect(() => {
    if (!isPresent) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isPresent, onClose])

  return (
    <motion.div
      initial="closed"
      animate="open"
      exit="closed"
      className="fixed inset-0 z-50 flex items-end justify-center lg:items-center lg:p-6"
      role="presentation"
    >
      <motion.div
        aria-hidden
        onClick={isPresent ? onClose : undefined}
        className="absolute inset-0"
        variants={{ closed: { opacity: 0 }, open: { opacity: 1 } }}
        transition={{ duration: 0.12 }}
      >
        <motion.div style={{ opacity: dragDim }} className="absolute inset-0 bg-[#030508]/70" />
      </motion.div>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        data-sheet={isPresent ? '' : undefined}
        inert={!isPresent}
        style={{ y }}
        variants={{
          closed: reduced
            ? { y: 0, scale: 1, opacity: 0 }
            : desktop ? { y: 0, scale: 0.97, opacity: 0 } : { y: '100%', opacity: 1 },
          open: { y: 0, scale: 1, opacity: 1 },
        }}
        transition={{ duration: desktop ? 0.14 : 0.15, ease: [0.2, 0.8, 0.2, 1] }}
        drag={desktop ? false : 'y'}
        dragControls={drag}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0.04, bottom: 0.85 }}
        dragMomentum={false}
        dragTransition={{ bounceStiffness: 440, bounceDamping: 39 }}
        onDragEnd={(_, { offset, velocity }) => {
          if (offset.y >= 112 || (offset.y > 24 && velocity.y > 550)) onClose()
        }}
        className={cn(
          'system-window relative flex max-h-[88dvh] w-full flex-col',
          wide ? 'lg:max-w-3xl' : 'lg:max-w-lg',
        )}
      >
        <header
          className="relative flex shrink-0 touch-none select-none items-start gap-3 px-5 pb-3 pt-[1.625rem] lg:touch-auto lg:pt-5"
          onPointerDown={(event) => {
            if (!desktop && isPresent && !(event.target as Element).closest('button')) drag.start(event)
          }}
        >
          <div className="absolute left-1/2 top-2.5 h-0.5 w-10 -translate-x-1/2 bg-white/15 lg:hidden" />
          <span className="pointer-events-none absolute left-[22px] top-0 h-px w-14 bg-accent" aria-hidden />
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
            {subtitle && <p className="mt-0.5 text-sm text-muted">{subtitle}</p>}
          </div>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={onClose}
            aria-label="Close"
            className="-mr-2 -mt-1 flex size-11 shrink-0 items-center justify-center rounded-full text-muted hover:bg-white/5 hover:text-ink"
          >
            <X className="size-5" />
          </motion.button>
        </header>
        <div className="min-h-0 overflow-y-auto overscroll-contain px-5 pb-[calc(env(safe-area-inset-bottom)+1.25rem)]">
          {children}
        </div>
      </motion.div>
    </motion.div>
  )
}

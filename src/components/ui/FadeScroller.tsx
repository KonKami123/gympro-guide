import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

const FADE = '32px'

// Horizontal scroller whose edges fade only where more content is hidden.
export default function FadeScroller({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ left: false, right: false })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      const left = el.scrollLeft > 2
      const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 2
      setEdges((e) => (e.left === left && e.right === right ? e : { left, right }))
    }
    update()
    el.addEventListener('scroll', update, { passive: true })
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', update)
      ro.disconnect()
    }
  }, [])

  const style = { '--fade-l': edges.left ? FADE : '0px', '--fade-r': edges.right ? FADE : '0px' } as CSSProperties

  return (
    <div ref={ref} style={style} className={cn('fade-x no-scrollbar flex gap-2 overflow-x-auto scroll-smooth touch-pan-x', className)}>
      {children}
    </div>
  )
}

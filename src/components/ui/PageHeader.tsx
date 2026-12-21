import type { ReactNode } from 'react'

interface Props {
  eyebrow?: string
  title: string
  subtitle?: ReactNode
  actions?: ReactNode
}

export default function PageHeader({ eyebrow, title, subtitle, actions }: Props) {
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-3 lg:mb-5">
      <div className="min-w-0">
        {eyebrow && <p className="eyebrow mb-1.5 text-accent/80">{eyebrow}</p>}
        <h1 className="text-xl font-semibold leading-tight tracking-[-0.01em] lg:text-2xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  )
}

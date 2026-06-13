import type { ReactNode } from 'react'

interface PageHeaderProps {
  num: string
  sectionLabel: string
  title: ReactNode
  subtitle?: string
}

export default function PageHeader({ num, sectionLabel, title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative py-32 px-4 md:px-8 border-b-2 border-border overflow-hidden">
      <span
        aria-hidden="true"
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-[8rem] md:text-[14rem] font-bold text-muted leading-none select-none pointer-events-none"
      >
        {num}
      </span>
      <p className="text-muted-foreground uppercase tracking-widest text-sm mb-4">
        {sectionLabel}
      </p>
      <h1 className="text-[clamp(2.5rem,9vw,11rem)] font-bold uppercase leading-[0.85] tracking-tighter mb-6 max-w-[85vw]">
        {title}
      </h1>
      {subtitle && (
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-tight">
          {subtitle}
        </p>
      )}
    </section>
  )
}

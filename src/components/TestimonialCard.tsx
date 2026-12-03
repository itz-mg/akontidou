import type { TESTIMONIALS } from '../content'
import { cx } from '../lib/cx'
import { Pill } from './Pill'

const BG = { sprout: 'bg-sprout', lilac: 'bg-lilac', sky: 'bg-sky' } as const

export function TestimonialCard({ t, className }: { t: (typeof TESTIMONIALS)[number]; className?: string }) {
  return (
    <figure className={cx('flex h-full flex-col justify-between gap-6 rounded-[var(--radius-card)] border border-line bg-card p-6', className)}>
      <blockquote className="text-[17.5px] leading-[1.45] tracking-[-0.01em] text-ink">“{t.quote}”</blockquote>
      <figcaption className="flex flex-wrap items-center gap-2">
        <span className={cx('round flex size-10 items-center justify-center rounded-full text-[15px] font-bold text-ink', BG[t.tone])} aria-hidden>
          {t.name[0]}
        </span>
        <span className="flex flex-col">
          <span className="text-[15px] font-semibold text-ink">{t.name}</span>
          <span className="text-[13.5px] text-muted">{t.detail}</span>
        </span>
        <Pill tone={t.tone} size="sm" className="ml-auto">
          ★ 5.0
        </Pill>
      </figcaption>
    </figure>
  )
}

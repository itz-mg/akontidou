import type { ReactNode } from 'react'

import type { PillTone } from '../content'
import { cx } from '../lib/cx'
import { Pill } from './Pill'

export function SectionHeading({ eyebrow, title, body, tone = 'lilac', align = 'left', action, id, as: As = 'h2', className }: { eyebrow?: string; title: ReactNode; body?: string; tone?: PillTone; align?: 'left' | 'center'; action?: ReactNode; id?: string; as?: 'h1' | 'h2'; className?: string }) {
  return (
    <div className={cx('flex flex-col gap-6 md:flex-row md:items-end md:justify-between', align === 'center' && 'items-center text-center md:flex-col md:items-center', className)}>
      <div className={cx('flex max-w-[640px] flex-col gap-3', align === 'center' && 'items-center')}>
        {eyebrow && (
          <Pill tone={tone} size="sm" className="self-start [.items-center>&]:self-center">
            {eyebrow}
          </Pill>
        )}
        <As id={id} className="text-[clamp(28px,3.2vw,44px)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-ink">
          {title}
        </As>
        {body && <p className="max-w-[56ch] text-[16.5px] leading-relaxed text-pretty text-muted">{body}</p>}
      </div>
      {action}
    </div>
  )
}

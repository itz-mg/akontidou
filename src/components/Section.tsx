import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function Section({ children, className, id, label }: { children: ReactNode; className?: string; id?: string; label?: string }) {
  return (
    <section id={id} aria-labelledby={label} className={cx('px-5 py-16 sm:px-10 md:py-24', className)}>
      {children}
    </section>
  )
}

import { Link } from 'react-router'

import { SITE } from '../content'
import { cx } from '../lib/cx'

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cx('group inline-flex h-10 items-center gap-2 rounded-[10px] text-[15.5px] font-bold tracking-[-0.02em] text-ink', className)} aria-label={`${SITE.name} home`}>

      <img
        src="/images/akontidou-logo.png"
        alt={SITE.name}
        className="h-5 w-auto"
      />

      {SITE.name}
    </Link>
  )
}

import { Link } from 'react-router'

import { SITE } from '../content'
import { cx } from '../lib/cx'
import { Mark } from './Mark'

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cx('group inline-flex h-10 items-center gap-2 rounded-[10px] text-[15.5px] font-bold tracking-[-0.02em] text-ink', className)} aria-label={`${SITE.name} home`}>
      <Mark className="size-5.5 transition-transform duration-500 ease-out group-hover:rotate-60" shadow={false} />
      {SITE.name}
    </Link>
  )
}

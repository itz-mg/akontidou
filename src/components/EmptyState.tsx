import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function EmptyState({ icon, title, body, action, className }: { icon?: ReactNode; title: string; body?: string; action?: ReactNode; className?: string }) {
  return (
    <div className={cx('panel-dots flex flex-col items-center rounded-[var(--radius-panel)] border border-dashed border-line-strong px-6 py-10 text-center', className)}>
      {icon && <div className="round mb-4 flex size-12 items-center justify-center rounded-full bg-lilac text-ink">{icon}</div>}
      <p className="text-[17px] font-semibold text-ink">{title}</p>
      {body && <p className="mt-1 max-w-[40ch] text-[15px] text-muted">{body}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

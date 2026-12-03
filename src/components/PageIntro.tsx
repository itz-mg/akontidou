import type { ReactNode } from 'react'

/** The heading block at the top of an inner page, inside the card. */
export function PageIntro({ title, body, children }: { title: string; body?: string; children?: ReactNode }) {
  return (
    <div className="panel-dots mx-3 flex flex-col gap-4 rounded-[20px] px-5 py-10 sm:px-10 sm:py-14 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-[720px]">
        <h1 className="text-[clamp(32px,4vw,56px)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-ink">{title}</h1>
        {body && <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-pretty text-muted">{body}</p>}
      </div>
      {children}
    </div>
  )
}

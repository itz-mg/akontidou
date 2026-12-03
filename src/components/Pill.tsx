import type { ComponentProps, ReactNode } from 'react'

import type { PillTone } from '../content'
import { cx } from '../lib/cx'

export type Tone = PillTone | 'ink' | 'white' | 'outline'

export const TONES: Record<Tone, string> = {
  sprout: 'bg-sprout text-ink',
  lilac: 'bg-lilac text-ink',
  sky: 'bg-sky text-ink',
  ink: 'bg-ink text-white',
  white: 'bg-card text-ink shadow-[0_0_0_1px_var(--color-line)]',
  outline: 'bg-transparent text-ink shadow-[inset_0_0_0_1.5px_var(--color-line-strong)]',
}

const SIZES = {
  sm: 'h-7 px-2.5 text-[12.5px] gap-1',
  md: 'h-9 px-3.5 text-[14px] gap-1.5',
  lg: 'h-11 px-5 text-[17px] gap-2',
}

/** A rounded tag. The hero pile, course facts and testimonials all use it. */
export function Pill({ tone = 'sprout', size = 'md', icon, className, children, ...rest }: { tone?: Tone; size?: keyof typeof SIZES; icon?: ReactNode } & ComponentProps<'span'>) {
  return (
    <span {...rest} className={cx('round inline-flex items-center rounded-full font-medium whitespace-nowrap', TONES[tone], SIZES[size], className)}>
      {icon}
      {children}
    </span>
  )
}

/** A filter chip: a pill that toggles. */
export function Chip({ active, force, className, children, ...rest }: { active?: boolean; force?: 'hover' | 'focus' } & ComponentProps<'button'>) {
  return (
    <button
      type="button"
      aria-pressed={active}
      data-force={force}
      {...rest}
      className={cx(
        'round inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[14.5px] font-medium whitespace-nowrap transition-colors duration-150',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent data-[force=focus]:outline-2 data-[force=focus]:outline-offset-2 data-[force=focus]:outline-accent',
        'disabled:opacity-45 disabled:pointer-events-none',
        active
          ? 'bg-ink text-white'
          : 'bg-card text-ink shadow-[inset_0_0_0_1.5px_var(--color-line-strong)] hover:bg-lilac hover:shadow-[inset_0_0_0_1.5px_var(--color-lilac-deep)] data-[force=hover]:bg-lilac',
        className,
      )}
    >
      {children}
    </button>
  )
}

/** The little sparkle badge above a hero title. */
export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx('round inline-flex h-8 items-center gap-1.5 rounded-full bg-card px-3 text-[14.5px] text-ink-2 shadow-[0_0_0_1px_var(--color-line),0_1px_2px_rgb(20_21_43/0.06)]', className)}>
      <Sparkle className="size-4" />
      {children}
    </span>
  )
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 2c.6 4.6 2.4 7.4 8 8-5.6.6-7.4 3.4-8 8-.6-4.6-2.4-7.4-8-8 5.6-.6 7.4-3.4 8-8Z" fill="#f5c542" />
      <path d="M19.5 15c.25 1.9 1 3 3 3.3-2 .3-2.75 1.4-3 3.2-.25-1.8-1-2.9-3-3.2 2-.3 2.75-1.4 3-3.3Z" fill="#9b7be8" />
    </svg>
  )
}

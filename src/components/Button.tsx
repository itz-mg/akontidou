import { Loader2 } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router'

import { cx } from '../lib/cx'

export type ButtonVariant = 'primary' | 'dark' | 'secondary' | 'soft' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

/*
  hover, focus-visible and pressed each have a twin on data-force so the style
  guide can pin a state on the real component.
*/
const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_1px_2px_rgb(20_21_43/0.2)] hover:bg-accent-hover data-[force=hover]:bg-accent-hover active:bg-[#173c9c] data-[force=pressed]:bg-[#173c9c]',
  dark: 'bg-ink text-white hover:bg-ink-2 data-[force=hover]:bg-ink-2 active:bg-black data-[force=pressed]:bg-black',
  secondary:
    'border border-line-strong bg-card text-ink hover:border-ink/40 hover:bg-panel data-[force=hover]:border-ink/40 data-[force=hover]:bg-panel active:bg-panel-2 data-[force=pressed]:bg-panel-2',
  soft: 'bg-lilac text-ink hover:bg-lilac-deep data-[force=hover]:bg-lilac-deep active:bg-[#bf9cf3] data-[force=pressed]:bg-[#bf9cf3]',
  ghost: 'text-accent-ink hover:bg-accent-soft data-[force=hover]:bg-accent-soft active:bg-[#d4e0fb] data-[force=pressed]:bg-[#d4e0fb]',
  danger: 'bg-danger text-white hover:bg-[#a5232f] data-[force=hover]:bg-[#a5232f] active:bg-[#8c1c27] data-[force=pressed]:bg-[#8c1c27]',
}

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-10 md:h-9 gap-1.5 px-3.5 text-[13.5px] rounded-[10px]',
  md: 'h-11 gap-2 px-4.5 text-[15px] rounded-[var(--radius-control)]',
  lg: 'h-13 gap-2 px-6 text-[16.5px] rounded-[14px]',
}

export const buttonClass = (variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) =>
  cx(
    'relative inline-flex shrink-0 select-none items-center justify-center font-semibold whitespace-nowrap transition-[background-color,border-color,color,transform,box-shadow] duration-150 ease-out',
    'active:translate-y-px data-[force=pressed]:translate-y-px',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent data-[force=focus]:outline-2 data-[force=focus]:outline-offset-2 data-[force=focus]:outline-accent',
    'disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45',
    VARIANTS[variant],
    SIZES[size],
    className,
  )

type Common = { variant?: ButtonVariant; size?: ButtonSize; loading?: boolean; icon?: ReactNode; iconRight?: ReactNode; force?: 'hover' | 'focus' | 'pressed' }

type AsButton = Common & ComponentProps<'button'> & { to?: undefined; href?: undefined }
type AsLink = Common & Omit<ComponentProps<typeof Link>, 'to'> & { to: string }
type AsAnchor = Common & ComponentProps<'a'> & { href: string; to?: undefined }

export function Button(props: AsButton | AsLink | AsAnchor) {
  const { variant, size, loading, icon, iconRight, force, className, children, ...rest } = props
  const cls = buttonClass(variant, size, className)
  const inner = (
    <>
      {loading ? <Loader2 className="size-[1.1em] animate-spin" aria-hidden /> : icon}
      <span>{children}</span>
      {!loading && iconRight}
    </>
  )
  if ('to' in rest && rest.to !== undefined) {
    return (
      <Link {...(rest as AsLink)} data-force={force} className={cls}>
        {inner}
      </Link>
    )
  }
  if ('href' in rest && rest.href !== undefined) {
    return (
      <a {...(rest as AsAnchor)} data-force={force} className={cls}>
        {inner}
      </a>
    )
  }
  const b = rest as ComponentProps<'button'>
  return (
    <button type="button" {...b} data-force={force} disabled={b.disabled || loading} aria-busy={loading || undefined} className={cls}>
      {inner}
    </button>
  )
}

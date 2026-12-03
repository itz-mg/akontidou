import { AlertCircle, Check, ChevronDown } from 'lucide-react'
import { useId, type ComponentProps, type ReactNode } from 'react'

import { cx } from '../lib/cx'

const control = (invalid?: boolean, force?: string) =>
  cx(
    'w-full rounded-[var(--radius-control)] border bg-card px-3.5 text-[15.5px] text-ink placeholder:text-faint transition-[border-color,box-shadow] duration-150',
    'hover:border-ink/35 focus:outline-none focus-visible:border-accent focus-visible:shadow-[0_0_0_3px_rgb(37_87_214/0.18)]',
    force === 'hover' && 'border-ink/35',
    force === 'focus' && 'border-accent shadow-[0_0_0_3px_rgb(37_87_214/0.18)]',
    'disabled:cursor-not-allowed disabled:bg-panel disabled:text-faint',
    invalid ? 'border-danger hover:border-danger focus-visible:border-danger focus-visible:shadow-[0_0_0_3px_rgb(194_47_60/0.15)]' : 'border-line-strong',
  )

type FieldProps = { label: string; hint?: string; error?: string; optional?: boolean; force?: 'hover' | 'focus'; className?: string }

function Frame({ id, label, hint, error, optional, className, children }: FieldProps & { id: string; children: ReactNode }) {
  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-[14px] font-medium text-ink">
        {label}
        {optional && <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-msg`} className="flex items-center gap-1.5 text-[13.5px] text-danger">
          <AlertCircle className="size-3.5 shrink-0" aria-hidden />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-msg`} className="text-[13.5px] text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export function Input({ label, hint, error, optional, force, className, ...rest }: FieldProps & ComponentProps<'input'>) {
  const id = useId()
  return (
    <Frame id={id} label={label} hint={hint} error={error} optional={optional} className={className}>
      <input id={id} aria-invalid={!!error || undefined} aria-describedby={error || hint ? `${id}-msg` : undefined} {...rest} className={cx(control(!!error, force), 'h-12')} />
    </Frame>
  )
}

export function Textarea({ label, hint, error, optional, force, className, ...rest }: FieldProps & ComponentProps<'textarea'>) {
  const id = useId()
  return (
    <Frame id={id} label={label} hint={hint} error={error} optional={optional} className={className}>
      <textarea id={id} aria-invalid={!!error || undefined} aria-describedby={error || hint ? `${id}-msg` : undefined} rows={5} {...rest} className={cx(control(!!error, force), 'min-h-32 resize-y py-3')} />
    </Frame>
  )
}

export function Select({ label, hint, error, optional, force, className, children, ...rest }: FieldProps & ComponentProps<'select'>) {
  const id = useId()
  return (
    <Frame id={id} label={label} hint={hint} error={error} optional={optional} className={className}>
      <div className="relative">
        <select id={id} aria-invalid={!!error || undefined} aria-describedby={error || hint ? `${id}-msg` : undefined} {...rest} className={cx(control(!!error, force), 'h-12 appearance-none pr-10')}>
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden />
      </div>
    </Frame>
  )
}

export function Checkbox({ label, className, ...rest }: { label: ReactNode } & Omit<ComponentProps<'input'>, 'type'>) {
  const id = useId()
  return (
    <label htmlFor={id} className={cx('group inline-flex min-h-10 cursor-pointer items-center gap-3 text-[15px] text-ink', rest.disabled && 'cursor-not-allowed opacity-50', className)}>
      <span className="relative inline-flex size-5.5 shrink-0">
        <input id={id} type="checkbox" {...rest} className="peer absolute inset-0 appearance-none rounded-[7px] border-[1.5px] border-line-strong bg-card transition-colors checked:border-accent checked:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" />
        <Check className="pointer-events-none relative m-auto size-3.5 text-white opacity-0 peer-checked:opacity-100" strokeWidth={3} aria-hidden />
      </span>
      {label}
    </label>
  )
}

/** A big selectable card, used for radio groups in the trial flow. */
export function ChoiceCard({ checked, title, body, aside, className, ...rest }: { checked: boolean; title: ReactNode; body?: ReactNode; aside?: ReactNode } & Omit<ComponentProps<'input'>, 'type' | 'title'>) {
  return (
    <label
      className={cx(
        'relative flex min-h-14 cursor-pointer items-center gap-3 rounded-[16px] border-[1.5px] bg-card px-4 py-3 transition-[border-color,background-color] duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
        checked ? 'border-ink bg-lilac/40' : 'border-line-strong hover:border-ink/40',
        rest.disabled && 'cursor-not-allowed opacity-45',
        className,
      )}
    >
      <input type="radio" checked={checked} {...rest} className="sr-only" />
      <span className={cx('round flex size-5 shrink-0 items-center justify-center rounded-full border-[1.5px]', checked ? 'border-ink bg-ink' : 'border-line-strong')} aria-hidden>
        {checked && <span className="round size-2 rounded-full bg-white" />}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-[15.5px] font-semibold text-ink">{title}</span>
        {body && <span className="text-[13.5px] text-muted">{body}</span>}
      </span>
      {aside}
    </label>
  )
}

/** Form-level error banner. */
export function FormError({ children }: { children: ReactNode }) {
  return (
    <div role="alert" className="flex items-start gap-2.5 rounded-[14px] bg-danger-soft px-4 py-3 text-[14.5px] text-danger">
      <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
      <span>{children}</span>
    </div>
  )
}

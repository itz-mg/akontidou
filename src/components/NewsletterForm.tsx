import { ArrowRight, Check } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'

import { FOOTER } from '../content'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { isEmail } from '../shared/validation'

export function NewsletterForm({ className }: { className?: string }) {
  const id = useId()
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle')
  const [error, setError] = useState('')

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!isEmail(email)) return setError('Enter a valid email address.')
    setError('')
    setState('loading')
    const res = await postJson('/api/subscribe', { email })
    if (!res.ok) {
      setState('idle')
      setError(res.fieldErrors?.email ?? res.error)
      return
    }
    setState('done')
  }

  if (state === 'done') {
    return (
      <p role="status" className={cx('round inline-flex h-13 items-center gap-2 rounded-full bg-sprout px-5 text-[15px] font-medium text-ink', className)}>
        <Check className="size-4" aria-hidden /> {FOOTER.newsletterDone}
      </p>
    )
  }

  return (
    <form onSubmit={submit} noValidate className={cx('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="sr-only">
        {FOOTER.newsletterLabel}
      </label>
      <div className={cx('round flex h-13 items-center rounded-full bg-card p-1 pl-5 shadow-hard-sm ring-[1.5px] ring-ink focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent', error && 'ring-danger')}>
        <input
          id={id}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={!!error || undefined}
          aria-describedby={error ? `${id}-err` : undefined}
          className="h-11 min-w-0 flex-1 bg-transparent text-[15.5px] text-ink placeholder:text-faint focus:outline-none"
        />
        <button
          type="submit"
          disabled={state === 'loading'}
          className="round inline-flex h-11 items-center gap-1.5 rounded-full bg-ink px-4.5 text-[14.5px] font-semibold text-white hover:bg-ink-2 disabled:opacity-60"
        >
          {state === 'loading' ? 'Subscribing' : FOOTER.newsletterCta}
          <ArrowRight className="size-4" aria-hidden />
        </button>
      </div>
      {error && (
        <p id={`${id}-err`} className="round self-start rounded-full bg-card px-3 py-1 text-[13.5px] font-medium text-danger">
          {error}
        </p>
      )}
    </form>
  )
}

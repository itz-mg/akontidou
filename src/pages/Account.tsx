import { BookOpen, CalendarDays, Heart, LogOut, MapPin, Mic, Target } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Button } from '../components/Button'
import { CourseCard } from '../components/CourseCard'
import { EmptyState } from '../components/EmptyState'
import { Checkbox, FormError, Input } from '../components/Field'
import { Modal } from '../components/Modal'
import { PageShell } from '../components/PageShell'
import { Pill } from '../components/Pill'
import { useToast } from '../components/Toast'
import { ACCOUNT_PAGE, COURSES, LANGUAGES, LEVELS } from '../content'
import { postJson } from '../lib/api'
import { useStore, type Booking } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateSignIn, type FieldErrors } from '../shared/validation'

export function Account() {
  useDocumentTitle(ACCOUNT_PAGE.word)
  const { student } = useStore()
  return <PageShell word={ACCOUNT_PAGE.word} wordMax={200}>{student ? <Dashboard /> : <SignIn />}</PageShell>
}

function SignIn() {
  const { signIn } = useStore()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e: FormEvent) {
    e.preventDefault()
    const local = validateSignIn({ name, email })
    setErrors(local)
    setFormError('')
    if (Object.keys(local).length) return
    setLoading(true)
    const res = await postJson<{ name: string; email: string }>('/api/signin', { name, email })
    setLoading(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      setFormError(res.error)
      return
    }
    signIn({ name: res.data.name, email: res.data.email })
  }

  return (
    <div className="panel-dots mx-3 mb-3 flex justify-center rounded-[20px] px-5 py-14 md:py-20">
      <div className="w-full max-w-[440px] rounded-[var(--radius-card)] bg-card p-6 shadow-lift sm:p-8">
        <h1 className="text-[28px] leading-tight font-semibold tracking-[-0.03em] text-ink">{ACCOUNT_PAGE.signInTitle}</h1>
        <p className="mt-2 text-[15.5px] text-muted">{ACCOUNT_PAGE.signInBody}</p>
        <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-4">
          {formError && <FormError>{formError}</FormError>}
          <Input label={ACCOUNT_PAGE.name} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
          <Input label={ACCOUNT_PAGE.email} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
          <Button type="submit" size="lg" loading={loading}>
            {loading ? ACCOUNT_PAGE.signingIn : ACCOUNT_PAGE.signIn}
          </Button>
        </form>
        <p className="mt-5 text-[13.5px] text-muted">Demo sign-in: your details stay in this browser.</p>
      </div>
    </div>
  )
}

function Dashboard() {
  const { student, bookings, placement, saved, plan, togglePlan, cancelBooking, signOut } = useStore()
  const toast = useToast()
  const [confirm, setConfirm] = useState<Booking | null>(null)
  const savedCourses = COURSES.filter((c) => saved.includes(c.slug))
  const level = placement ? LEVELS.find((l) => l.id === placement.level) : null
  const lang = placement ? LANGUAGES.find((l) => l.id === placement.language) : null
  const ticks = plan.filter(Boolean).length

  return (
    <div className="px-3 pb-3">
      <div className="panel-dots flex flex-col gap-4 rounded-[20px] px-5 py-8 sm:flex-row sm:items-end sm:justify-between sm:px-10 sm:py-10">
        <div>
          <h1 className="text-[clamp(30px,3.6vw,48px)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink">{ACCOUNT_PAGE.hello(student!.name)}</h1>
          <p className="mt-2 text-[16px] text-muted">{ACCOUNT_PAGE.summary}</p>
        </div>
        <Button variant="secondary" onClick={signOut} icon={<LogOut className="size-4" aria-hidden />}>
          {ACCOUNT_PAGE.signOut}
        </Button>
      </div>

      <div className="grid gap-3 py-3 lg:grid-cols-[1.4fr_1fr]">
        <section aria-labelledby="upcoming-title" className="rounded-[20px] border border-line p-5 sm:p-6">
          <h2 id="upcoming-title" className="flex items-center gap-2 text-[19px] font-semibold text-ink">
            <CalendarDays className="size-5" aria-hidden /> {ACCOUNT_PAGE.upcoming}
            {bookings.length > 0 && (
              <Pill tone="lilac" size="sm">
                {bookings.length}
              </Pill>
            )}
          </h2>
          {bookings.length ? (
            <ul className="mt-4 flex flex-col gap-2">
              {bookings.map((b) => {
                const l = LANGUAGES.find((x) => x.id === b.language)!
                return (
                  <li key={b.ref} className="flex flex-col gap-3 rounded-[16px] bg-panel p-4 sm:flex-row sm:items-center">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Pill tone={l.tone} size="sm">
                          {b.kind === 'trial' ? 'Trial' : 'Course'}
                        </Pill>
                        <Pill tone="white" size="sm">
                          {b.level}
                        </Pill>
                        <span className="text-[13px] text-muted">{b.ref}</span>
                      </div>
                      <p className="mt-2 text-[16px] font-semibold text-ink">{b.title}</p>
                      <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-[14px] text-ink-2">
                        <span>{b.when}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3.5" aria-hidden /> {b.where}
                        </span>
                      </p>
                    </div>
                    <Button variant="secondary" size="sm" onClick={() => setConfirm(b)} aria-label={`${ACCOUNT_PAGE.cancel} ${b.title}`}>
                      {ACCOUNT_PAGE.cancel}
                    </Button>
                  </li>
                )
              })}
            </ul>
          ) : (
            <EmptyState className="mt-4" icon={<CalendarDays className="size-5" aria-hidden />} title={ACCOUNT_PAGE.emptyUpcoming.title} body={ACCOUNT_PAGE.emptyUpcoming.body} action={<Button to="/trial">{ACCOUNT_PAGE.emptyUpcoming.cta}</Button>} />
          )}
        </section>

        <div className="flex flex-col gap-3">
          <section aria-labelledby="level-title" className="rounded-[20px] border border-line p-5 sm:p-6">
            <h2 id="level-title" className="flex items-center gap-2 text-[19px] font-semibold text-ink">
              <Target className="size-5" aria-hidden /> {ACCOUNT_PAGE.level}
            </h2>
            {placement && level && lang ? (
              <div className="stage-dots mt-4 flex items-center gap-5 rounded-[16px] p-5">
                <span className="wordmark text-[72px]" aria-hidden>
                  {level.id}
                </span>
                <div>
                  <p className="text-[17px] font-semibold text-ink">
                    {level.name} in {lang.name}
                  </p>
                  <p className="text-[14px] text-ink">
                    Score {placement.score} of {placement.max}
                  </p>
                  <Button to="/placement" variant="secondary" size="sm" className="mt-2 border-ink">
                    Retake
                  </Button>
                </div>
              </div>
            ) : (
              <EmptyState className="mt-4" icon={<BookOpen className="size-5" aria-hidden />} title={ACCOUNT_PAGE.emptyLevel.title} body={ACCOUNT_PAGE.emptyLevel.body} action={<Button to="/placement" variant="soft" size="sm">{ACCOUNT_PAGE.emptyLevel.cta}</Button>} />
            )}
          </section>

          <section aria-labelledby="plan-title" className="rounded-[20px] bg-sprout p-5 sm:p-6">
            <h2 id="plan-title" className="flex items-center gap-2 text-[19px] font-semibold text-ink">
              <Mic className="size-5" aria-hidden /> {ACCOUNT_PAGE.streak}
              <span className="ml-auto text-[14px] font-medium">{ticks} of 5</span>
            </h2>
            <p className="mt-1 text-[14.5px] text-ink-2">{ACCOUNT_PAGE.streakBody}</p>
            <div className="mt-3 flex flex-col">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((d, i) => (
                <Checkbox key={d} label={`${d} voice note`} checked={plan[i]} onChange={() => togglePlan(i)} />
              ))}
            </div>
          </section>
        </div>
      </div>

      <section aria-labelledby="saved-title" className="rounded-[20px] border border-line p-5 sm:p-6">
        <h2 id="saved-title" className="flex items-center gap-2 text-[19px] font-semibold text-ink">
          <Heart className="size-5" aria-hidden /> {ACCOUNT_PAGE.saved}
        </h2>
        {savedCourses.length ? (
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {savedCourses.map((c) => (
              <li key={c.slug}>
                <CourseCard course={c} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState className="mt-4" icon={<Heart className="size-5" aria-hidden />} title={ACCOUNT_PAGE.emptySaved.title} body={ACCOUNT_PAGE.emptySaved.body} action={<Button to="/courses" variant="secondary" size="sm">{ACCOUNT_PAGE.emptySaved.cta}</Button>} />
        )}
      </section>

      <Modal
        open={!!confirm}
        onClose={() => setConfirm(null)}
        title={ACCOUNT_PAGE.cancelTitle}
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirm(null)}>
              {ACCOUNT_PAGE.keep}
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (confirm) {
                  cancelBooking(confirm.ref)
                  toast('Booking cancelled')
                }
                setConfirm(null)
              }}
            >
              {ACCOUNT_PAGE.confirmCancel}
            </Button>
          </>
        }
      >
        <p className="text-[15.5px] text-muted">
          {confirm?.title}, {confirm?.when}. {ACCOUNT_PAGE.cancelBody}
        </p>
      </Modal>
    </div>
  )
}

import { ArrowLeft, ArrowRight, Check, MapPin, Monitor } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { Checkbox, ChoiceCard, FormError, Input, Select } from '../components/Field'
import { PageShell } from '../components/PageShell'
import { Chip, Pill } from '../components/Pill'
import { useToast } from '../components/Toast'
import { LANGUAGES, LEVELS, SITE, TRIAL_PAGE, type LanguageId, type LevelId } from '../content'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { formatSlot, isTaken, timesFor, upcomingDays } from '../shared/slots'
import { validateTrial, type FieldErrors } from '../shared/validation'

type Format = 'group' | 'online'

export function Trial() {
  useDocumentTitle('Book a free trial')
  const [params] = useSearchParams()
  const { placement, student, addBooking } = useStore()
  const toast = useToast()
  const days = useMemo(() => upcomingDays(new Date()), [])

  const qLang = params.get('language') as LanguageId | null
  const qLevel = params.get('level') as LevelId | null
  const [step, setStep] = useState(0)
  const [language, setLanguage] = useState<LanguageId | ''>(LANGUAGES.some((l) => l.id === qLang) ? qLang! : (placement?.language ?? ''))
  const [level, setLevel] = useState<LevelId | ''>(LEVELS.some((l) => l.id === qLevel) ? qLevel! : (placement?.level ?? ''))
  const [format, setFormat] = useState<Format>(params.get('plan') === 'online' ? 'online' : 'group')
  const [date, setDate] = useState(days[0].iso)
  const [time, setTime] = useState('')
  const [name, setName] = useState(student?.name ?? '')
  const [email, setEmail] = useState(student?.email ?? '')
  const [phone, setPhone] = useState('')
  const [goal, setGoal] = useState('')
  const [reminder, setReminder] = useState(true)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState<{ ref: string } | null>(null)
  const top = useRef<HTMLDivElement>(null)

  const go = (n: number) => {
    setStep(n)
    setErrors({})
    setFormError('')
    requestAnimationFrame(() => top.current?.querySelector<HTMLElement>('h2')?.focus())
  }

  const next = () => {
    const e: FieldErrors = {}
    if (step === 0) {
      if (!language) e.language = 'Choose a language.'
      if (!level) e.level = 'Choose a level.'
    }
    if (step === 1 && !time) e.slot = 'Pick a time.'
    setErrors(e)
    if (!Object.keys(e).length) go(step + 1)
  }

  async function submit(ev: FormEvent) {
    ev.preventDefault()
    const body = { language, level, format, date, time, name, email, phone, goal, reminder }
    const local = validateTrial(body)
    setErrors(local)
    setFormError('')
    if (local.slot) return go(1)
    if (Object.keys(local).length) return
    setLoading(true)
    const res = await postJson<{ ref: string }>('/api/trial', body)
    setLoading(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      setFormError(res.error)
      if (res.fieldErrors?.slot) setStep(1)
      return
    }
    const lang = LANGUAGES.find((l) => l.id === language)!
    addBooking({
      ref: res.data.ref,
      kind: 'trial',
      title: `Free ${lang.name} trial`,
      language: language as LanguageId,
      level: level as LevelId,
      where: format === 'group' ? 'Lisbon school' : 'Live online',
      when: formatSlot(date, time),
      createdAt: Date.now(),
    })
    toast('Trial lesson booked')
    setDone({ ref: res.data.ref })
    requestAnimationFrame(() => top.current?.querySelector<HTMLElement>('h2')?.focus())
  }

  const reset = () => {
    setDone(null)
    setTime('')
    go(0)
  }

  const lang = LANGUAGES.find((l) => l.id === language)

  return (
    <PageShell word={TRIAL_PAGE.word} wordMax={200}>
      <div className="grid gap-3 px-3 pb-3 lg:grid-cols-[1fr_360px]">
        <div ref={top} className="panel-dots rounded-[20px] px-5 py-8 sm:px-10 sm:py-12">
          <h1 className="text-[clamp(30px,3.6vw,48px)] leading-[1.05] font-semibold tracking-[-0.035em] text-ink">{TRIAL_PAGE.title}</h1>
          <p className="mt-3 text-[17px] text-muted">{TRIAL_PAGE.body}</p>

          {!done && (
            <ol className="mt-8 flex flex-wrap gap-2" aria-label="Progress">
              {TRIAL_PAGE.steps.map((s, i) => (
                <li key={s} aria-current={i === step ? 'step' : undefined}>
                  <span className={cx('round inline-flex h-9 items-center gap-2 rounded-full pr-4 pl-1.5 text-[14px] font-medium', i === step ? 'bg-ink text-white' : i < step ? 'bg-sprout text-ink' : 'bg-card text-muted shadow-[inset_0_0_0_1px_var(--color-line-strong)]')}>
                    <span className={cx('round flex size-6 items-center justify-center rounded-full text-[12.5px] font-bold', i === step ? 'bg-white text-ink' : i < step ? 'bg-ink text-white' : 'bg-panel-2 text-ink')}>
                      {i < step ? <Check className="size-3.5" strokeWidth={3} aria-hidden /> : i + 1}
                    </span>
                    {s}
                  </span>
                </li>
              ))}
            </ol>
          )}

          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={done ? 'done' : step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22 }} className="mt-8">
              {done ? (
                <div className="flex flex-col gap-6">
                  <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-card p-6 shadow-card">
                    <div className="absolute top-0 right-0 h-full w-3 bg-[repeating-linear-gradient(to_bottom,var(--color-sprout-deep)_0_10px,transparent_10px_18px)]" aria-hidden />
                    <h2 tabIndex={-1} className="text-[28px] font-semibold tracking-[-0.03em] text-ink focus:outline-none">
                      {TRIAL_PAGE.successTitle}
                    </h2>
                    <p className="mt-1 text-[15.5px] text-muted">{TRIAL_PAGE.successBody}</p>
                    <dl className="mt-6 grid gap-4 sm:grid-cols-3">
                      <div>
                        <dt className="text-[13.5px] text-muted">When</dt>
                        <dd className="text-[15.5px] font-semibold text-ink">{formatSlot(date, time)}</dd>
                      </div>
                      <div>
                        <dt className="text-[13.5px] text-muted">Where</dt>
                        <dd className="text-[15.5px] font-semibold text-ink">{format === 'group' ? SITE.address : 'Live online, link by email'}</dd>
                      </div>
                      <div>
                        <dt className="text-[13.5px] text-muted">{TRIAL_PAGE.reference}</dt>
                        <dd className="text-[15.5px] font-semibold text-ink">{done.ref}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button to="/account" variant="dark">
                      {TRIAL_PAGE.addToLessons}
                    </Button>
                    <Button variant="secondary" onClick={reset}>
                      {TRIAL_PAGE.another}
                    </Button>
                  </div>
                </div>
              ) : step === 0 ? (
                <div className="flex flex-col gap-8">
                  <fieldset>
                    <legend>
                      <h2 tabIndex={-1} className="text-[18px] font-semibold text-ink focus:outline-none">
                        {TRIAL_PAGE.chooseLanguage}
                      </h2>
                    </legend>
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {LANGUAGES.map((l) => (
                        <ChoiceCard key={l.id} name="language" value={l.id} checked={language === l.id} onChange={() => setLanguage(l.id)} title={l.name} body={l.hello} />
                      ))}
                    </div>
                    {errors.language && <p className="mt-2 text-[13.5px] text-danger">{errors.language}</p>}
                  </fieldset>
                  <fieldset>
                    <legend className="text-[18px] font-semibold text-ink">{TRIAL_PAGE.chooseLevel}</legend>
                    <p className="mt-1 text-[14px] text-muted">
                      {TRIAL_PAGE.levelHint}{' '}
                      <Link to="/placement" className="inline-flex min-h-10 items-center font-semibold text-accent-ink underline-offset-2 hover:underline">
                        Placement test
                      </Link>
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {LEVELS.map((l) => (
                        <Chip key={l.id} active={level === l.id} onClick={() => setLevel(l.id)}>
                          {l.id} {l.name}
                        </Chip>
                      ))}
                    </div>
                    {errors.level && <p className="mt-2 text-[13.5px] text-danger">{errors.level}</p>}
                  </fieldset>
                  <div>
                    <Button variant="dark" size="lg" onClick={next} iconRight={<ArrowRight className="size-4" aria-hidden />}>
                      {TRIAL_PAGE.next}
                    </Button>
                  </div>
                </div>
              ) : step === 1 ? (
                <div className="flex flex-col gap-8">
                  <fieldset>
                    <legend>
                      <h2 tabIndex={-1} className="text-[18px] font-semibold text-ink focus:outline-none">
                        {TRIAL_PAGE.chooseFormat}
                      </h2>
                    </legend>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      <ChoiceCard name="format" value="group" checked={format === 'group'} onChange={() => setFormat('group')} title="At our Lisbon school" body="Rua das Flores, Chiado" aside={<MapPin className="size-5 text-muted" aria-hidden />} />
                      <ChoiceCard name="format" value="online" checked={format === 'online'} onChange={() => setFormat('online')} title="Live online" body="We send a link the day before" aside={<Monitor className="size-5 text-muted" aria-hidden />} />
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend className="text-[18px] font-semibold text-ink">{TRIAL_PAGE.chooseSlot}</legend>
                    <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0" role="group" aria-label="Day">
                      {days.map((d) => (
                        <button
                          key={d.iso}
                          type="button"
                          aria-pressed={date === d.iso}
                          onClick={() => {
                            setDate(d.iso)
                            setTime('')
                          }}
                          className={cx('flex w-16 shrink-0 flex-col items-center gap-0.5 rounded-[16px] py-2.5 transition-colors', date === d.iso ? 'bg-ink text-white' : 'bg-card text-ink shadow-[inset_0_0_0_1.5px_var(--color-line-strong)] hover:bg-lilac')}
                        >
                          <span className="text-[12.5px]">{d.weekday}</span>
                          <span className="text-[20px] leading-none font-semibold">{d.day}</span>
                          <span className="text-[12.5px]">{d.month}</span>
                        </button>
                      ))}
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Time">
                      {timesFor(date).map((t) => {
                        const taken = isTaken(date, t)
                        return (
                          <button
                            key={t}
                            type="button"
                            disabled={taken}
                            aria-pressed={time === t}
                            onClick={() => setTime(t)}
                            className={cx(
                              'flex h-13 flex-col items-center justify-center rounded-[14px] text-[15.5px] font-semibold transition-colors disabled:cursor-not-allowed',
                              time === t ? 'bg-accent text-white' : taken ? 'bg-panel-2 text-faint line-through' : 'bg-card text-ink shadow-[inset_0_0_0_1.5px_var(--color-line-strong)] hover:bg-sky',
                            )}
                          >
                            {t}
                            {taken && <span className="sr-only"> (taken)</span>}
                          </button>
                        )
                      })}
                    </div>
                    {timesFor(date).every((t) => isTaken(date, t)) && <p className="mt-3 text-[14px] text-muted">{TRIAL_PAGE.noSlots}</p>}
                    {errors.slot && <p className="mt-3 text-[13.5px] text-danger" role="alert">{errors.slot}</p>}
                  </fieldset>
                  <div className="flex justify-between gap-2">
                    <Button variant="ghost" onClick={() => go(0)} icon={<ArrowLeft className="size-4" aria-hidden />}>
                      {TRIAL_PAGE.back}
                    </Button>
                    <Button variant="dark" size="lg" onClick={next} iconRight={<ArrowRight className="size-4" aria-hidden />}>
                      {TRIAL_PAGE.next}
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="flex flex-col gap-5">
                  <h2 tabIndex={-1} className="text-[18px] font-semibold text-ink focus:outline-none">
                    {TRIAL_PAGE.steps[2]}
                  </h2>
                  {formError && <FormError>{formError}</FormError>}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input label={TRIAL_PAGE.name} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
                    <Input label={TRIAL_PAGE.email} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
                    <Input label="Phone" optional type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} error={errors.phone} />
                    <Select label={TRIAL_PAGE.goal} optional value={goal} onChange={(e) => setGoal(e.target.value)} error={errors.goal}>
                      <option value="">Choose one</option>
                      {TRIAL_PAGE.goals.map((g) => (
                        <option key={g}>{g}</option>
                      ))}
                    </Select>
                  </div>
                  <Checkbox label={TRIAL_PAGE.consent} checked={reminder} onChange={(e) => setReminder(e.target.checked)} />
                  <div className="flex justify-between gap-2">
                    <Button variant="ghost" onClick={() => go(1)} icon={<ArrowLeft className="size-4" aria-hidden />}>
                      {TRIAL_PAGE.back}
                    </Button>
                    <Button type="submit" size="lg" loading={loading}>
                      {loading ? TRIAL_PAGE.submitting : TRIAL_PAGE.submit}
                    </Button>
                  </div>
                </form>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <aside aria-label="Your trial" className="flex flex-col gap-3">
          <div className="rounded-[20px] border border-line p-5">
            <h2 className="text-[15px] font-semibold text-ink">Your trial</h2>
            <dl className="mt-4 flex flex-col gap-3 text-[15px]">
              <Row label="Language" value={lang?.name} />
              <Row label="Level" value={level ? `${level} ${LEVELS.find((l) => l.id === level)!.name}` : undefined} />
              <Row label="Where" value={format === 'group' ? 'Lisbon school' : 'Live online'} />
              <Row label="When" value={time ? formatSlot(date, time) : undefined} />
            </dl>
          </div>
          <div className="stage-dots rounded-[20px] p-5">
            <Pill tone="white" size="sm">
              What happens
            </Pill>
            <ul className="mt-4 flex flex-col gap-3 text-[15px] text-ink">
              <li>45 minutes in a real class at your level.</li>
              <li>A quick chat with the teacher afterwards.</li>
              <li>A written level check by email the next day.</li>
            </ul>
          </div>
        </aside>
      </div>
    </PageShell>
  )
}

function Row({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0">
      <dt className="text-muted">{label}</dt>
      <dd className={cx('text-right font-medium', value ? 'text-ink' : 'text-muted')}>{value ?? 'Not chosen'}</dd>
    </div>
  )
}

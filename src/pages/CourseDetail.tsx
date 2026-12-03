import { ArrowLeft, CalendarDays, Check, Clock, Heart, Users } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router'

import { Button } from '../components/Button'
import { CourseCard, formatPrice } from '../components/CourseCard'
import { ChoiceCard, FormError, Input } from '../components/Field'
import { Modal } from '../components/Modal'
import { PageShell } from '../components/PageShell'
import { Photo } from '../components/Photo'
import { Pill } from '../components/Pill'
import { useToast } from '../components/Toast'
import { COURSE_DETAIL, COURSES, FORMATS, LANGUAGES, LEVELS, TEACHERS, type Course } from '../content'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateEnrol, type FieldErrors } from '../shared/validation'
import { NotFound } from './NotFound'

export function CourseDetail() {
  const { slug } = useParams()
  const course = COURSES.find((c) => c.slug === slug)
  useDocumentTitle(course?.title ?? 'Course not found')
  if (!course) return <NotFound />
  return <CourseBody key={course.slug} course={course} />
}

function CourseBody({ course }: { course: Course }) {
  const { saved, toggleSaved } = useStore()
  const lang = LANGUAGES.find((l) => l.id === course.language)!
  const level = LEVELS.find((l) => l.id === course.level)!
  const format = FORMATS.find((f) => f.id === course.format)!
  const teacher = TEACHERS.find((t) => t.slug === course.teacher)!
  const firstOpen = course.sessions.find((s) => s.seatsLeft > 0)
  const [session, setSession] = useState(firstOpen?.id ?? '')
  const [enrolOpen, setEnrolOpen] = useState(false)
  const isSaved = saved.includes(course.slug)
  const related = COURSES.filter((c) => c.slug !== course.slug && (c.language === course.language || c.level === course.level)).slice(0, 3)

  return (
    <PageShell word={lang.name} wordMax={200}>
      <div className="px-5 pt-4 sm:px-10">
        <Link to={`/courses?language=${lang.id}`} className="inline-flex min-h-10 items-center gap-1.5 rounded-[10px] text-[14.5px] font-medium text-ink-2 hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> All {lang.name} courses
        </Link>
      </div>

      <div className="grid gap-10 px-5 pt-4 pb-16 sm:px-10 lg:grid-cols-[1fr_400px] lg:gap-14">
        <div className="min-w-0">
          <div className="flex flex-wrap gap-1.5">
            <Pill tone={lang.tone} className="font-semibold">
              {course.level} {level.name}
            </Pill>
            <Pill tone="white">{format.name}</Pill>
          </div>
          <h1 className="mt-4 text-[clamp(32px,4vw,54px)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-ink">{course.title}</h1>
          <p className="mt-4 max-w-[60ch] text-[17.5px] leading-relaxed text-muted">{course.summary}</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-ink-2">
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="size-4" aria-hidden /> {course.weeks} weeks
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="size-4" aria-hidden /> {course.hoursPerWeek} hours a week
            </span>
            <span className="inline-flex items-center gap-2">
              <Users className="size-4" aria-hidden /> {course.format === 'private' ? 'Just you' : course.format === 'intensive' ? 'Up to 8' : 'Up to 6'}
            </span>
          </div>

          <div className="mt-8 aspect-[16/9] overflow-hidden rounded-[var(--radius-card)]">
            <Photo name={course.image} alt="" eager />
          </div>

          <h2 className="mt-12 text-[24px] font-semibold tracking-[-0.025em] text-ink">{COURSE_DETAIL.outcomes}</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {course.outcomes.map((o) => (
              <li key={o} className="flex items-start gap-3 rounded-[16px] bg-panel p-4 text-[15.5px] text-ink">
                <span className="round mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-sprout">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                {o}
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-[24px] font-semibold tracking-[-0.025em] text-ink">{COURSE_DETAIL.syllabus}</h2>
          <ol className="mt-4 flex flex-col">
            {course.modules.map((m, i) => (
              <li key={m.title} className="grid grid-cols-[40px_1fr] gap-4 border-t border-line py-5 first:border-t-0">
                <span className={cx('round flex size-10 items-center justify-center rounded-full text-[15px] font-bold text-ink', ['bg-sprout', 'bg-lilac', 'bg-sky', 'bg-sun'][i % 4])}>{i + 1}</span>
                <span>
                  <span className="block text-[17px] font-semibold text-ink">{m.title}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-muted">{m.body}</span>
                </span>
              </li>
            ))}
          </ol>

          <h2 className="mt-10 text-[24px] font-semibold tracking-[-0.025em] text-ink">{COURSE_DETAIL.teacher}</h2>
          <div className="mt-4 flex flex-col gap-5 rounded-[var(--radius-card)] border border-line p-4 sm:flex-row">
            <div className="size-28 shrink-0 overflow-hidden rounded-[18px] bg-lilac">
              <Photo name={teacher.image} alt={`Portrait of ${teacher.name}`} />
            </div>
            <div>
              <p className="text-[18px] font-semibold text-ink">{teacher.name}</p>
              <p className="text-[14.5px] text-muted">
                {teacher.role}, from {teacher.from}
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{teacher.bio}</p>
              <Link to={`/teachers?teacher=${teacher.slug}`} className="mt-2 inline-flex min-h-10 items-center text-[14.5px] font-semibold text-accent-ink hover:underline">
                More about {teacher.name.split(' ')[0]}
              </Link>
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-6 lg:self-start" aria-label="Enrolment">
          <div className="rounded-[var(--radius-card)] border border-line bg-card p-5 shadow-card">
            <div className="flex items-baseline justify-between">
              <p className="text-[28px] font-semibold tracking-[-0.03em] text-ink">{formatPrice(course)}</p>
              <button
                type="button"
                onClick={() => toggleSaved(course.slug)}
                aria-pressed={isSaved}
                className={cx('round inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-[14px] font-medium hover:bg-panel', isSaved ? 'text-danger' : 'text-ink-2')}
              >
                <Heart className={cx('size-4', isSaved && 'fill-current')} aria-hidden />
                {isSaved ? COURSE_DETAIL.saved : COURSE_DETAIL.save}
              </button>
            </div>
            <fieldset className="mt-5">
              <legend className="text-[14px] font-medium text-ink">{COURSE_DETAIL.sessions}</legend>
              <div className="mt-2 flex flex-col gap-2">
                {course.sessions.map((s) => (
                  <ChoiceCard
                    key={s.id}
                    name="session"
                    value={s.id}
                    checked={session === s.id}
                    onChange={() => setSession(s.id)}
                    disabled={s.seatsLeft <= 0}
                    title={`${s.days}, ${s.time}`}
                    body={`Starts ${s.starts}`}
                    aside={
                      <Pill tone={s.seatsLeft <= 0 ? 'outline' : s.seatsLeft <= 2 ? 'lilac' : 'sprout'} size="sm">
                        {s.seatsLeft <= 0 ? COURSE_DETAIL.full : COURSE_DETAIL.seatsLeft(s.seatsLeft)}
                      </Pill>
                    }
                  />
                ))}
              </div>
            </fieldset>
            <div className="mt-5 flex flex-col gap-2">
              <Button size="lg" onClick={() => setEnrolOpen(true)} disabled={!session}>
                {COURSE_DETAIL.enrol}
              </Button>
              <Button to={`/trial?language=${course.language}&level=${course.level}`} variant="secondary" size="lg">
                {COURSE_DETAIL.trial}
              </Button>
            </div>
            <ul className="mt-5 flex flex-col gap-2 border-t border-line pt-5">
              {COURSE_DETAIL.includes.map((x) => (
                <li key={x} className="flex items-center gap-2.5 text-[14.5px] text-ink-2">
                  <Check className="size-4 text-sprout-ink" aria-hidden /> {x}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-line px-5 py-16 sm:px-10">
          <h2 id="related-title" className="text-[28px] font-semibold tracking-[-0.03em] text-ink">
            You might also like
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((c) => (
              <li key={c.slug}>
                <CourseCard course={c} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <EnrolModal open={enrolOpen} onClose={() => setEnrolOpen(false)} course={course} sessionId={session} />
    </PageShell>
  )
}

function EnrolModal({ open, onClose, course, sessionId }: { open: boolean; onClose: () => void; course: Course; sessionId: string }) {
  const { student, addBooking } = useStore()
  const toast = useToast()
  const [name, setName] = useState(student?.name ?? '')
  const [email, setEmail] = useState(student?.email ?? '')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)
  const [doneRef, setDoneRef] = useState('')
  const session = course.sessions.find((s) => s.id === sessionId)
  const format = FORMATS.find((f) => f.id === course.format)!

  const close = () => {
    onClose()
    setTimeout(() => {
      setDoneRef('')
      setErrors({})
      setFormError('')
    }, 300)
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    const body = { course: course.slug, session: sessionId, name, email }
    const local = validateEnrol(body)
    setErrors(local)
    setFormError('')
    if (Object.keys(local).length) return
    setLoading(true)
    const res = await postJson<{ ref: string }>('/api/enrol', body)
    setLoading(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      setFormError(res.error)
      return
    }
    addBooking({ ref: res.data.ref, kind: 'course', title: course.title, language: course.language, level: course.level, where: format.name, when: `${session?.days}, ${session?.time} from ${session?.starts}`, createdAt: Date.now() })
    setDoneRef(res.data.ref)
    toast(`Enrolled in ${course.title}`)
  }

  return (
    <Modal open={open} onClose={close} title={doneRef ? 'You are enrolled' : `Enrol in ${course.title}`}>
      {doneRef ? (
        <div className="flex flex-col gap-4">
          <p className="text-[15.5px] text-muted">
            We have saved your place in the {session?.days} group. Your reference is <span className="font-semibold text-ink">{doneRef}</span>.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button to="/account" variant="dark">
              See my lessons
            </Button>
            <Button variant="secondary" onClick={close}>
              Close
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
          <p className="rounded-[14px] bg-panel px-4 py-3 text-[14.5px] text-ink-2">
            {session?.days}, {session?.time}, starting {session?.starts}. {formatPrice(course)}.
          </p>
          {formError && <FormError>{formError}</FormError>}
          {errors.session && <FormError>{errors.session}</FormError>}
          <Input label="Full name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} data-autofocus />
          <Input label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
          <Button type="submit" size="lg" loading={loading}>
            {loading ? 'Saving your place' : 'Confirm enrolment'}
          </Button>
          <p className="text-[13.5px] text-muted">No payment now. We email an invoice before the course starts.</p>
        </form>
      )}
    </Modal>
  )
}

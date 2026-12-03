import { ArrowRight, Sparkles } from 'lucide-react'
import { useRef } from 'react'
import { Link, useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { formatPrice } from '../components/CourseCard'
import { Modal } from '../components/Modal'
import { PageIntro } from '../components/PageIntro'
import { PageShell } from '../components/PageShell'
import { Photo } from '../components/Photo'
import { Chip, Pill } from '../components/Pill'
import { Reveal } from '../components/Reveal'
import { TeacherCard } from '../components/TeacherCard'
import { COURSES, LANGUAGES, TEACHERS, TEACHERS_PAGE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Teachers() {
  useDocumentTitle('Teachers')
  const [params, setParams] = useSearchParams()
  const language = params.get('language') ?? ''
  const openSlug = params.get('teacher')
  const current = TEACHERS.find((t) => t.slug === openSlug)
  const last = useRef(current)
  if (current) last.current = current
  const open = current ?? last.current
  const list = TEACHERS.filter((t) => !language || t.languages.includes(language as never))
  const taught = new Set(TEACHERS.flatMap((t) => t.languages))

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  return (
    <PageShell word={TEACHERS_PAGE.word} wordMax={200}>
      <PageIntro title={TEACHERS_PAGE.title} body={TEACHERS_PAGE.body} />
      <div className="px-5 pt-10 pb-16 sm:px-10">
        <div role="group" aria-label="Filter by language" className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          <Chip active={!language} onClick={() => setParam('language', '')}>
            {TEACHERS_PAGE.filterAll}
          </Chip>
          {LANGUAGES.filter((l) => taught.has(l.id)).map((l) => (
            <Chip key={l.id} active={language === l.id} onClick={() => setParam('language', language === l.id ? '' : l.id)}>
              {l.name}
            </Chip>
          ))}
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3">
          {list.map((t, i) => (
            <li key={t.slug}>
              <Reveal delay={(i % 3) * 0.05}>
                <TeacherCard teacher={t} onOpen={() => setParam('teacher', t.slug)} />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-[var(--radius-card)] bg-sprout p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-[24px] font-semibold tracking-[-0.025em] text-ink">{TEACHERS_PAGE.join.title}</h2>
            <p className="mt-1 max-w-[56ch] text-[15.5px] text-ink-2">{TEACHERS_PAGE.join.body}</p>
          </div>
          <Button to="/contact?topic=Teaching%20at%20Lingotree" variant="dark" iconRight={<ArrowRight className="size-4" aria-hidden />}>
            {TEACHERS_PAGE.join.cta}
          </Button>
        </div>
      </div>

      <Modal open={!!current} onClose={() => setParam('teacher', '')} title={open?.name ?? ''}>
        {open && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="size-24 shrink-0 overflow-hidden rounded-[18px] bg-lilac">
                <Photo name={open.image} alt={`Portrait of ${open.name}`} />
              </div>
              <div>
                <p className="text-[15px] text-muted">
                  {open.role}, from {open.from}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {open.languages.map((id) => {
                    const l = LANGUAGES.find((x) => x.id === id)!
                    return (
                      <Pill key={id} tone={l.tone} size="sm">
                        {l.name}
                      </Pill>
                    )
                  })}
                  <Pill tone="outline" size="sm">
                    {open.years} years
                  </Pill>
                </div>
              </div>
            </div>
            <p className="text-[15.5px] leading-relaxed text-ink-2">{open.bio}</p>
            <p className="flex items-center gap-2 rounded-[14px] bg-sun px-4 py-3 text-[14.5px] text-ink">
              <Sparkles className="size-4 shrink-0" aria-hidden /> {open.fact}
            </p>
            <div>
              <h3 className="text-[15px] font-semibold text-ink">{TEACHERS_PAGE.coursesBy}</h3>
              <ul className="mt-2 flex flex-col gap-1">
                {COURSES.filter((c) => c.teacher === open.slug).map((c) => (
                  <li key={c.slug}>
                    <Link to={`/courses/${c.slug}`} className="flex min-h-12 items-center justify-between gap-3 rounded-[12px] border border-line-strong px-4 text-[15px] font-semibold text-ink transition-colors hover:border-ink/40 hover:bg-panel">
                      <span>
                        {c.title} ({c.level})
                      </span>
                      <span className="text-[13.5px] font-medium text-muted">{formatPrice(c)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </PageShell>
  )
}

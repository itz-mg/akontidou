import { Search, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useMemo, type ReactNode } from 'react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { CourseCard } from '../components/CourseCard'
import { EmptyState } from '../components/EmptyState'
import { PageIntro } from '../components/PageIntro'
import { PageShell } from '../components/PageShell'
import { Chip } from '../components/Pill'
import { COURSES, COURSES_PAGE, FORMATS, LANGUAGES, LEVELS, TEACHERS } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Courses() {
  useDocumentTitle('Courses')
  const [params, setParams] = useSearchParams()
  const language = params.get('language') ?? ''
  const level = params.get('level') ?? ''
  const format = params.get('format') ?? ''
  const q = params.get('q') ?? ''

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return COURSES.filter((c) => {
      if (language && c.language !== language) return false
      if (level && c.level !== level) return false
      if (format && c.format !== format) return false
      if (!needle) return true
      const lang = LANGUAGES.find((l) => l.id === c.language)!.name
      const teacher = TEACHERS.find((t) => t.slug === c.teacher)?.name ?? ''
      const hay = [c.title, c.summary, lang, teacher, c.level, ...c.sessions.map((s) => `${s.days} ${s.time}`), Number(c.sessions[0]?.time.slice(0, 2)) >= 17 ? 'evening' : '', c.title.includes('DELF') ? 'exam' : ''].join(' ').toLowerCase()
      return hay.includes(needle)
    })
  }, [language, level, format, q])

  const filtered = !!(language || level || format || q)

  return (
    <PageShell word={COURSES_PAGE.word} wordMax={200}>
      <PageIntro title={COURSES_PAGE.title} body={COURSES_PAGE.body}>
        <div className="max-w-[340px] rounded-[18px] bg-card p-5 shadow-card">
          <p className="text-[16px] font-semibold text-ink">{COURSES_PAGE.notSure.title}</p>
          <p className="mt-1 text-[14.5px] text-muted">{COURSES_PAGE.notSure.body}</p>
          <Button to="/placement" variant="soft" size="sm" className="mt-4">
            {COURSES_PAGE.notSure.cta}
          </Button>
        </div>
      </PageIntro>

      <div className="px-5 pt-10 pb-20 sm:px-10">
        <div className="flex flex-col gap-4">
          <div className="relative max-w-[520px]">
            <label htmlFor="course-search" className="sr-only">
              {COURSES_PAGE.searchLabel}
            </label>
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4.5 -translate-y-1/2 text-muted" aria-hidden />
            <input
              id="course-search"
              type="search"
              value={q}
              onChange={(e) => set('q', e.target.value)}
              placeholder={COURSES_PAGE.searchPlaceholder}
              className="round h-12 w-full rounded-full border border-line-strong bg-card pr-4 pl-11 text-[15.5px] placeholder:text-faint hover:border-ink/35 focus:outline-none focus-visible:border-accent focus-visible:shadow-[0_0_0_3px_rgb(37_87_214/0.18)]"
            />
          </div>
          <FilterRow label="Language">
            <Chip active={!language} onClick={() => set('language', '')}>
              All
            </Chip>
            {LANGUAGES.map((l) => (
              <Chip key={l.id} active={language === l.id} onClick={() => set('language', language === l.id ? '' : l.id)}>
                {l.name}
              </Chip>
            ))}
          </FilterRow>
          <div className="flex flex-col gap-4 lg:flex-row lg:gap-10">
            <FilterRow label="Level">
              <Chip active={!level} onClick={() => set('level', '')}>
                Any
              </Chip>
              {LEVELS.map((l) => (
                <Chip key={l.id} active={level === l.id} onClick={() => set('level', level === l.id ? '' : l.id)} title={l.name}>
                  {l.id}
                </Chip>
              ))}
            </FilterRow>
            <FilterRow label="Format">
              <Chip active={!format} onClick={() => set('format', '')}>
                Any
              </Chip>
              {FORMATS.map((f) => (
                <Chip key={f.id} active={format === f.id} onClick={() => set('format', format === f.id ? '' : f.id)}>
                  {f.short}
                </Chip>
              ))}
            </FilterRow>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-6">
          <p className="text-[15px] text-muted" aria-live="polite">
            <span className="font-semibold text-ink">{results.length}</span> {results.length === 1 ? 'course' : 'courses'}
          </p>
          {filtered && (
            <Button variant="ghost" size="sm" onClick={() => setParams({}, { replace: true })} icon={<X className="size-4" aria-hidden />}>
              Clear filters
            </Button>
          )}
        </div>

        {results.length ? (
          <motion.ul layout className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {results.map((c) => (
                <motion.li key={c.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.25 }}>
                  <CourseCard course={c} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <EmptyState
            className="mt-6"
            icon={<Search className="size-5" aria-hidden />}
            title={COURSES_PAGE.empty.title}
            body={COURSES_PAGE.empty.body}
            action={
              <div className="flex flex-wrap justify-center gap-2">
                <Button variant="dark" size="sm" onClick={() => setParams({}, { replace: true })}>
                  {COURSES_PAGE.empty.cta}
                </Button>
                <Button to="/contact" variant="secondary" size="sm">
                  Ask about one to one
                </Button>
              </div>
            }
          />
        )}
      </div>
    </PageShell>
  )
}

function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={label} className="flex min-w-0 flex-col gap-2">
      <span className="text-[13.5px] font-medium text-muted">{label}</span>
      <div className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">{children}</div>
    </div>
  )
}

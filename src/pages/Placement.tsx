import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'

import { Button } from '../components/Button'
import { CourseCard } from '../components/CourseCard'
import { ChoiceCard, FormError } from '../components/Field'
import { PageShell } from '../components/PageShell'
import { Pill } from '../components/Pill'
import { Skeleton } from '../components/Skeleton'
import { COURSES, LANGUAGES, LEVELS, PLACEMENT, type LanguageId, type LevelId } from '../content'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type Phase = 'intro' | 'quiz' | 'scoring' | 'result'

export function Placement() {
  useDocumentTitle('Placement test')
  const { placement, setPlacement } = useStore()
  const [phase, setPhase] = useState<Phase>(placement ? 'result' : 'intro')
  const [language, setLanguage] = useState<LanguageId>(placement?.language ?? 'spanish')
  const [answers, setAnswers] = useState<(number | null)[]>(() => PLACEMENT.questions.map(() => null))
  const [index, setIndex] = useState(0)
  const [error, setError] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)

  // After the first render, each new step moves focus to its heading.
  const mounted = useRef(false)
  useEffect(() => {
    mounted.current = true
  }, [])
  const focus = mounted.current

  const answer = (value: number) => {
    setAnswers((a) => a.map((x, i) => (i === index ? value : x)))
  }

  async function finish() {
    setPhase('scoring')
    setError('')
    const res = await postJson<{ level: LevelId; score: number; max: number }>('/api/placement', { language, answers })
    await new Promise((r) => setTimeout(r, 700))
    if (!res.ok) {
      setError(res.fieldErrors?.answers ?? res.error)
      setPhase('quiz')
      return
    }
    setPlacement({ language, level: res.data.level, score: res.data.score, max: res.data.max, at: Date.now() })
    setPhase('result')
  }

  const restart = () => {
    setAnswers(PLACEMENT.questions.map(() => null))
    setIndex(0)
    setPhase('intro')
  }

  const lang = LANGUAGES.find((l) => l.id === language)!
  const current = answers[index]
  const done = answers.filter((a) => a !== null).length

  return (
    <PageShell word={PLACEMENT.word} wordMax={200}>
      <div className="panel-dots mx-3 mb-3 rounded-[20px] px-5 py-10 sm:px-10 md:py-14">
        <div className="mx-auto max-w-[760px]">
          <AnimatePresence mode="wait" initial={false}>
            {phase === 'intro' && (
              <Step key="intro" focus={focus}>
                <h1 ref={heading} tabIndex={-1} className="text-[clamp(32px,4vw,52px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-ink focus:outline-none">
                  {PLACEMENT.title}
                </h1>
                <p className="mt-4 max-w-[58ch] text-[17px] leading-relaxed text-muted">{PLACEMENT.body}</p>
                <fieldset className="mt-8">
                  <legend className="text-[15px] font-semibold text-ink">{PLACEMENT.pickLanguage}</legend>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {LANGUAGES.map((l) => (
                      <ChoiceCard key={l.id} name="language" value={l.id} checked={language === l.id} onChange={() => setLanguage(l.id)} title={l.name} body={l.hello} />
                    ))}
                  </div>
                </fieldset>
                <Button size="lg" className="mt-8" onClick={() => setPhase('quiz')} iconRight={<ArrowRight className="size-4" aria-hidden />}>
                  {PLACEMENT.start}
                </Button>
              </Step>
            )}

            {phase === 'quiz' && (
              <Step key={`q${index}`} focus={focus}>
                <div className="flex items-center justify-between gap-4">
                  <Pill tone={lang.tone}>{lang.name}</Pill>
                  <span className="text-[14.5px] text-muted">
                    {index + 1} of {PLACEMENT.questions.length}
                  </span>
                </div>
                <div
                  className="round mt-4 h-2 overflow-hidden rounded-full bg-panel-2"
                  role="progressbar"
                  aria-label="Questions answered"
                  aria-valuemin={0}
                  aria-valuemax={PLACEMENT.questions.length}
                  aria-valuenow={done}
                >
                  <motion.div className="round h-full rounded-full bg-accent" animate={{ width: `${(done / PLACEMENT.questions.length) * 100}%` }} transition={{ duration: 0.3 }} />
                </div>
                <h1 ref={heading} tabIndex={-1} className="mt-10 text-[clamp(24px,3vw,36px)] leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink focus:outline-none">
                  {PLACEMENT.questions[index]}
                </h1>
                {error && (
                  <div className="mt-6">
                    <FormError>{error}</FormError>
                  </div>
                )}
                <fieldset className="mt-8">
                  <legend className="sr-only">How well can you do this?</legend>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {PLACEMENT.options.map((o, v) => (
                      <ChoiceCard key={o} name={`q${index}`} value={v} checked={current === v} onChange={() => answer(v)} title={o} />
                    ))}
                  </div>
                </fieldset>
                <div className="mt-8 flex items-center justify-between gap-3">
                  <Button variant="ghost" onClick={() => (index === 0 ? setPhase('intro') : setIndex(index - 1))} icon={<ArrowLeft className="size-4" aria-hidden />}>
                    {PLACEMENT.back}
                  </Button>
                  {index < PLACEMENT.questions.length - 1 ? (
                    <Button variant="dark" disabled={current === null} onClick={() => setIndex(index + 1)} iconRight={<ArrowRight className="size-4" aria-hidden />}>
                      {PLACEMENT.next}
                    </Button>
                  ) : (
                    <Button disabled={current === null} onClick={finish}>
                      {PLACEMENT.finish}
                    </Button>
                  )}
                </div>
              </Step>
            )}

            {phase === 'scoring' && (
              <Step key="scoring" focus={focus}>
                <h1 ref={heading} tabIndex={-1} className="text-[28px] font-semibold tracking-[-0.03em] text-ink focus:outline-none" aria-live="polite">
                  {PLACEMENT.scoring}
                </h1>
                <div className="mt-8 flex flex-col gap-3" aria-hidden>
                  <Skeleton className="h-28" />
                  <div className="grid gap-3 sm:grid-cols-3">
                    <Skeleton className="h-48" />
                    <Skeleton className="h-48" />
                    <Skeleton className="h-48" />
                  </div>
                </div>
              </Step>
            )}

            {phase === 'result' && placement && <Result key="result" onRetake={restart} headingRef={heading} focus={focus} />}
          </AnimatePresence>
        </div>
      </div>
    </PageShell>
  )
}

function Step({ children, focus }: { children: ReactNode; focus?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (focus) ref.current?.querySelector<HTMLElement>('h1')?.focus()
  }, [focus])
  return (
    <motion.div ref={ref} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

function Result({ onRetake, headingRef, focus }: { onRetake: () => void; headingRef: RefObject<HTMLHeadingElement | null>; focus?: boolean }) {
  const { placement } = useStore()
  if (!placement) return null
  const lang = LANGUAGES.find((l) => l.id === placement.language)!
  const levelIndex = LEVELS.findIndex((l) => l.id === placement.level)
  const level = LEVELS[levelIndex]
  const matches = COURSES.filter((c) => c.language === placement.language && c.level === placement.level)
  const nearby = matches.length ? matches : COURSES.filter((c) => c.language === placement.language)
  return (
    <Step focus={focus}>
      <div className="stage-dots flex flex-col gap-6 rounded-[var(--radius-card)] p-6 sm:flex-row sm:items-center sm:p-8">
        <p className="wordmark shrink-0 text-[clamp(88px,11vw,140px)]" aria-hidden>
          {placement.level}
        </p>
        <div>
          <h1 ref={headingRef} tabIndex={-1} className="text-[clamp(24px,2.8vw,34px)] leading-tight font-semibold tracking-[-0.03em] text-ink focus:outline-none">
            {PLACEMENT.resultTitle(`${level.id} ${level.name.toLowerCase()}`, lang.name)}
          </h1>
          <p className="mt-2 text-[16px] text-ink">{PLACEMENT.resultBody}</p>
          <ol className="mt-4 flex gap-1" aria-label="Level scale">
            {LEVELS.map((l, i) => (
              <li key={l.id} className={cx('round flex h-8 min-w-11 items-center justify-center rounded-full px-2 text-[13px] font-semibold', i === levelIndex ? 'bg-ink text-white' : i < levelIndex ? 'bg-card text-ink' : 'bg-card/55 text-ink')} aria-current={i === levelIndex ? 'step' : undefined}>
                {l.id}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button to={`/trial?language=${placement.language}&level=${placement.level}`}>{PLACEMENT.book}</Button>
        <Button variant="secondary" onClick={onRetake} icon={<RotateCcw className="size-4" aria-hidden />}>
          {PLACEMENT.retake}
        </Button>
        <span className="inline-flex items-center px-2 text-[14px] text-muted">{PLACEMENT.saved}</span>
      </div>
      {nearby.length > 0 && (
        <>
          <h2 className="mt-12 text-[22px] font-semibold tracking-[-0.025em] text-ink">{matches.length ? 'Courses at your level' : `Other ${lang.name} courses`}</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {nearby.slice(0, 4).map((c) => (
              <li key={c.slug}>
                <CourseCard course={c} />
              </li>
            ))}
          </ul>
        </>
      )}
    </Step>
  )
}

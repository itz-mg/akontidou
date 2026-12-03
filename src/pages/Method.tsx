import { ArrowRight } from 'lucide-react'
import { useState } from 'react'

import { Button } from '../components/Button'
import { PageIntro } from '../components/PageIntro'
import { PageShell } from '../components/PageShell'
import { Photo } from '../components/Photo'
import { Pill } from '../components/Pill'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { HOME_STEPS, LEVELS, METHOD_PAGE } from '../content'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { ProgressCard, PronunciationLab } from './Home'

const TONE_BG = { sprout: 'bg-sprout', lilac: 'bg-lilac', sky: 'bg-sky' } as const

export function Method() {
  useDocumentTitle('Method')
  const [level, setLevel] = useState(0)
  return (
    <PageShell word={METHOD_PAGE.word} wordMax={200}>
      <PageIntro title={METHOD_PAGE.title} body={METHOD_PAGE.body}>
        <div className="flex flex-col items-start gap-1">
          <span className="text-[clamp(56px,6vw,88px)] leading-none font-bold tracking-[-0.05em] text-accent-ink">70%</span>
          <span className="text-[15px] text-muted">of every lesson is you speaking</span>
        </div>
      </PageIntro>

      <Section label="principles-title">
        <h2 id="principles-title" className="sr-only">
          Principles
        </h2>
        <div className="grid gap-3 md:grid-cols-3">
          {METHOD_PAGE.principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className={cx('flex h-full flex-col gap-10 rounded-[var(--radius-card)] p-6', TONE_BG[p.tone])}>
                <span className="text-[44px] leading-none font-bold tracking-[-0.04em] text-ink">0{i + 1}</span>
                <div>
                  <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">{p.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-ink-2">{p.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section label="journey-title" className="pt-0">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-8">
            <SectionHeading id="journey-title" eyebrow={HOME_STEPS.eyebrow} tone="sky" title={HOME_STEPS.title} body={HOME_STEPS.body} />
            <div className="mt-8 aspect-[4/3] overflow-hidden rounded-[var(--radius-card)]">
              <Photo name={METHOD_PAGE.image} alt={METHOD_PAGE.imageAlt} />
            </div>
          </div>
          <ol className="flex flex-col gap-3">
            {HOME_STEPS.steps.map((s, i) => (
              <Reveal as="li" key={s.title} className="rounded-[var(--radius-card)] border border-line p-6">
                  <Pill tone={(['sprout', 'lilac', 'sky', 'sprout'] as const)[i]} size="sm">
                    Step {i + 1}
                  </Pill>
                  <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.025em] text-ink">{s.title}</h3>
                  <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <Section label="week-title" className="bg-panel">
        <SectionHeading id="week-title" eyebrow="Rhythm" title={METHOD_PAGE.weekTitle} tone="sprout" />
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {METHOD_PAGE.week.map((d, i) => (
            <Reveal as="li" key={d.day} delay={i * 0.05} className="flex h-full flex-col gap-3 rounded-[var(--radius-card)] bg-card p-5 shadow-card">
                <span className={cx('round flex size-12 items-center justify-center rounded-full text-[15px] font-bold text-ink', ['bg-sprout', 'bg-lilac', 'bg-sky', 'bg-sun', 'bg-lilac'][i])}>{d.day}</span>
                <h3 className="text-[17px] font-semibold text-ink">{d.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-muted">{d.body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section label="levels-title">
        <SectionHeading id="levels-title" eyebrow="CEFR" tone="sky" title={METHOD_PAGE.levelsTitle} body={METHOD_PAGE.levelsBody} />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div role="tablist" aria-label="Levels" className="flex flex-col gap-1.5">
            {LEVELS.map((l, i) => (
              <button
                key={l.id}
                type="button"
                role="tab"
                id={`level-tab-${l.id}`}
                aria-selected={level === i}
                aria-controls="level-panel"
                tabIndex={level === i ? 0 : -1}
                onClick={() => setLevel(i)}
                onKeyDown={(e) => {
                  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
                  e.preventDefault()
                  const next = (i + (e.key === 'ArrowDown' ? 1 : LEVELS.length - 1)) % LEVELS.length
                  setLevel(next)
                  document.getElementById(`level-tab-${LEVELS[next].id}`)?.focus()
                }}
                className={cx('flex min-h-14 items-center gap-4 rounded-[16px] px-4 text-left transition-colors', level === i ? 'bg-ink text-white' : 'bg-panel text-ink hover:bg-panel-2')}
              >
                <span className="w-8 text-[18px] font-bold">{l.id}</span>
                <span className="text-[16px] font-medium">{l.name}</span>
              </button>
            ))}
          </div>
          <div id="level-panel" role="tabpanel" aria-labelledby={`level-tab-${LEVELS[level].id}`} className="stage-dots flex flex-col justify-between gap-8 rounded-[var(--radius-card)] p-6 sm:p-8">
            <div>
              <p className="wordmark text-[clamp(72px,9vw,128px)]" aria-hidden>
                {LEVELS[level].id}
              </p>
              <p className="mt-6 text-[24px] font-semibold tracking-[-0.025em] text-ink">{LEVELS[level].name}</p>
              <p className="mt-2 max-w-[44ch] text-[16.5px] text-ink">You can {LEVELS[level].body.charAt(0).toLowerCase() + LEVELS[level].body.slice(1)}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button to={`/courses?level=${LEVELS[level].id}`} variant="dark" iconRight={<ArrowRight className="size-4" aria-hidden />}>
                {LEVELS[level].id} courses
              </Button>
              <Button to="/placement" variant="secondary" className="border-ink">
                Find my level
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section label="tools-title" className="pt-0">
        <SectionHeading id="tools-title" eyebrow="Between lessons" title="Tools that keep you speaking all week" tone="lilac" />
        <div className="mt-10 grid gap-3 md:grid-cols-2">
          <PronunciationLab />
          <ProgressCard />
        </div>
      </Section>
    </PageShell>
  )
}

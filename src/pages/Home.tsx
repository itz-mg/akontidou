import { ArrowRight, Pause, Play } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { useState } from 'react'

import { Button } from '../components/Button'
import { FitWord } from '../components/FitWord'
import { Hero } from '../components/Hero'
import { LanguageCard } from '../components/LanguageCard'
import { PageShell } from '../components/PageShell'
import { Photo } from '../components/Photo'
import { Pill } from '../components/Pill'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { Stat } from '../components/Stat'
import { TeacherCard } from '../components/TeacherCard'
import { TestimonialCard } from '../components/TestimonialCard'
import { COURSES, HOME_CTA, HOME_FEATURES, HOME_LANGUAGES, HOME_STEPS, HOME_TEACHERS, LANGUAGES, SITE, STATS, TEACHERS, TESTIMONIALS } from '../content'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Home() {
  useDocumentTitle()
  return (
    <PageShell word={SITE.name}>
      <Hero />

      <Section className="pt-14 pb-4 md:pt-16 md:pb-4">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-line pb-14 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05}>
              <Stat {...s} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section label="languages-title">
        <SectionHeading
          id="languages-title"
          eyebrow={HOME_LANGUAGES.eyebrow}
          tone="sprout"
          title={HOME_LANGUAGES.title}
          body={HOME_LANGUAGES.body}
          action={
            <Button to="/courses" variant="secondary" iconRight={<ArrowRight className="size-4" aria-hidden />}>
              {HOME_LANGUAGES.cta}
            </Button>
          }
        />
        <div className="mt-10 grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {LANGUAGES.map((l, i) => (
            <Reveal key={l.id} delay={(i % 4) * 0.05}>
              <LanguageCard language={l} count={COURSES.filter((c) => c.language === l.id).length} index={i} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section label="steps-title" className="pt-4">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative">
            <div className="aspect-[4/3.4] overflow-hidden rounded-[var(--radius-card)]">
              <Photo name={HOME_STEPS.image} alt={HOME_STEPS.imageAlt} />
            </div>
            <Pill tone="sprout" size="lg" className="absolute -bottom-4 left-6 -rotate-6 shadow-card">
              Groups of six
            </Pill>
            <Pill tone="lilac" size="lg" className="absolute top-6 -right-3 rotate-[8deg] shadow-card max-sm:right-3">
              70% talk time
            </Pill>
          </Reveal>
          <div>
            <SectionHeading id="steps-title" eyebrow={HOME_STEPS.eyebrow} tone="sky" title={HOME_STEPS.title} body={HOME_STEPS.body} />
            <ol className="mt-8 flex flex-col gap-2">
              {HOME_STEPS.steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 0.06} className="flex gap-4 rounded-[18px] p-3 transition-colors hover:bg-panel">
                    <span className="round flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-[15px] font-bold text-white">{i + 1}</span>
                    <span>
                      <span className="block text-[17.5px] font-semibold text-ink">{s.title}</span>
                      <span className="mt-0.5 block text-[15px] leading-relaxed text-muted">{s.body}</span>
                    </span>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section label="features-title" className="pt-4">
        <SectionHeading id="features-title" eyebrow={HOME_FEATURES.eyebrow} title={HOME_FEATURES.title} />
        <div className="mt-10 grid gap-3 md:grid-cols-6">
          <FeaturePhoto i={0} className="md:col-span-4" />
          <PronunciationLab className="md:col-span-2" />
          <ProgressCard className="md:col-span-2" />
          <FeaturePhoto i={3} className="md:col-span-4" />
        </div>
      </Section>

      <Section label="teachers-title" className="pt-4">
        <SectionHeading
          id="teachers-title"
          eyebrow={HOME_TEACHERS.eyebrow}
          tone="sprout"
          title={HOME_TEACHERS.title}
          body={HOME_TEACHERS.body}
          action={
            <Button to="/teachers" variant="secondary" iconRight={<ArrowRight className="size-4" aria-hidden />}>
              {HOME_TEACHERS.cta}
            </Button>
          }
        />
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {TEACHERS.slice(0, 4).map((t, i) => (
            <Reveal key={t.slug} delay={i * 0.05}>
              <TeacherCard teacher={t} compact />
            </Reveal>
          ))}
        </div>
      </Section>

      <section aria-labelledby="reviews-title" className="pb-16 md:pb-24">
        <div className="px-5 sm:px-10">
          <SectionHeading id="reviews-title" eyebrow="Students" tone="sky" title="What a term at Lingotree sounds like" />
        </div>
        <Marquee />
      </section>

      <div className="px-3 pb-3">
        <div className="stage-dots relative overflow-hidden rounded-[20px] px-5 pt-10 pb-12 text-center sm:px-10 md:pt-14 md:pb-16">
          <FitWord text={HOME_CTA.word} max={210} fill={0.9} overlap={0} />
          <h2 className="mt-8 text-[clamp(26px,3vw,40px)] font-semibold tracking-[-0.03em] text-ink">{HOME_CTA.title}</h2>
          <p className="mx-auto mt-3 max-w-[52ch] text-[16.5px] text-ink">{HOME_CTA.body}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-2">
            <Button to="/trial" variant="dark" size="lg">
              {HOME_CTA.primary}
            </Button>
            <Button to="/placement" variant="secondary" size="lg" className="border-ink">
              {HOME_CTA.secondary}
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  )
}

function FeaturePhoto({ i, className }: { i: 0 | 3; className?: string }) {
  const f = HOME_FEATURES.items[i]
  return (
    <Reveal className={cx('relative min-h-[320px] overflow-hidden rounded-[var(--radius-card)]', className)}>
      <Photo name={f.image!} alt={f.imageAlt!} className="absolute inset-0" />
      <div className="absolute inset-x-3 bottom-3 max-w-[420px] rounded-[18px] bg-card/95 p-5 backdrop-blur">
        <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink">{f.title}</h3>
        <p className="mt-1 text-[15px] leading-relaxed text-muted">{f.body}</p>
      </div>
    </Reveal>
  )
}

const BARS_TEACHER = [5, 9, 14, 8, 18, 22, 12, 7, 16, 24, 19, 10, 6, 13, 20, 11, 6, 4]
const BARS_YOU = [4, 7, 10, 9, 14, 24, 10, 6, 12, 18, 21, 8, 5, 11, 15, 12, 7, 3]

/** A little playable widget: two waveforms and a stressed syllable. */
export function PronunciationLab({ className }: { className?: string }) {
  const [playing, setPlaying] = useState(false)
  const f = HOME_FEATURES.items[1]
  return (
    <Reveal className={cx('flex flex-col justify-between gap-6 rounded-[var(--radius-card)] bg-sky p-6', className)}>
      <div>
        <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink">{f.title}</h3>
        <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{f.body}</p>
      </div>
      <div className="rounded-[18px] bg-card p-4">
        <p className="text-[16px] font-semibold text-ink">
          ¿Dónde está la <span className="text-accent-ink underline decoration-2 underline-offset-4">es</span>ta<span className="text-accent-ink underline decoration-2 underline-offset-4">ción</span>?
        </p>
        {[
          { label: 'Teacher', bars: BARS_TEACHER, color: 'bg-ink' },
          { label: 'You', bars: BARS_YOU, color: 'bg-accent' },
        ].map((w) => (
          <div key={w.label} className="mt-3 flex items-center gap-3">
            <span className="w-14 text-[13px] text-muted">{w.label}</span>
            <div className="flex h-7 flex-1 items-center gap-[3px]" aria-hidden>
              {w.bars.map((h, i) => (
                <span
                  key={i}
                  className={cx('round w-full origin-center rounded-full', w.color, playing && 'animate-wave')}
                  style={{ height: h + 4, animationDelay: `${i * 60}ms` }}
                />
              ))}
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-pressed={playing}
          className="round mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-[14px] font-semibold text-white hover:bg-ink-2"
        >
          {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
          {playing ? 'Pause' : 'Play both'}
        </button>
      </div>
    </Reveal>
  )
}

const SKILLS = [
  { name: 'Speaking', value: 78, tone: 'bg-sprout-deep' },
  { name: 'Listening', value: 64, tone: 'bg-lilac-deep' },
  { name: 'Reading', value: 70, tone: 'bg-sky-deep' },
  { name: 'Writing', value: 52, tone: 'bg-sun' },
]

export function ProgressCard({ className }: { className?: string }) {
  const f = HOME_FEATURES.items[2]
  return (
    <Reveal className={cx('flex flex-col justify-between gap-6 rounded-[var(--radius-card)] bg-lilac p-6', className)}>
      <div>
        <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink">{f.title}</h3>
        <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{f.body}</p>
      </div>
      <div className="rounded-[18px] bg-card p-4">
        <div className="flex items-baseline justify-between">
          <span className="text-[14px] text-muted">Week 8 report</span>
          <span className="text-[15px] font-semibold text-ink">A2 → B1</span>
        </div>
        <ul className="mt-3 flex flex-col gap-2.5">
          {SKILLS.map((s) => (
            <li key={s.name} className="grid grid-cols-[76px_1fr_36px] items-center gap-2 text-[13.5px]">
              <span className="text-ink-2">{s.name}</span>
              <span className="round h-2.5 overflow-hidden rounded-full bg-panel-2">
                <span className={cx('round block h-full rounded-full', s.tone)} style={{ width: `${s.value}%` }} />
              </span>
              <span className="text-right font-semibold text-ink">{s.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}

function Marquee() {
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  if (reduce) {
    return (
      <ul className="mt-10 grid gap-3 px-5 sm:px-10 md:grid-cols-3">
        {TESTIMONIALS.slice(0, 3).map((t) => (
          <li key={t.name}>
            <TestimonialCard t={t} />
          </li>
        ))}
      </ul>
    )
  }
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 gap-3 pr-3" aria-hidden={hidden || undefined}>
      {TESTIMONIALS.map((t) => (
        <li key={t.name} className="w-[min(380px,82vw)] shrink-0">
          <TestimonialCard t={t} />
        </li>
      ))}
    </ul>
  )
  return (
    <div className="relative mt-10">
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_4%,#000_96%,transparent)]">
        <div className={cx('flex w-max animate-marquee hover:[animation-play-state:paused]', paused && '[animation-play-state:paused]')}>
          {row(false)}
          {row(true)}
        </div>
      </div>
      <div className="mt-4 flex justify-center">
        <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused} className="round inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-medium text-ink-2 hover:bg-panel">
          {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
          {paused ? 'Play reviews' : 'Pause reviews'}
        </button>
      </div>
    </div>
  )
}

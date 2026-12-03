import { ArrowRight, Phone } from 'lucide-react'

import { Button } from '../components/Button'
import { PageIntro } from '../components/PageIntro'
import { PageShell } from '../components/PageShell'
import { Pill } from '../components/Pill'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { LEVELS, METHOD_PAGE, SITE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Method() {
  useDocumentTitle('Method')
  return (
    <PageShell word={METHOD_PAGE.word} wordMax={220}>
      <PageIntro title={METHOD_PAGE.title} body={METHOD_PAGE.body}>
        <div className="flex max-w-[220px] flex-col gap-1">
          <span className="text-[clamp(56px,6vw,88px)] leading-none font-bold tracking-[-0.05em] text-accent-ink">A1–C2</span>
          <span className="text-[15px] text-muted">one ladder, from first words to Proficiency</span>
        </div>
      </PageIntro>

      <Section label="principles-title">
        <h2 id="principles-title" className="sr-only">
          Principles
        </h2>
        <div className="grid gap-3 md:grid-cols-3">
          {METHOD_PAGE.pillars.map((pillar, i) => (
            <Reveal key={pillar.number} delay={i * 0.05}>
              <div className="flex h-full flex-col gap-8 rounded-[var(--radius-card)] border border-line bg-panel p-6">
                <span className="text-[38px] leading-none font-bold tracking-[-0.04em] text-accent-ink">{pillar.number}</span>
                <div>
                  <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink">{pillar.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{pillar.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section label="steps-title" className="bg-panel">
        <SectionHeading id="steps-title" eyebrow="Getting started" tone="sky" title={METHOD_PAGE.stepsTitle} body={METHOD_PAGE.stepsLead} />
        <ol className="mt-10 grid gap-3 md:grid-cols-3">
          {METHOD_PAGE.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.06}>
              <div className="flex h-full flex-col rounded-[var(--radius-card)] bg-card p-6 shadow-card">
                <span className="round flex size-11 items-center justify-center rounded-full bg-ink text-[15px] font-bold text-white">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-5 text-[21px] font-semibold tracking-[-0.025em] text-ink">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section label="levels-title">
        <SectionHeading id="levels-title" eyebrow="CEFR" tone="lilac" title={METHOD_PAGE.levelsTitle} body={METHOD_PAGE.levelsBody} />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LEVELS.map((level, i) => (
            <Reveal key={level.id} delay={(i % 3) * 0.05}>
              <div className="flex h-full flex-col rounded-[var(--radius-card)] border border-line p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[28px] leading-none font-bold tracking-[-0.04em] text-ink">{level.id}</span>
                  <Pill tone={(['sprout', 'lilac', 'sky'] as const)[i % 3]} size="sm">
                    {level.name}
                  </Pill>
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{level.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 max-w-[62ch] border-l-2 border-accent pl-5 text-[19px] leading-relaxed font-medium text-ink-2 italic">“{METHOD_PAGE.quote}”</p>
      </Section>

      <div className="px-3 pb-3">
        <div className="stage-dots flex flex-col items-center gap-4 rounded-[20px] px-5 py-12 text-center">
          <h2 className="text-[clamp(24px,3vw,34px)] font-semibold tracking-[-0.03em] text-[#f8f7f3]">{METHOD_PAGE.ctaTitle}</h2>
          <p className="max-w-[52ch] text-[16px] text-[#eaeff1]">{METHOD_PAGE.ctaBody}</p>
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            <Button href={SITE.phoneHref} variant="soft" size="lg" icon={<Phone className="size-4" aria-hidden />}>
              {SITE.phone}
            </Button>
            <Button to="/courses" variant="secondary" size="lg" className="border-white/45 bg-transparent text-[#f8f7f3] hover:bg-white/10" iconRight={<ArrowRight className="size-4" aria-hidden />}>
              See the programmes
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  )
}

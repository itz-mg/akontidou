import { ArrowRight, Phone } from 'lucide-react'
import { useParams } from 'react-router'

import { Button } from '../components/Button'
import { PageIntro } from '../components/PageIntro'
import { PageShell } from '../components/PageShell'
import { Photo } from '../components/Photo'
import { Pill } from '../components/Pill'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { CLASSES, LEVELS, PROGRAMMES, SITE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function Programme() {
  const { slug } = useParams()
  const programme = PROGRAMMES.find((p) => p.key === slug)
  useDocumentTitle(programme ? programme.title : 'Programme')

  if (!programme) return <NotFound />

  return (
    <PageShell word={programme.title} wordMax={240}>
      <PageIntro title={programme.tagline} body={programme.summary}>
        <div className="flex max-w-[320px] flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            <Pill tone={programme.tone} size="sm">
              {programme.levels}
            </Pill>
            <Pill tone="white" size="sm">
              {programme.ages}
            </Pill>
          </div>
          <Button to="/contact" variant="primary" iconRight={<ArrowRight className="size-4" aria-hidden />}>
            Ask about {programme.title}
          </Button>
        </div>
      </PageIntro>

      <Section className="pt-8 pb-0 md:pt-10 md:pb-0">
        <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <Reveal>
            <div className="aspect-[16/10] overflow-hidden rounded-[var(--radius-card)]">
              <Photo name={programme.image} alt={programme.imageAlt} eager />
            </div>
          </Reveal>
          <div>
            <SectionHeading eyebrow="The programme" tone={programme.tone} title={`${programme.title}, level by level.`} />
            <ul className="mt-6 flex flex-col gap-3">
              {programme.points.map((point) => (
                <li key={point} className="flex gap-3 text-[15.5px] text-ink-2">
                  <span className="round mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-4 text-[14px] text-muted">{programme.note}</p>
          </div>
        </div>
      </Section>

      <Section label="skills-title">
        <SectionHeading id="skills-title" eyebrow="Content" tone="sprout" title={programme.skillsTitle} />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {programme.skills.map((skill, i) => (
            <Reveal key={skill.title} delay={(i % 3) * 0.05}>
              <div className="flex h-full flex-col gap-3 rounded-[var(--radius-card)] border border-line bg-panel p-5">
                <span className="text-[13px] font-semibold text-accent-ink">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-ink">{skill.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-muted">{skill.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section label="levels-title" className="bg-panel">
        <SectionHeading
          id="levels-title"
          eyebrow="CEFR"
          tone="sky"
          title="What each level means"
          body="English and French classes at the school run from A1 to C2. A student moves up when the level is secure, not when the term ends."
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LEVELS.map((level, i) => (
            <Reveal key={level.id} delay={(i % 3) * 0.05}>
              <div className="flex h-full flex-col rounded-[var(--radius-card)] bg-card p-5 shadow-card">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[26px] leading-none font-bold tracking-[-0.04em] text-ink">{level.id}</span>
                  <span className="text-[13px] font-medium text-muted">{level.name}</span>
                </div>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{level.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {programme.key === 'english' ? (
        <Section label="ladder-title">
          <SectionHeading
            id="ladder-title"
            eyebrow="Classes"
            tone="sprout"
            title="From Baby Language to Proficiency."
            body="The English programme is one continuous ladder. Students join at the step that matches their age and level."
          />
          <div className="mt-10 grid gap-3 lg:grid-cols-3">
            {CLASSES.groups.map((group, i) => (
              <Reveal key={group.title} delay={i * 0.05}>
                <div className="flex h-full flex-col rounded-[var(--radius-card)] border border-line p-5">
                  <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink">{group.title}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-muted">{group.note}</p>
                  <ul className="mt-4 flex flex-col divide-y divide-line border-t border-line">
                    {group.items.map((item) => (
                      <li key={item.name} className="flex items-baseline justify-between gap-3 py-2.5">
                        <span className="text-[15px] font-medium text-ink">{item.name}</span>
                        <span className="text-right text-[13px] text-muted">
                          {item.level} · {item.age}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      ) : null}

      <Section label="exams-title" className="pt-0">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="exams-title" className="text-[clamp(26px,3vw,38px)] leading-tight font-semibold tracking-[-0.03em] text-ink">
              {programme.examsTitle}
            </h2>
            <div className="mt-4 flex flex-col gap-3">
              {programme.exams.map((exam) => (
                <p key={exam} className="max-w-[58ch] text-[16px] leading-relaxed text-muted">
                  {exam}
                </p>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-[clamp(26px,3vw,38px)] leading-tight font-semibold tracking-[-0.03em] text-ink">{programme.audiencesTitle}</h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
              {programme.audiences.map((audience) => (
                <div key={audience.title} className="rounded-[18px] bg-panel p-4">
                  <h3 className="text-[15.5px] font-semibold text-ink">{audience.title}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-muted">{audience.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <div className="px-3 pb-3">
        <div className="stage-dots flex flex-col items-center gap-4 rounded-[20px] px-5 py-12 text-center">
          <h2 className="text-[clamp(24px,3vw,34px)] font-semibold tracking-[-0.03em] text-[#f8f7f3]">
            Questions about the {programme.title} programme?
          </h2>
          <p className="max-w-[52ch] text-[16px] text-[#eaeff1]">Call during opening hours, Monday to Friday, 15:30–21:00.</p>
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            <Button href={SITE.phoneHref} variant="soft" size="lg" icon={<Phone className="size-4" aria-hidden />}>
              {SITE.phone}
            </Button>
            <Button to="/contact" variant="secondary" size="lg" className="border-white/45 bg-transparent text-[#f8f7f3] hover:bg-white/10">
              Send a message
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  )
}

import { ArrowRight, Star } from 'lucide-react'
import { Link } from 'react-router'

import { Button } from '../components/Button'
import { FitWord } from '../components/FitWord'
import { Hero } from '../components/Hero'
import { PageShell } from '../components/PageShell'
import { Photo } from '../components/Photo'
import { Pill } from '../components/Pill'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { Stat } from '../components/Stat'
import { HOME_INTRO, HOME_PROGRAMMES, PROGRAMMES, SITE, STATS } from '../content'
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

      <Section label="intro-title">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <SectionHeading id="intro-title" eyebrow={HOME_INTRO.eyebrow} tone="sky" title={HOME_INTRO.title} />
            <div className="mt-5 flex flex-col gap-3">
              {HOME_INTRO.paragraphs.map((p) => (
                <p key={p} className="max-w-[58ch] text-[16.5px] leading-relaxed text-pretty text-muted">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-3">
              <Pill tone="sprout" size="sm">
                <Star className="size-3.5 fill-sprout-ink text-sprout-ink" aria-hidden />
                {SITE.rating.value} on Google
              </Pill>
              <Link to="/story" className="inline-flex min-h-10 items-center gap-1.5 text-[15px] font-semibold text-accent-ink underline-offset-4 hover:underline">
                {HOME_INTRO.link}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
            <div className="mt-8 border-t border-line pt-5">
              <p className="text-[22px] font-semibold tracking-[-0.02em] text-ink">{HOME_INTRO.signature}</p>
              <p className="text-[14.5px] text-muted">{HOME_INTRO.signatureRole}</p>
            </div>
          </div>
          <Reveal className="relative">
            <div className="aspect-[4/3.4] overflow-hidden rounded-[var(--radius-card)]">
              <Photo name={HOME_INTRO.image} alt={HOME_INTRO.imageAlt} />
            </div>
            <Pill tone="lilac" size="lg" className="absolute -bottom-4 left-6 -rotate-6 shadow-card">
              Pliadon 58
            </Pill>
            <Pill tone="sky" size="lg" className="absolute top-6 -right-3 rotate-[8deg] shadow-card max-sm:right-3">
              Since the neighbourhood
            </Pill>
          </Reveal>
        </div>
      </Section>

      <Section label="programmes-title" className="pt-4">
        <SectionHeading
          id="programmes-title"
          eyebrow={HOME_PROGRAMMES.eyebrow}
          tone="sprout"
          title={HOME_PROGRAMMES.title}
          body={HOME_PROGRAMMES.body}
          action={
            <Button to="/courses" variant="secondary" iconRight={<ArrowRight className="size-4" aria-hidden />}>
              {HOME_PROGRAMMES.cta}
            </Button>
          }
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {PROGRAMMES.map((p, i) => (
            <Reveal key={p.key} delay={i * 0.06}>
              <Link
                to={`/courses/${p.key}`}
                className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-card transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Photo name={p.image} alt={p.imageAlt} className="transition-transform duration-700 group-hover:scale-[1.04]" />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <Pill tone={p.tone} size="sm" className="font-semibold">
                      {p.levels}
                    </Pill>
                    <Pill tone="white" size="sm">
                      {p.ages}
                    </Pill>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[13px] font-semibold tracking-[0.12em] text-muted uppercase">Programme</span>
                  <h3 className="mt-1 text-[30px] leading-none font-semibold tracking-[-0.035em] text-ink">{p.title}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{p.tagline}</p>
                  <ul className="mt-4 flex flex-col gap-1.5">
                    {p.points.slice(0, 3).map((point) => (
                      <li key={point} className="flex gap-2 text-[14.5px] text-ink-2">
                        <span className="round mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[15px] font-semibold text-accent-ink">
                    See the programme
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section label="philosophy-title" className="pt-4">
        <SectionHeading
          id="philosophy-title"
          eyebrow={HOME_INTRO.eyebrow}
          title={HOME_INTRO.title}
          tone="lilac"
        />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_INTRO.paragraphs.map((item, i) => (
            <Reveal key={item} delay={i * 0.05}>
              <div className="flex h-full flex-col gap-6 rounded-[var(--radius-card)] border border-line bg-panel p-5">
                <span className="text-[34px] leading-none font-bold tracking-[-0.04em] text-accent-ink">{i + 1}</span>
                <div>
                  <h3 className="text-[18.5px] font-semibold tracking-[-0.02em] text-ink">{item}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{item}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section label="cta-title" className="pt-4">
        <div className="px-3 pb-3">
          <div className="stage-dots relative overflow-hidden rounded-[20px] px-5 pt-10 pb-12 text-center sm:px-10 md:pt-14 md:pb-16">
            <FitWord text={HOME_PROGRAMMES.title} max={210} fill={0.9} overlap={0} />
            <h2 className="mt-8 text-[clamp(26px,3vw,40px)] font-semibold tracking-[-0.03em] text-[#f8f7f3]">
              {HOME_PROGRAMMES.title}
            </h2>
            <p className="mx-auto mt-3 max-w-[52ch] text-[16.5px] text-[#eaeff1]">
              {HOME_PROGRAMMES.body}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-2">
              <Button href="/courses" variant="soft" size="lg" icon={<Star className="size-4" aria-hidden />}>
                See the programmes
              </Button>
              <Button to="/contact" variant="secondary" size="lg" className="border-white/45 bg-transparent text-[#f8f7f3] hover:bg-white/10">
                Visit the school
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </PageShell>
  )
}

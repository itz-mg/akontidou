import { ArrowRight, Phone, Star } from 'lucide-react'

import { Button } from '../components/Button'
import { PageIntro } from '../components/PageIntro'
import { PageShell } from '../components/PageShell'
import { Photo } from '../components/Photo'
import { Pill } from '../components/Pill'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { CLASSES, PROGRAMMES, PROGRAMMES_PAGE, SITE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Programmes() {
  useDocumentTitle('Programmes')
  return (
    <PageShell word={PROGRAMMES_PAGE.word} wordMax={200}>
      <PageIntro title={PROGRAMMES_PAGE.title} body={PROGRAMMES_PAGE.body}>
        <div className="max-w-[340px] rounded-[18px] bg-card p-5 shadow-card">
          <p className="text-[16px] font-semibold text-ink">{PROGRAMMES_PAGE.notSure.title}</p>
          <p className="mt-1 text-[14.5px] text-muted">{PROGRAMMES_PAGE.notSure.body}</p>
          <Button to="/contact" variant="soft" size="sm" className="mt-4">
            {PROGRAMMES_PAGE.notSure.cta}
          </Button>
        </div>
      </PageIntro>

      <Section label="programme-list-title" className="pt-10 md:pt-14">
        <h2 id="programme-list-title" className="sr-only">
          Programmes
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {PROGRAMMES.map((p, i) => (
            <Reveal key={p.key} delay={i * 0.06}>
              <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-card">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Photo name={p.image} alt={p.imageAlt} />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <Pill tone={p.tone} size="sm" className="font-semibold">
                      {p.levels}
                    </Pill>
                    <Pill tone="white" size="sm">
                      {p.ages}
                    </Pill>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[32px] leading-none font-semibold tracking-[-0.035em] text-ink">{p.title}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-ink-2">{p.tagline}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.summary}</p>
                  <ul className="mt-5 flex flex-col gap-2">
                    {p.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-[14.5px] text-ink-2">
                        <span className="round mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-7">
                    <Button to={`/courses/${p.key}`} variant="primary" iconRight={<ArrowRight className="size-4" aria-hidden />}>
                      Explore {p.title}
                    </Button>
                    <span className="text-[13.5px] text-muted">{p.note}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section label="classes-title" className="bg-panel">
        <SectionHeading id="classes-title" eyebrow="English" tone="sky" title={PROGRAMMES_PAGE.classesTitle} body={PROGRAMMES_PAGE.classesBody} />
        <div className="mt-10 grid gap-3 lg:grid-cols-3">
          {CLASSES.groups.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.05}>
              <div className="flex h-full flex-col rounded-[var(--radius-card)] bg-card p-5 shadow-card">
                <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">{group.title}</h3>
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
        <p className="mt-6 text-[13.5px] text-muted">{CLASSES.note}</p>
      </Section>

      <section className="px-3 pt-4 pb-3">
        <div className="stage-dots flex flex-col items-center gap-4 rounded-[20px] px-5 py-12 text-center">
          <Star className="size-6 fill-highlight text-highlight" aria-hidden />
          <h2 className="text-[clamp(24px,3vw,36px)] font-semibold tracking-[-0.03em] text-[#f8f7f3]">{PROGRAMMES_PAGE.ctaTitle}</h2>
          <p className="max-w-[52ch] text-[16px] text-[#eaeff1]">{PROGRAMMES_PAGE.ctaBody}</p>
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            <Button href={SITE.phoneHref} variant="soft" size="lg" icon={<Phone className="size-4" aria-hidden />}>
              {SITE.phone}
            </Button>
            <Button to="/contact" variant="secondary" size="lg" className="border-white/45 bg-transparent text-[#f8f7f3] hover:bg-white/10">
              Send a message
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  )
}

import { ArrowRight, Phone } from 'lucide-react'

import { Button } from '../components/Button'
import { PageIntro } from '../components/PageIntro'
import { PageShell } from '../components/PageShell'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { SITE, STORY_PAGE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Story() {
  useDocumentTitle('The school')
  return (
    <PageShell word={STORY_PAGE.word} wordMax={260}>
      <PageIntro title={STORY_PAGE.title} body={STORY_PAGE.body} />

      <Section className="pt-10 pb-0 md:pt-14 md:pb-0">
        <Reveal>
          <figure>
            <div className="aspect-[16/8] overflow-hidden rounded-[var(--radius-card)]">
              <Photo name="dictionary-pages" alt="An open dictionary showing columns of text" eager />
            </div>
            <figcaption className="mt-3 text-[13.5px] text-muted">Books and dictionaries at the school on Pliadon 58</figcaption>
          </figure>
        </Reveal>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-10">
            {STORY_PAGE.sections.map((section, i) => (
              <Reveal key={section.title} delay={i * 0.04}>
                <article>
                  <h2 className="text-[clamp(24px,2.6vw,32px)] leading-tight font-semibold tracking-[-0.03em] text-ink">{section.title}</h2>
                  <div className="mt-3 flex flex-col gap-3">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="max-w-[62ch] text-[16px] leading-relaxed text-pretty text-muted">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <aside className="lg:sticky lg:top-8 lg:self-start">
            <div className="rounded-[var(--radius-card)] bg-sprout p-6">
              <p className="text-[12.5px] font-semibold tracking-[0.14em] text-sprout-ink uppercase">{STORY_PAGE.owner.label}</p>
              <p className="mt-2 text-[26px] leading-tight font-semibold tracking-[-0.03em] text-ink">{STORY_PAGE.owner.name}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{STORY_PAGE.owner.text}</p>
            </div>
            <div className="mt-3 rounded-[var(--radius-card)] border border-line p-6">
              <p className="text-[12.5px] font-semibold tracking-[0.14em] text-muted uppercase">Visit</p>
              <p className="mt-2 text-[16px] font-medium text-ink">{SITE.address}</p>
              <p className="mt-1 text-[14.5px] text-muted">{SITE.hours}</p>
              <p className="text-[14.5px] text-muted">{SITE.hoursNote}</p>
              <p className="mt-3 font-semibold text-ink">{SITE.greekName}</p>
            </div>
          </aside>
        </div>
      </Section>

      <div className="px-3 pb-3">
        <div className="stage-dots flex flex-col items-center gap-4 rounded-[20px] px-5 py-12 text-center">
          <h2 className="text-[clamp(24px,3vw,34px)] font-semibold tracking-[-0.03em] text-[#f8f7f3]">{STORY_PAGE.ctaTitle}</h2>
          <p className="max-w-[52ch] text-[16px] text-[#eaeff1]">{STORY_PAGE.ctaBody}</p>
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            <Button to="/contact" variant="soft" size="lg" iconRight={<ArrowRight className="size-4" aria-hidden />}>
              Contact the school
            </Button>
            <Button href={SITE.phoneHref} variant="secondary" size="lg" className="border-white/45 bg-transparent text-[#f8f7f3] hover:bg-white/10" icon={<Phone className="size-4" aria-hidden />}>
              {SITE.phone}
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  )
}

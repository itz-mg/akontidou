import { Phone } from 'lucide-react'

import { Accordion } from '../components/Accordion'
import { Button } from '../components/Button'
import { PageIntro } from '../components/PageIntro'
import { PageShell } from '../components/PageShell'
import { FAQ_PAGE, SITE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Faq() {
  useDocumentTitle('FAQ')
  return (
    <PageShell word={FAQ_PAGE.word} wordMax={240}>
      <PageIntro title={FAQ_PAGE.title} body={FAQ_PAGE.body} />
      <div className="grid gap-10 px-5 pt-10 pb-20 sm:px-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div>
          <Accordion items={FAQ_PAGE.items} />
        </div>
        <aside className="flex flex-col gap-3 lg:pt-2">
          <div className="rounded-[var(--radius-card)] bg-sky p-6">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-sky-ink uppercase">Still wondering?</p>
            <h2 className="mt-2 text-[24px] leading-tight font-semibold tracking-[-0.03em] text-ink">Ask us directly.</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
              The school answers the telephone during opening hours, Monday to Friday, 15:30–21:00.
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <Button href={SITE.phoneHref} variant="dark" icon={<Phone className="size-4" aria-hidden />}>
                {SITE.phone}
              </Button>
              <Button to="/contact" variant="secondary">
                Send a message
              </Button>
            </div>
          </div>
          <div className="rounded-[var(--radius-card)] border border-line p-6">
            <p className="text-[13px] font-semibold text-muted">Visit</p>
            <p className="mt-1 text-[16px] font-medium text-ink">{SITE.address}</p>
            <p className="mt-1 text-[14px] text-muted">{SITE.hours}</p>
            <p className="text-[14px] text-muted">{SITE.hoursNote}</p>
          </div>
        </aside>
      </div>
    </PageShell>
  )
}

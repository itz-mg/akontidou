import { Check } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { Accordion } from '../components/Accordion'
import { Button } from '../components/Button'
import { PageIntro } from '../components/PageIntro'
import { PageShell } from '../components/PageShell'
import { Pill } from '../components/Pill'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { SectionHeading } from '../components/SectionHeading'
import { Segmented } from '../components/Segmented'
import { PLANS, PRICING_PAGE, type Plan } from '../content'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type Billing = 'monthly' | 'term'

const priceOf = (p: Plan, billing: Billing) => (billing === 'term' && p.unit === 'month' ? Math.round(p.monthly * 0.85) : p.monthly)

export function Pricing() {
  useDocumentTitle('Pricing')
  const [billing, setBilling] = useState<Billing>('monthly')
  return (
    <PageShell word={PRICING_PAGE.word} wordMax={200}>
      <PageIntro title={PRICING_PAGE.title} body={PRICING_PAGE.body}>
        <div className="flex flex-col items-start gap-2">
          <Segmented
            label="Billing"
            value={billing}
            onChange={setBilling}
            options={[
              { value: 'monthly', label: PRICING_PAGE.billing.monthly },
              { value: 'term', label: PRICING_PAGE.billing.term },
            ]}
          />
          <span className="pl-2 text-[13.5px] text-muted">{billing === 'term' ? PRICING_PAGE.termNote : 'Save 15% by term'}</span>
        </div>
      </PageIntro>

      <Section label="plans-title" className="pt-10 md:pt-12">
        <h2 id="plans-title" className="sr-only">
          Plans
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 0.05} className={cx('relative flex h-full flex-col rounded-[var(--radius-card)] p-6', p.featured ? 'bg-ink text-white' : 'border border-line bg-card')}>
                {p.featured && (
                  <Pill tone="sprout" size="md" className="absolute -top-3.5 right-5 rotate-[4deg] shadow-card">
                    {PRICING_PAGE.popular}
                  </Pill>
                )}
                <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{p.name}</h3>
                <p className={cx('mt-1 text-[14.5px]', p.featured ? 'text-white/75' : 'text-muted')}>{p.blurb}</p>
                <p className="mt-6 flex items-baseline gap-1">
                  <span className="relative inline-block overflow-hidden text-[44px] leading-none font-semibold tracking-[-0.04em]">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span key={priceOf(p, billing)} className="inline-block" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -24, opacity: 0 }} transition={{ duration: 0.25 }}>
                        €{priceOf(p, billing)}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className={cx('text-[15px]', p.featured ? 'text-white/75' : 'text-muted')}>{p.unit === 'month' ? PRICING_PAGE.perMonth : PRICING_PAGE.perHour}</span>
                </p>
                <ul className="mt-6 flex flex-1 flex-col gap-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[14.5px]">
                      <span className={cx('round mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full', p.featured ? 'bg-sprout text-ink' : 'bg-lilac text-ink')}>
                        <Check className="size-3" strokeWidth={3} aria-hidden />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Button to={`/trial?plan=${p.id}`} variant={p.featured ? 'primary' : 'secondary'} className="mt-8 w-full" aria-label={`${p.cta}: ${p.name}`}>
                  {p.cta}
                </Button>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section label="compare-title" className="pt-0">
        <SectionHeading id="compare-title" title={PRICING_PAGE.compareTitle} />
        <div className="mt-8 overflow-x-auto rounded-[var(--radius-card)] border border-line" tabIndex={0} role="region" aria-label={PRICING_PAGE.compareTitle}>
          <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="bg-panel">
                <th scope="col" className="px-5 py-4 font-medium text-muted">
                  <span className="sr-only">Feature</span>
                </th>
                {PLANS.map((p) => (
                  <th key={p.id} scope="col" className="px-5 py-4 font-semibold text-ink">
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PRICING_PAGE.compare.map((r) => (
                <tr key={r.row} className="border-t border-line">
                  <th scope="row" className="px-5 py-4 font-medium text-ink">
                    {r.row}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={i} className={cx('px-5 py-4 text-ink-2', PLANS[i].featured && 'bg-lilac/35')}>
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section label="faq-title" className="pt-0">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading id="faq-title" eyebrow="FAQ" tone="sky" title={PRICING_PAGE.faqTitle} />
            <p className="mt-4 text-[15.5px] text-muted">
              Something else?{' '}
              <Button to="/contact" variant="ghost" size="sm" className="-ml-2 align-baseline">
                Ask the front desk
              </Button>
            </p>
          </div>
          <Accordion items={PRICING_PAGE.faq} />
        </div>
      </Section>
    </PageShell>
  )
}

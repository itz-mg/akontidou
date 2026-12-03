import { Link } from 'react-router'

import { FOOTER, SITE } from '../content'
import { Mark } from './Mark'
import { NewsletterForm } from './NewsletterForm'

export function Footer() {
  return (
    <footer className="px-3 pt-16 pb-10 text-ink sm:px-[clamp(16px,8.75vw,140px)]">
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)]">
        <div className="flex flex-col gap-4">
          <h2 className="text-[28px] font-semibold tracking-[-0.03em]">{FOOTER.newsletterTitle}</h2>
          <p className="max-w-[36ch] text-[16px]">{FOOTER.newsletterBody}</p>
          <NewsletterForm className="max-w-[440px]" />
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 [&>*]:min-w-0">
          {FOOTER.columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-[14px] font-bold">{col.title}</h3>
              <ul className="mt-3 flex flex-col">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="inline-flex min-h-10 items-center text-[15px] underline-offset-4 hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="text-[14px] font-bold">Visit</h3>
            <address className="mt-3 flex flex-col gap-2 text-[15px] break-words not-italic">
              <span>{SITE.address}</span>
              <a href={`mailto:${SITE.email}`} className="inline-flex min-h-10 items-center underline-offset-4 hover:underline">
                {SITE.email}
              </a>
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="inline-flex min-h-10 items-center underline-offset-4 hover:underline">
                {SITE.phone}
              </a>
            </address>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-[1400px] flex-col items-center gap-5">
        <Mark className="size-16 animate-spin-slow" />
        <p className="text-[14px]">{FOOTER.legal}</p>
      </div>
    </footer>
  )
}

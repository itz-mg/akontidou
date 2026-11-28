import type { ReactNode } from 'react';
import { useLocale } from '../lib/i18n';
import { site } from '../lib/site';

export function PageHero({
  eyebrow,
  title,
  lead,
  aside,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  aside?: ReactNode;
}) {
  const { copy } = useLocale();

  return (
    <section className="page-hero">
      <div className="container">
        <div className="page-hero__inner">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          {lead && <p className="lede">{lead}</p>}
          {aside ?? (
            <div className="page-hero__aside">
              <span>{copy.common.addressValue}</span>
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
              <span>{copy.common.hoursValue}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

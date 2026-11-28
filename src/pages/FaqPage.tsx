import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { FaqAccordion } from '../components/FaqAccordion';
import { useLocale } from '../lib/i18n';
import { site } from '../lib/site';

export function FaqPage() {
  const { locale, copy, href } = useLocale();

  return (
    <>
      <Seo pageKey="faq" locale={locale} />
      <PageHero eyebrow={copy.faq.eyebrow} title={copy.faq.title} lead={copy.faq.lead} />

      <section className="section">
        <div className="container">
          <FaqAccordion />

          <div className="note-block" style={{ marginTop: '2.5rem' }}>
            <p>
              {copy.contact.phoneTitle}:{' '}
              <a className="text-link" href={site.phoneHref}>
                {site.phoneDisplay}
              </a>
            </p>
            <p style={{ marginTop: '0.5rem' }}>
              <Link className="link-arrow" to={href('contact')}>
                {copy.nav.contact}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

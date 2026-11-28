import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLocale } from '../lib/i18n';
import { site } from '../lib/site';

export function ContactBand({
  title,
  body,
}: {
  title: string;
  body?: string;
}) {
  const { locale, copy, href } = useLocale();

  return (
    <section className="contact-band" id="contact">
      <div className="container">
        <h2>{title}</h2>
        {body && (
          <p className="lede" style={{ color: 'rgba(248,247,243,0.72)', marginTop: '18px' }}>
            {body}
          </p>
        )}

        <div className="contact-band__grid">
          <div className="contact-band__item">
            <p className="contact-band__label">{copy.common.phoneLabel}</p>
            <p className="contact-band__value">
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
            </p>
          </div>
          <div className="contact-band__item">
            <p className="contact-band__label">{copy.common.addressLabel}</p>
            <p className="contact-band__value">
              {site.address.street}
              <br />
              {site.address.postalCode} {locale === 'el' ? site.address.city : site.address.cityEn}
            </p>
          </div>
          <div className="contact-band__item">
            <p className="contact-band__label">{copy.common.hoursLabel}</p>
            <p className="contact-band__value">
              {copy.contact.hoursWeek}
              <br />
              {copy.contact.hoursWeekend}
            </p>
          </div>
        </div>

        <div className="contact-band__actions">
          <a className="btn btn--gold" href={site.phoneHref}>
            {copy.common.call}
          </a>
          <Link className="btn btn--on-navy" to={href('contact')}>
            {copy.nav.contact}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <a
            className="contact-band__secondary"
            href={site.maps.directions}
            target="_blank"
            rel="noreferrer noopener"
          >
            {copy.common.directions}
          </a>
        </div>
      </div>
    </section>
  );
}

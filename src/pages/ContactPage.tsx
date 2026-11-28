import { Navigation, Phone } from 'lucide-react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { ContactForm } from '../components/ContactForm';
import { MapEmbed } from '../components/MapEmbed';
import { useLocale } from '../lib/i18n';
import { site } from '../lib/site';

export function ContactPage() {
  const { locale, copy } = useLocale();
  const contact = copy.contact;

  return (
    <>
      <Seo pageKey="contact" locale={locale} />
      <PageHero eyebrow={contact.eyebrow} title={contact.title} lead={contact.lead} />

      <section>
        <div className="container contact-grid">
          <div className="contact-aside">
            <h2 className="visually-hidden">{contact.infoTitle}</h2>

            <div className="contact-block">
              <p className="contact-block__label">{contact.addressTitle}</p>
              <p className="contact-block__value">
                {site.address.street}
                <br />
                {site.address.postalCode} {locale === 'el' ? site.address.city : site.address.cityEn}
              </p>
              <p className="contact-block__note">
                {locale === 'el' ? site.address.country : site.address.countryEn}
              </p>
            </div>

            <div className="contact-block">
              <p className="contact-block__label">{contact.phoneTitle}</p>
              <p className="contact-block__value">
                <a href={site.phoneHref}>{site.phoneDisplay}</a>
              </p>
            </div>

            <div className="contact-block">
              <p className="contact-block__label">{contact.hoursTitle}</p>
              <p className="contact-block__value" style={{ fontSize: '1rem' }}>
                {contact.hoursWeek}
                <br />
                {contact.hoursWeekend}
              </p>
            </div>

            <div className="contact-actions">
              <a className="btn btn--sm" href={site.phoneHref}>
                <Phone size={14} aria-hidden="true" />
                {copy.common.call}
              </a>
              <a
                className="btn btn--ghost btn--sm"
                href={site.maps.directions}
                target="_blank"
                rel="noreferrer noopener"
              >
                <Navigation size={14} aria-hidden="true" />
                {contact.directionsCta}
              </a>
            </div>

            <MapEmbed />
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}

import { MapPin } from 'lucide-react';
import { site } from '../lib/site';
import { useLocale } from '../lib/i18n';
import { useConsent } from '../lib/consent';

export function MapEmbed() {
  const { copy, locale } = useLocale();
  const { mapsAllowed, allowMaps } = useConsent();

  return (
    <div className="map-card">
      <div className="map-frame">
        {mapsAllowed ? (
          <iframe
            title={copy.contact.mapTitle}
            src={site.maps.embed.replace('&hl=el', `&hl=${locale}`)}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div className="map-consent">
            <MapPin size={26} aria-hidden="true" />
            <p>{copy.contact.mapConsent}</p>
            <button type="button" className="btn btn--sm" onClick={allowMaps}>
              {copy.contact.mapLoad}
            </button>
            <a
              className="text-link"
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noreferrer noopener"
              style={{ fontSize: '0.75rem' }}
            >
              {copy.contact.mapPrivacy}
            </a>
          </div>
        )}
      </div>
      <div className="map-note">
        <span>{copy.contact.mapNote}</span>
        <a className="text-link" href={site.maps.place} target="_blank" rel="noreferrer noopener">
          {copy.common.addressValue}
        </a>
      </div>
    </div>
  );
}

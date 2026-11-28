import { Link } from 'react-router-dom';
import { MessageSquare, Navigation, Phone } from 'lucide-react';
import { site } from '../lib/site';
import { useLocale } from '../lib/i18n';

export function MobileActions() {
  const { copy, href } = useLocale();

  return (
    <div className="mobile-actions">
      <a className="mobile-actions__link mobile-actions__link--primary" href={site.phoneHref}>
        <Phone size={16} aria-hidden="true" />
        {copy.nav.callCta}
      </a>
      <a
        className="mobile-actions__link"
        href={site.maps.directions}
        target="_blank"
        rel="noreferrer noopener"
      >
        <Navigation size={16} aria-hidden="true" />
        {copy.common.directions}
      </a>
      <Link className="mobile-actions__link" to={href('contact')}>
        <MessageSquare size={16} aria-hidden="true" />
        {copy.common.contactLink}
      </Link>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { useConsent } from '../lib/consent';
import { useLocale } from '../lib/i18n';

export function CookieBanner() {
  const { bannerOpen, acceptAll, essentialOnly } = useConsent();
  const { copy, href } = useLocale();

  if (!bannerOpen) return null;

  return (
    <section className="cookie-banner" aria-label={copy.cookieBanner.label}>
      <h2 className="cookie-banner__title">{copy.cookieBanner.title}</h2>
      <p className="cookie-banner__body">{copy.cookieBanner.body}</p>
      <div className="cookie-banner__actions">
        <button type="button" className="btn btn--sm" onClick={acceptAll}>
          {copy.cookieBanner.acceptAll}
        </button>
        <button type="button" className="btn btn--ghost btn--sm" onClick={essentialOnly}>
          {copy.cookieBanner.essentialOnly}
        </button>
        <Link to={href('cookies')} className="cookie-banner__policy">
          {copy.cookieBanner.policy}
        </Link>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { site } from '../lib/site';
import { useLocale } from '../lib/i18n';
import { useConsent } from '../lib/consent';

export function Footer() {
  const { locale, copy, href } = useLocale();
  const { openBanner } = useConsent();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <p className="footer__name">{site.name[locale]}</p>
            <p className="footer__tagline">{copy.footer.tagline}</p>
            <p className="footer__verify">
              {copy.footer.ownerLabel}: {site.owner[locale]}
              <br />
              {copy.footer.location}
              <br />
              {copy.footer.verifiedNote}
            </p>
          </div>

          <div>
            <h2 className="footer__title">{copy.footer.navTitle}</h2>
            <ul className="footer__list">
              <li>
                <Link to={href('story')}>{copy.nav.story}</Link>
              </li>
              <li>
                <Link to={href('method')}>{copy.nav.method}</Link>
              </li>
              <li>
                <Link to={href('faq')}>{copy.nav.faq}</Link>
              </li>
              <li>
                <Link to={href('contact')}>{copy.nav.contact}</Link>
              </li>
            </ul>

            <h2 className="footer__title" style={{ marginTop: '26px' }}>
              {copy.footer.programmesTitle}
            </h2>
            <ul className="footer__list">
              <li>
                <Link to={href('english')}>{copy.nav.english}</Link>
              </li>
              <li>
                <Link to={href('french')}>{copy.nav.french}</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer__title">{copy.footer.contactTitle}</h2>
            <dl className="footer__contact">
              <dt>{copy.common.addressLabel}</dt>
              <dd>
                {site.address.street}
                <br />
                {site.address.postalCode} {locale === 'el' ? site.address.city : site.address.cityEn}
              </dd>
              <dt>{copy.common.phoneLabel}</dt>
              <dd>
                <a href={site.phoneHref}>{site.phoneDisplay}</a>
              </dd>
              <dt>{copy.common.hoursLabel}</dt>
              <dd>
                {copy.footer.hours}
                <br />
                {copy.footer.hoursClosed}
              </dd>
            </dl>

            <h2 className="footer__title" style={{ marginTop: '26px' }}>
              {copy.footer.legalTitle}
            </h2>
            <ul className="footer__list">
              <li>
                <Link to={href('privacy')}>{copy.footer.privacy}</Link>
              </li>
              <li>
                <Link to={href('cookies')}>{copy.footer.cookies}</Link>
              </li>
              <li>
                <button type="button" onClick={openBanner}>
                  {copy.footer.cookieSettings}
                </button>
              </li>
            </ul>

            <h2 className="footer__title" style={{ marginTop: '26px' }}>
              {copy.footer.socialTitle}
            </h2>
            <ul className="footer__list">
              <li>
                <a href={site.social.facebook} target="_blank" rel="noreferrer noopener">
                  {copy.footer.facebook}
                </a>
              </li>
              <li>
                <a href={site.social.instagram} target="_blank" rel="noreferrer noopener">
                  {copy.footer.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="footer-giant" aria-hidden="true">{locale === 'el' ? 'ΑΚΟΝΤΙΔΟΥ' : 'AKONTIDOU'}</p>
        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} {site.name[locale]}. {copy.footer.rights}
          </p>
          <p>{copy.footer.location}</p>
          <div className="footer__bottom-links">
            <Link to={href('privacy')}>{copy.footer.privacy}</Link>
            <Link to={href('cookies')}>{copy.footer.cookies}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';
import { site } from '../lib/site';
import { useLocale } from '../lib/i18n';
import { useConsent } from '../lib/consent';

/* Loopsii footer: sky/mint pixel-dither ground, two pixel figures
   flanking a white start card with crop-mark frame, white strip below. */
export function Footer() {
  const { locale, copy, href } = useLocale();
  const { openBanner } = useConsent();
  const el = locale === 'el';
  return (
    <footer className="lx-footer">
      <div className="lx-footer__dither" aria-hidden="true" />
      <span className="lx-footer__figure lx-footer__figure--a" aria-hidden="true" />
      <span className="lx-footer__figure lx-footer__figure--b" aria-hidden="true" />
      <div className="lx-footer__card">
        <i className="lx-crop lx-crop--tl" aria-hidden="true" /><i className="lx-crop lx-crop--tr" aria-hidden="true" />
        <i className="lx-crop lx-crop--bl" aria-hidden="true" /><i className="lx-crop lx-crop--br" aria-hidden="true" />
        <img className="lx-footer__logo" src="/images/akontidou-logo.jpg" alt="Akontidou School of Foreign Languages" loading="lazy" />
        <h2>{el ? 'Ξεκινήστε από εδώ' : 'Start your journey here'}</h2>
        <p className="lx-hand">{el ? 'Αγγλικά και Γαλλικά, με σωστή καθοδήγηση σε κάθε επίπεδο' : 'One school, two languages, one simple journey'}</p>
        <p className="lx-footer__meta">
          {site.name[locale]} · {copy.footer.ownerLabel}: {site.owner[locale]}<br />
          {copy.common.addressValue} · {copy.footer.hours}
        </p>
        <a className="lx-cta" href={site.phoneHref}>
          <span className="lx-cta__disc" aria-hidden="true">↗</span>
          <span className="lx-cta__pill">{el ? `Καλέστε στο ${site.phoneDisplay}` : `Call ${site.phoneDisplay}`}</span>
        </a>
        <nav className="lx-footer__nav" aria-label={copy.footer.navTitle}>
          <Link to={href('story')}>{copy.nav.story}</Link>
          <Link to={href('english')}>{copy.nav.english}</Link>
          <Link to={href('french')}>{copy.nav.french}</Link>
          <Link to={href('method')}>{copy.nav.method}</Link>
          <Link to={href('faq')}>{copy.nav.faq}</Link>
          <Link to={href('contact')}>{copy.nav.contact}</Link>
        </nav>
      </div>
      <div className="lx-footer__strip">
        <span>
          <a href={site.social.facebook} target="_blank" rel="noreferrer noopener">{copy.footer.facebook}</a>
          <a href={site.social.instagram} target="_blank" rel="noreferrer noopener">{copy.footer.instagram}</a>
        </span>
        <span>© {new Date().getFullYear()} {el ? 'Ακοντίδου' : 'Akontidou'} · {copy.footer.location}</span>
        <span>
          <Link to={href('privacy')}>{copy.footer.privacy}</Link>
          <Link to={href('cookies')}>{copy.footer.cookies}</Link>
          <button type="button" onClick={openBanner}>{copy.footer.cookieSettings}</button>
        </span>
      </div>
      <a
        className="lx-madeby"
        href="https://manolisg.xyz"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={el ? 'Made by MG — manolisg.xyz (ανοίγει σε νέα καρτέλα)' : 'Made by MG — manolisg.xyz (opens in a new tab)'}
      >
        <span className="lx-madeby__paper" aria-hidden="true" />
        <span className="lx-madeby__text">Made by <strong>MG</strong> <span aria-hidden="true">↗</span></span>
      </a>
    </footer>
  );
}

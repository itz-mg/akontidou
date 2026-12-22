import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLocale } from '../lib/i18n';
import { pageKeyForPath, routes, site } from '../lib/site';

/* Loopsii nav: full-width pill at top, shrinks to a centred compact pill
   on scroll, inverts over dark sections ([data-nav-dark]). Mobile:
   logo + call CTA + menu button inside the pill. */
const desktopNav = ['story', 'english', 'french', 'method', 'faq'] as const;
const mobileNav = ['home', 'story', 'english', 'french', 'method', 'faq', 'contact'] as const;

export function Header() {
  const { locale, copy, href } = useLocale();
  const location = useLocation();
  const active = pageKeyForPath(location.pathname);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const darkEl = document.querySelector('[data-nav-dark]');
      if (darkEl) {
        const r = darkEl.getBoundingClientRect();
        setDark(r.top < 70 && r.bottom > 70);
      } else setDark(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = previous; document.removeEventListener('keydown', onKey); };
  }, [menuOpen]);

  const other = locale === 'el' ? 'en' : 'el';
  const currentPageKey = active ?? 'home';

  return (
    <header className={`lx-nav${scrolled ? ' is-shrunk' : ''}${dark ? ' is-dark' : ''}`}>
      <div className="lx-nav__pill">
        <Link to={href('home')} className="lx-nav__brand" aria-label={copy.nav.home}>
          <span className="lx-nav__mark" aria-hidden="true">α</span>
          <span className="lx-nav__word">AKONTIDOU</span>
        </Link>
        <nav className="lx-nav__links" aria-label={copy.nav.menuLabel}>
          {desktopNav.map((key) => (
            <Link key={key} to={href(key)} className="lx-nav__link" aria-current={active === key ? 'page' : undefined}>
              {copy.nav[key]}
            </Link>
          ))}
        </nav>
        <div className="lx-nav__actions">
          <span className="lx-nav__lang">
            <Link to={routes[currentPageKey][locale]} aria-current="true" lang={locale}>{locale === 'el' ? 'ΕΛ' : 'EN'}</Link>
            <i aria-hidden="true">/</i>
            <Link to={routes[currentPageKey][other]} lang={other} hrefLang={other}>{locale === 'el' ? 'EN' : 'ΕΛ'}</Link>
          </span>
          <a className="lx-cta lx-nav__cta" href={site.phoneHref} aria-label={`${copy.common.call}: ${site.phoneDisplay}`}>
            <span className="lx-cta__disc" aria-hidden="true">↗</span>
            <span className="lx-cta__pill">{site.phoneDisplay}</span>
          </a>
          <button type="button" className="lx-nav__burger" aria-expanded={menuOpen} aria-controls="mobile-menu"
            aria-label={menuOpen ? copy.nav.menuClose : copy.nav.menuOpen} onClick={() => setMenuOpen((o) => !o)}>
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && createPortal(
        <div className="lx-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label={copy.nav.menuLabel}>
          <div className="lx-menu__top">
            <span className="lx-nav__brand"><span className="lx-nav__mark" aria-hidden="true">α</span><span className="lx-nav__word">AKONTIDOU</span></span>
            <button type="button" className="lx-nav__burger" onClick={() => setMenuOpen(false)} aria-label={copy.nav.menuClose} ref={closeButtonRef}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <nav className="lx-menu__nav" aria-label={copy.nav.menuLabel}>
            {mobileNav.map((key, index) => (
              <Link key={key} to={href(key)} className="lx-menu__link" aria-current={active === key ? 'page' : undefined}>
                <span>{String(index + 1).padStart(2, '0')}</span>{copy.nav[key]}
              </Link>
            ))}
          </nav>
          <div className="lx-menu__lang">
            <Link to={routes[currentPageKey][locale]} aria-current="true" lang={locale}>{locale === 'el' ? 'Ελληνικά' : 'English'}</Link>
            <span aria-hidden="true">/</span>
            <Link to={routes[currentPageKey][other]} lang={other} hrefLang={other}>{locale === 'el' ? 'English' : 'Ελληνικά'}</Link>
          </div>
          <div className="lx-menu__foot">
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
            <span>{copy.common.hoursValue}</span>
            <span>{copy.common.addressValue}</span>
          </div>
        </div>,
        document.body,
      )}
    </header>
  );
}

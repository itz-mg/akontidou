import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Brand } from './Brand';
import { useLocale } from '../lib/i18n';
import { pageKeyForPath, routes, site } from '../lib/site';

const desktopNav = ['story', 'english', 'french', 'method', 'contact'] as const;
const mobileNav = ['home', 'story', 'english', 'french', 'method', 'faq', 'contact'] as const;

export function Header() {
  const { locale, copy, href } = useLocale();
  const location = useLocation();
  const active = pageKeyForPath(location.pathname);
  const isHome = active === 'home';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const other = locale === 'el' ? 'en' : 'el';
  const currentPageKey = active ?? 'home';

  return (
    <header
      className="site-header"
      data-variant={isHome && !scrolled ? 'overlay' : 'solid'}
    >
      <div className="container header__inner">
        <Brand />

        <nav className="nav" aria-label={copy.nav.menuLabel}>
          {desktopNav.map((key) => (
            <Link
              key={key}
              to={href(key)}
              className="nav__link"
              data-i={String(desktopNav.indexOf(key)+1).padStart(2,'0')}
              aria-current={active === key ? 'page' : undefined}
            >
              {copy.nav[key]}
            </Link>
          ))}
        </nav>

        <div className="header__actions">
          <div className="lang-switch" role="group" aria-label={copy.switchToName}>
            <Link
              to={routes[currentPageKey][locale]}
              className="lang-switch__link"
              aria-current="true"
              lang={locale}
            >
              {locale === 'el' ? 'ΕΛ' : 'EN'}
            </Link>
            <span className="lang-switch__sep" aria-hidden="true">
              /
            </span>
            <Link to={routes[currentPageKey][other]} className="lang-switch__link" lang={other} hrefLang={other}>
              {locale === 'el' ? 'EN' : 'ΕΛ'}
            </Link>
          </div>

          <a className="header__call" href={site.phoneHref} aria-label={`${copy.common.call}: ${site.phoneDisplay}`}>
            {site.phoneDisplay}
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? copy.nav.menuClose : copy.nav.menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen &&
        createPortal(
          <div
            className="mobile-menu"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={copy.nav.menuLabel}
          >
            <div className="mobile-menu__top">
              <Brand />
              <button
                type="button"
                className="menu-toggle"
                onClick={() => setMenuOpen(false)}
                aria-label={copy.nav.menuClose}
                ref={closeButtonRef}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav className="mobile-menu__nav" aria-label={copy.nav.menuLabel}>
              {mobileNav.map((key, index) => (
                <Link
                  key={key}
                  to={href(key)}
                  className="mobile-menu__link"
                  aria-current={active === key ? 'page' : undefined}
                >
                  <span className="mobile-menu__index">{String(index + 1).padStart(2, '0')}</span>
                  {copy.nav[key]}
                </Link>
              ))}
            </nav>

            <div className="mobile-menu__lang">
              <Link
                to={routes[currentPageKey][locale]}
                className="lang-switch__link"
                aria-current="true"
                lang={locale}
              >
                {locale === 'el' ? 'Ελληνικά' : 'English'}
              </Link>
              <span className="lang-switch__sep" aria-hidden="true">
                /
              </span>
              <Link to={routes[currentPageKey][other]} className="lang-switch__link" lang={other} hrefLang={other}>
                {locale === 'el' ? 'English' : 'Ελληνικά'}
              </Link>
            </div>

            <div className="mobile-menu__foot">
              <a href={site.phoneHref} className="btn btn--sm">
                {site.phoneDisplay}
              </a>
              <span>{copy.common.hoursValue}</span>
              <span>{copy.common.addressValue}</span>
            </div>
          </div>,
          document.body,
        )}
    </header>
  );
}

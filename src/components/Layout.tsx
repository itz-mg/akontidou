import { useEffect, useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { MobileActions } from './MobileActions';
import { CookieBanner } from './CookieBanner';
import { MotionFX } from './MotionFX';
import { Preloader } from './Preloader';
import { LocaleProvider, useLocale } from '../lib/i18n';
import type { Locale } from '../lib/site';

function Frame() {
  const { copy } = useLocale();
  const location = useLocation();

  /* Route change = top of new page, instantly. Root cause of "links take
     me to the bottom": html{scroll-behavior:smooth} turned scrollTo(auto)
     into a long smooth scroll, and the still-focused footer/nav link
     (which persists across routes) scroll-anchored the viewport back to
     itself, cancelling it. So: blur, force instant, manual restoration. */
  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    const hash = location.hash;
    if (hash && hash !== '#main') {
      const target = document.querySelector(hash);
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 110;
        window.scrollTo({ top: Math.max(0, y), left: 0, behavior: 'instant' as ScrollBehavior });
        return;
      }
    }
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = prev;
  }, [location.pathname, location.hash, location.key]);

  return (
    <>
      <a className="skip-link" href="#main">
        {copy.skipToContent}
      </a>
      <Preloader />
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
      <MotionFX />
      <Header />
      <main id="main" tabIndex={-1}>
        <div key={location.pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
      <Footer />
      <MobileActions />
      <CookieBanner />
    </>
  );
}

export function LocaleLayout({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = 'ltr';
  }, [locale]);

  return (
    <LocaleProvider locale={locale}>
      <Frame />
    </LocaleProvider>
  );
}

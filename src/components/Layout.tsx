import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { MobileActions } from './MobileActions';
import { CookieBanner } from './CookieBanner';
import { MotionFX } from './MotionFX';
import { LocaleProvider, useLocale } from '../lib/i18n';
import type { Locale } from '../lib/site';

function Frame() {
  const { copy } = useLocale();
  const location = useLocation();

  useEffect(() => {
    if (location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  return (
    <>
      <a className="skip-link" href="#main">
        {copy.skipToContent}
      </a>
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

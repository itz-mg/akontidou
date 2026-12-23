import { renderToString } from 'react-dom/server';
import { Route, Routes, StaticRouter } from 'react-router-dom';
import { ConsentProvider } from './lib/consent';
import { LocaleLayout } from './components/Layout';
import { locales, routeSegment, routes, type Locale, type PageKey } from './lib/site';
import { HomePage } from './pages/HomePage';
import { StoryPage } from './pages/StoryPage';
import { ProgrammePage } from './pages/ProgrammePage';
import { MethodPage } from './pages/MethodPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { LegalPage } from './pages/LegalPage';

export { seoHeadHtml, SITE_BASE_TOKEN } from './lib/seo';

export interface PrerenderRoute {
  pageKey: PageKey;
  locale: Locale;
  path: string;
}

/** Every public route, both locales — the prerender list. */
export const prerenderRoutes: PrerenderRoute[] = (
  Object.keys(routes) as PageKey[]
).flatMap((pageKey) =>
  locales.map((locale) => ({ pageKey, locale, path: routes[pageKey][locale] })),
);

/**
 * Build-time render of one route to an HTML string.
 *
 * This mirrors src/App.tsx but imports pages directly instead of
 * React.lazy, so the output is the real page content rather than the
 * Suspense fallback. The client still mounts with createRoot (not
 * hydrateRoot), so there is no hydration-mismatch risk: the browser
 * replaces this markup with the identical live app, animations and
 * all, while crawlers and no-JS visitors get the full page.
 */
export function render(path: string): string {
  return renderToString(
    <StaticRouter location={path}>
      <ConsentProvider>
        <Routes>
          {locales.map((locale) => (
            <Route key={locale} path={`/${locale}`} element={<LocaleLayout locale={locale} />}>
              <Route index element={<HomePage />} />
              <Route path={routeSegment('story', locale)} element={<StoryPage />} />
              <Route path={routeSegment('english', locale)} element={<ProgrammePage page="english" />} />
              <Route path={routeSegment('french', locale)} element={<ProgrammePage page="french" />} />
              <Route path={routeSegment('method', locale)} element={<MethodPage />} />
              <Route path={routeSegment('contact', locale)} element={<ContactPage />} />
              <Route path={routeSegment('faq', locale)} element={<FaqPage />} />
              <Route path={routeSegment('privacy', locale)} element={<LegalPage page="privacy" />} />
              <Route path={routeSegment('cookies', locale)} element={<LegalPage page="cookies" />} />
            </Route>
          ))}
        </Routes>
      </ConsentProvider>
    </StaticRouter>,
  );
}

import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ConsentProvider } from './lib/consent';
import { LocaleLayout } from './components/Layout';
import { locales, routeSegment } from './lib/site';
import { HomePage } from './pages/HomePage';

/* The home page ships in the main bundle; secondary pages load on demand. */
const StoryPage = lazy(() => import('./pages/StoryPage').then((m) => ({ default: m.StoryPage })));
const ProgrammePage = lazy(() =>
  import('./pages/ProgrammePage').then((m) => ({ default: m.ProgrammePage })),
);
const MethodPage = lazy(() => import('./pages/MethodPage').then((m) => ({ default: m.MethodPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const FaqPage = lazy(() => import('./pages/FaqPage').then((m) => ({ default: m.FaqPage })));
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

export default function App() {
  // Support both the preferred subpath and the domain root. The root route
  // is redirected by Vercel when its routing config is active.
  const basename = window.location.pathname.startsWith('/akontidou') ? '/akontidou' : '/';

  return (
    <BrowserRouter basename={basename}>
      <ConsentProvider>
        <Suspense fallback={<div className="route-loading" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<Navigate to="/el" replace />} />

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
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            ))}

            <Route path="*" element={<Navigate to="/el" replace />} />
          </Routes>
        </Suspense>
      </ConsentProvider>
    </BrowserRouter>
  );
}

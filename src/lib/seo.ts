import { content } from '../content';
import { routes, site, type Locale, type PageKey } from './site';

/**
 * Shared SEO head builder, used identically by:
 *  - the client <Seo> component (updates tags on route change), and
 *  - the build-time prerenderer (scripts/prerender.mjs via entry-server),
 *    so raw HTML already carries the correct tags with no JS execution.
 *
 * `base` is the absolute site base with no trailing slash, e.g.
 * "https://example.gr" on the real domain or
 * "https://hosting.example.org/akontidou" on the subpath deployment.
 * During prerender without SITE_URL/VITE_SITE_URL set, `base` is the
 * SITE_BASE_TOKEN placeholder, which the Express server replaces per
 * request; on a static host, set VITE_SITE_URL at build time instead
 * (see docs/seo-launch.md).
 */
export const SITE_BASE_TOKEN = '__SITE_BASE__';

export const OG_IMAGE_PATH = '/images/og-image.png';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

const ogLocale: Record<Locale, string> = { el: 'el_GR', en: 'en_GB' };

export interface SeoData {
  title: string;
  description: string;
  url: string;
  alternates: Record<'el' | 'en' | 'x-default', string>;
  socialImage: string;
  structuredData: unknown;
}

export function seoData(pageKey: PageKey, locale: Locale, base: string): SeoData {
  const meta = content[locale].meta[pageKey];
  const url = `${base}${routes[pageKey][locale]}`;

  /**
   * The school's structured data deliberately omits aggregateRating and
   * reviews: Google does not allow self-serving review markup on an
   * organisation's own site, so the rating is shown as visible content only.
   */
  const school = {
    '@context': 'https://schema.org',
    '@type': 'LanguageSchool',
    '@id': `${base}/#school`,
    name: site.name.el,
    alternateName: site.name.en,
    url: `${base}/el`,
    telephone: '+302109810888',
    description:
      locale === 'el'
        ? 'Σχολή Ξένων Γλωσσών στο Παλαιό Φάληρο, με τμήματα Αγγλικών και Γαλλικών για παιδιά, εφήβους και ενήλικες.'
        : 'A language school in Palaio Faliro, Athens, teaching English and French.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: locale === 'el' ? site.address.street : site.address.streetEn,
      postalCode: site.address.postalCode,
      addressLocality: locale === 'el' ? site.address.city : site.address.cityEn,
      addressRegion: site.address.region,
      addressCountry: site.address.countryCode,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: site.openingHours.days,
        opens: site.openingHours.opens,
        closes: site.openingHours.closes,
      },
    ],
    knowsLanguage: ['en', 'fr'],
    areaServed: locale === 'el' ? 'Παλαιό Φάληρο' : 'Palaio Faliro',
    sameAs: [site.social.facebook, site.social.instagram],
  };

  const breadcrumbs =
    pageKey === 'home'
      ? null
      : {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: locale === 'el' ? 'Αρχική' : 'Home',
              item: `${base}${routes.home[locale]}`,
            },
            { '@type': 'ListItem', position: 2, name: meta.title, item: url },
          ],
        };

  return {
    title: meta.title,
    description: meta.description,
    url,
    alternates: {
      el: `${base}${routes[pageKey].el}`,
      en: `${base}${routes[pageKey].en}`,
      'x-default': `${base}${routes[pageKey].el}`,
    },
    socialImage: `${base}${OG_IMAGE_PATH}`,
    structuredData: breadcrumbs ? [school, breadcrumbs] : school,
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Full <head> SEO block for one page, as an HTML string (prerender). */
export function seoHeadHtml(pageKey: PageKey, locale: Locale, base: string): string {
  const data = seoData(pageKey, locale, base);
  const title = escapeHtml(data.title);
  const description = escapeHtml(data.description);
  const jsonLd = JSON.stringify(data.structuredData).replace(/</g, '\\u003c');
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="index,follow" />`,
    `<link rel="canonical" href="${escapeHtml(data.url)}" />`,
    `<link rel="alternate" hreflang="el" href="${escapeHtml(data.alternates.el)}" />`,
    `<link rel="alternate" hreflang="en" href="${escapeHtml(data.alternates.en)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(data.alternates['x-default'])}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(site.name[locale])}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${escapeHtml(data.url)}" />`,
    `<meta property="og:locale" content="${ogLocale[locale]}" />`,
    `<meta property="og:locale:alternate" content="${ogLocale[locale === 'el' ? 'en' : 'el']}" />`,
    `<meta property="og:image" content="${escapeHtml(data.socialImage)}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />`,
    `<meta property="og:image:alt" content="Akontidou School of Foreign Languages" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:image" content="${escapeHtml(data.socialImage)}" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<script id="school-structured-data" type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ');
}

/**
 * Absolute base for canonical/OG URLs in the browser.
 * VITE_SITE_URL (the real domain) wins and is used as-is — no subpath is
 * ever appended to it. Otherwise the actual deployment path is used:
 * origin + /akontidou on the subpath hosting, plain origin at root.
 */
export function clientCanonicalBase(): string {
  const configured = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();
  if (configured) return configured.replace(/\/+$/, '');
  if (typeof window === 'undefined') return SITE_BASE_TOKEN; // prerender
  const { origin, pathname } = window.location;
  return pathname === '/akontidou' || pathname.startsWith('/akontidou/')
    ? `${origin}/akontidou`
    : origin;
}

import { useEffect } from 'react';
import { routes, site, type Locale, type PageKey } from '../lib/site';
import { content } from '../content';

const JSON_LD_ID = 'school-structured-data';

function canonicalBase(): string {
  const configured = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();
  if (configured) return configured.replace(/\/+$/, '');
  return `${window.location.origin}/akontidou`;
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', value);
}

function setLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let element = document.head.querySelector<HTMLLinkElement>(selector);
  if (!element) {
    element = document.createElement('link');
    element.rel = rel;
    if (hreflang) element.hreflang = hreflang;
    document.head.appendChild(element);
  }
  element.href = href;
}

const ogLocale: Record<Locale, string> = { el: 'el_GR', en: 'en_GB' };

interface SeoProps {
  pageKey: PageKey;
  locale: Locale;
}

/**
 * Client-side document head management. Every page sets a unique title,
 * description, canonical URL, hreflang alternates and Open Graph data.
 *
 * The school's structured data deliberately omits aggregateRating and reviews:
 * Google does not allow self-serving review markup on an organisation's own
 * site, so the rating is shown as visible content only.
 */
export function Seo({ pageKey, locale }: SeoProps) {
  const copy = content[locale];
  const meta = copy.meta[pageKey];
  const base = canonicalBase();
  const url = `${base}${routes[pageKey][locale]}`;
  const socialImage = `${base}/images/akontidou-logo.jpg`;

  useEffect(() => {
    document.title = meta.title;

    setMeta('name', 'description', meta.description);
    setMeta('name', 'robots', 'index,follow');
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', site.name[locale]);
    setMeta('property', 'og:title', meta.title);
    setMeta('property', 'og:description', meta.description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:locale', ogLocale[locale]);
    setMeta('property', 'og:locale:alternate', ogLocale[locale === 'el' ? 'en' : 'el']);
    setMeta('property', 'og:image', socialImage);
    setMeta('property', 'og:image:width', '967');
    setMeta('property', 'og:image:height', '430');
    setMeta('property', 'og:image:alt', 'Akontidou School of Foreign Languages');
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:image', socialImage);
    setMeta('name', 'twitter:title', meta.title);
    setMeta('name', 'twitter:description', meta.description);

    setLink('canonical', url);
    setLink('alternate', `${base}${routes[pageKey].el}`, 'el');
    setLink('alternate', `${base}${routes[pageKey].en}`, 'en');
    setLink('alternate', `${base}${routes[pageKey].el}`, 'x-default');

    const structuredData = {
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

    let script = document.getElementById(JSON_LD_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = JSON_LD_ID;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(breadcrumbs ? [structuredData, breadcrumbs] : structuredData);
  }, [base, copy.hero.imageAlt, locale, meta.description, meta.title, pageKey, socialImage, url]);

  return null;
}

import { useEffect } from 'react';
import { site, type Locale, type PageKey } from '../lib/site';
import { clientCanonicalBase, OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH, seoData } from '../lib/seo';

const JSON_LD_ID = 'school-structured-data';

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
 * Keeps the document head correct during client-side navigation.
 * The same tags are already present in the prerendered HTML (built by
 * scripts/prerender.mjs from src/lib/seo.ts), so crawlers that do not
 * run JavaScript see them too; this component only refreshes them when
 * the route changes without a page load.
 */
export function Seo({ pageKey, locale }: SeoProps) {
  const base = clientCanonicalBase();
  const data = seoData(pageKey, locale, base);

  useEffect(() => {
    document.title = data.title;

    setMeta('name', 'description', data.description);
    setMeta('name', 'robots', 'index,follow');
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', site.name[locale]);
    setMeta('property', 'og:title', data.title);
    setMeta('property', 'og:description', data.description);
    setMeta('property', 'og:url', data.url);
    setMeta('property', 'og:locale', ogLocale[locale]);
    setMeta('property', 'og:locale:alternate', ogLocale[locale === 'el' ? 'en' : 'el']);
    setMeta('property', 'og:image', data.socialImage);
    setMeta('property', 'og:image:width', String(OG_IMAGE_WIDTH));
    setMeta('property', 'og:image:height', String(OG_IMAGE_HEIGHT));
    setMeta('property', 'og:image:alt', 'Akontidou School of Foreign Languages');
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:image', data.socialImage);
    setMeta('name', 'twitter:title', data.title);
    setMeta('name', 'twitter:description', data.description);

    setLink('canonical', data.url);
    setLink('alternate', data.alternates.el, 'el');
    setLink('alternate', data.alternates.en, 'en');
    setLink('alternate', data.alternates['x-default'], 'x-default');

    let script = document.getElementById(JSON_LD_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = JSON_LD_ID;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data.structuredData);
  }, [data, locale]);

  return null;
}

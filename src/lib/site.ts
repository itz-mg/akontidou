/**
 * Single source of truth for the school's verified business details, route
 * slugs and map links. Nothing here may be invented: every value comes from
 * the brief supplied by the school.
 */

export type Locale = 'el' | 'en';

export type PageKey =
  | 'home'
  | 'story'
  | 'english'
  | 'french'
  | 'method'
  | 'contact'
  | 'faq'
  | 'privacy'
  | 'cookies';

export const locales: Locale[] = ['el', 'en'];

export const defaultLocale: Locale = 'el';

export const site = {
  name: {
    el: 'Σχολή Ξένων Γλωσσών Ακοντίδου',
    en: 'Akontidou School of Foreign Languages',
  },
  shortName: {
    el: 'Ακοντίδου',
    en: 'Akontidou',
  },
  owner: {
    el: 'Έλενα Ακοντίδου',
    en: 'Elena Akontidou',
  },
  phoneDisplay: '210 981 0888',
  phoneIntl: '+30 210 981 0888',
  phoneHref: 'tel:+302109810888',
  address: {
    street: 'Πλειάδων 58',
    postalCode: '175 62',
    city: 'Παλαιό Φάληρο',
    region: 'Αττική',
    country: 'Ελλάδα',
    countryCode: 'GR',
    streetEn: 'Pliadon 58',
    cityEn: 'Palaio Faliro',
    countryEn: 'Greece',
  },
  geo: {
    lat: 37.9302004,
    lng: 23.6997463,
  },
  placeId: 'ChIJdcw4ZYq9oRQR6uqOm8EcnEM',
  rating: {
    value: 4.9,
    count: 17,
    source: 'Google',
  },
  /** Monday–Friday 15:30–21:00, Saturday and Sunday closed. */
  openingHours: {
    opens: '15:30',
    closes: '21:00',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  },
  maps: {
    embed: 'https://www.google.com/maps?q=37.9302004,23.6997463&z=17&hl=el&output=embed',
    place: 'https://www.google.com/maps/search/?api=1&query=37.9302004%2C23.6997463&query_place_id=ChIJdcw4ZYq9oRQR6uqOm8EcnEM',
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=37.9302004%2C23.6997463&destination_place_id=ChIJdcw4ZYq9rRQR6uqOm8EcnEM&travelmode=walking',
  },
  /** Official social profiles, as linked from the school's Instagram profile. */
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=100055680765547',
    instagram: 'https://www.instagram.com/akontidou_school',
  },
} as const;

export const routes: Record<PageKey, Record<Locale, string>> = {
  home: { el: '/el', en: '/en' },
  story: { el: '/el/i-istoria-mas', en: '/en/our-story' },
  english: { el: '/el/agglika', en: '/en/english' },
  french: { el: '/el/gallika', en: '/en/french' },
  method: { el: '/el/i-methodos-mas', en: '/en/our-method' },
  contact: { el: '/el/epikoinonia', en: '/en/contact' },
  faq: { el: '/el/syxnes-erotiseis', en: '/en/faq' },
  privacy: { el: '/el/politiki-aporritou', en: '/en/privacy-policy' },
  cookies: { el: '/el/politiki-cookies', en: '/en/cookie-policy' },
};

/** Route segment used inside the `/:locale` route tree. */
export function routeSegment(page: PageKey, locale: Locale): string {
  const path = routes[page][locale];
  const prefix = `/${locale}`;
  return path === prefix ? '' : path.slice(prefix.length + 1);
}

export function href(page: PageKey, locale: Locale): string {
  return routes[page][locale];
}

/** Which page a pathname belongs to, for the language switcher. */
export function pageKeyForPath(pathname: string): PageKey | null {
  const clean = pathname.replace(/\/+$/, '') || '/';
  for (const [key, byLocale] of Object.entries(routes) as [PageKey, Record<Locale, string>][]) {
    if (byLocale.el === clean || byLocale.en === clean) return key;
  }
  return null;
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'el' ? 'en' : 'el';
}

export function isLocale(value: string | undefined): value is Locale {
  return value === 'el' || value === 'en';
}

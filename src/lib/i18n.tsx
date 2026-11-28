import { createContext, useContext, type ReactNode } from 'react';
import { content, type Content } from '../content';
import { href as buildHref, type Locale, type PageKey } from './site';

interface LocaleValue {
  locale: Locale;
  copy: Content;
  /** Localised href for a page key. */
  href: (page: PageKey) => string;
}

const LocaleContext = createContext<LocaleValue | null>(null);

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const value: LocaleValue = {
    locale,
    copy: content[locale],
    href: (page: PageKey) => buildHref(page, locale),
  };

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleValue {
  const value = useContext(LocaleContext);
  if (!value) throw new Error('useLocale must be used inside LocaleProvider');
  return value;
}

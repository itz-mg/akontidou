import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

type Choice = 'essential' | 'all';

const STORAGE_KEY = 'akontidou-cookie-choice-v1';

interface ConsentValue {
  choice: Choice | null;
  bannerOpen: boolean;
  /** True when the Google Maps embed may be mounted. */
  mapsAllowed: boolean;
  acceptAll: () => void;
  essentialOnly: () => void;
  allowMaps: () => void;
  openBanner: () => void;
}

const ConsentContext = createContext<ConsentValue | null>(null);

function readStoredChoice(): Choice | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === 'all' || stored === 'essential' ? stored : null;
  } catch {
    return null;
  }
}

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [choice, setChoice] = useState<Choice | null>(null);
  const [bannerOpen, setBannerOpen] = useState(false);
  const [mapsSession, setMapsSession] = useState(false);

  useEffect(() => {
    const stored = readStoredChoice();
    setChoice(stored);
    setBannerOpen(stored === null);
  }, []);

  const persist = useCallback((next: Choice) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* Storage can be unavailable in private modes; the choice still applies for this visit. */
    }
    setChoice(next);
    setBannerOpen(false);
  }, []);

  const value = useMemo<ConsentValue>(
    () => ({
      choice,
      bannerOpen,
      mapsAllowed: choice === 'all' || mapsSession,
      acceptAll: () => persist('all'),
      essentialOnly: () => persist('essential'),
      allowMaps: () => setMapsSession(true),
      openBanner: () => setBannerOpen(true),
    }),
    [bannerOpen, choice, mapsSession, persist],
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export function useConsent(): ConsentValue {
  const value = useContext(ConsentContext);
  if (!value) throw new Error('useConsent must be used inside ConsentProvider');
  return value;
}

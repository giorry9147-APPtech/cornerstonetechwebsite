'use client';

import { createContext, useContext, useEffect, useState } from 'react';

/**
 * Lightweight client-side i18n.
 *
 * Usage:
 *   const { lang, setLang, t } = useLang();
 *   <h1>{t('Hello', 'Hallo')}</h1>
 *
 * Storing translations inline at the call site keeps them next to the
 * component that uses them. Persists user choice in localStorage.
 */

const LangContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: (en) => en,
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState('en');
  const [hydrated, setHydrated] = useState(false);

  // Read saved preference once on mount.
  useEffect(() => {
    try {
      const saved = localStorage.getItem('ct-lang');
      if (saved === 'nl' || saved === 'en') setLangState(saved);
    } catch {
      // SSR or storage disabled — stick with default.
    }
    setHydrated(true);
  }, []);

  const setLang = (l) => {
    setLangState(l);
    try {
      localStorage.setItem('ct-lang', l);
    } catch {
      /* ignore */
    }
  };

  // t(en, nl) returns the active language's string. Falls back to en.
  const t = (en, nl) => (lang === 'nl' && nl != null ? nl : en);

  return (
    <LangContext.Provider value={{ lang, setLang, t, hydrated }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

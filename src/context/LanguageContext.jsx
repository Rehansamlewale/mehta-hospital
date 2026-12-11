import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../data/translations';

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: (path) => path,
});

const STORAGE_KEY = 'mehta_hospital_lang';
const SUPPORTED = ['en', 'mr', 'kn'];

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.includes(saved) ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  const setLang = (nextLang) => {
    if (!SUPPORTED.includes(nextLang)) return;
    setLangState(nextLang);
    try {
      localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // ignore storage issues
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (path) => {
    const keys = path.split('.');
    let node = translations[lang];
    for (const k of keys) {
      if (node && typeof node === 'object' && k in node) {
        node = node[k];
      } else {
        node = undefined;
        break;
      }
    }
    if (node !== undefined) return node;

    let fallback = translations.en;
    for (const k of keys) {
      if (fallback && typeof fallback === 'object' && k in fallback) {
        fallback = fallback[k];
      } else {
        return path;
      }
    }
    return fallback;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

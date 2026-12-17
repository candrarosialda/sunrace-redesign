import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Language = 'id' | 'en';

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => (
    window.localStorage.getItem('sunrace-language') === 'en' ? 'en' : 'id'
  ));

  useEffect(() => {
    window.localStorage.setItem('sunrace-language', language);
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider.');
  }
  return context;
}

export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="language-switch" role="group" aria-label={language === 'id' ? 'Pilih bahasa' : 'Select language'}>
      <button type="button" onClick={() => setLanguage('id')} aria-pressed={language === 'id'}>ID</button>
      <button type="button" onClick={() => setLanguage('en')} aria-pressed={language === 'en'}>EN</button>
    </div>
  );
}

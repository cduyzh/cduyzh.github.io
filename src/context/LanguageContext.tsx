import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react';
import type { Language, LocalizedProfile, LocalizedProject, LocalizedUI } from '../types/i18n';
import { zhProfile, zhProjects, zhUI } from '../data/i18n/zh';
import { enProfile, enProjects, enUI } from '../data/i18n/en';

interface LanguageContextType {
  lang: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  profile: LocalizedProfile;
  projects: LocalizedProject[];
  ui: LocalizedUI;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const languagePath = (language: Language) => language === 'en' ? '/en.html' : '/';

export function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'zh';
  return /^\/en(?:\.html|\/)?$/i.test(window.location.pathname) ? 'en' : 'zh';
}

export function LanguageProvider({ children, initialLanguage }: { children: ReactNode; initialLanguage?: Language }) {
  // The document URL owns its language so the rendered HTML, metadata and hydration agree.
  const lang = initialLanguage ?? detectInitialLanguage();
  const setLanguage = useCallback((newLanguage: Language) => {
    if (typeof window !== 'undefined' && newLanguage !== lang) {
      window.location.assign(`${languagePath(newLanguage)}${window.location.hash}`);
    }
  }, [lang]);
  const toggleLanguage = useCallback(() => setLanguage(lang === 'zh' ? 'en' : 'zh'), [lang, setLanguage]);
  const value = useMemo(() => ({
    lang,
    setLanguage,
    toggleLanguage,
    profile: lang === 'zh' ? zhProfile : enProfile,
    projects: lang === 'zh' ? zhProjects : enProjects,
    ui: lang === 'zh' ? zhUI : enUI,
  }), [lang, setLanguage, toggleLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
}

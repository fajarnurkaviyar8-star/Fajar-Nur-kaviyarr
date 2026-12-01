import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type ThemeMode = 'dark' | 'light';
export type LanguageCode = 'id' | 'en';

interface AppSettingsContextValue {
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
}

const AppSettingsContext = createContext<AppSettingsContextValue | undefined>(undefined);

export function AppSettingsProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('fajar_theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'dark';
  });

  const [language, setLanguageState] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem('fajar_lang');
      if (saved === 'id' || saved === 'en') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'id';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('fajar_theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    document.title =
      language === 'id'
        ? 'Portofolio Fajar Nur Kaviyar | Mahasiswa Sistem Informasi UNIKMA'
        : 'Fajar Nur Kaviyar Portfolio | Information Systems Student at UNIKMA';
    try {
      localStorage.setItem('fajar_lang', language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  const setTheme = (mode: ThemeMode) => setThemeState(mode);
  const toggleTheme = () => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const setLanguage = (lang: LanguageCode) => setLanguageState(lang);

  return (
    <AppSettingsContext.Provider value={{ theme, setTheme, toggleTheme, language, setLanguage }}>
      {children}
    </AppSettingsContext.Provider>
  );
}

export function useAppSettings() {
  const ctx = useContext(AppSettingsContext);
  if (!ctx) {
    throw new Error('useAppSettings must be used within AppSettingsProvider');
  }
  return ctx;
}

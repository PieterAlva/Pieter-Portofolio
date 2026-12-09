"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type ThemeMode = "dark" | "light";
export type LanguageCode = "en" | "id";

interface PreferencesContextValue {
  theme: ThemeMode;
  lang: LanguageCode;
  toggleTheme: () => void;
  setLang: (lang: LanguageCode) => void;
  toggleLang: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue>({
  theme: "dark",
  lang: "en",
  toggleTheme: () => {},
  setLang: () => {},
  toggleLang: () => {},
});

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [lang, setLangState] = useState<LanguageCode>("en");

  useEffect(() => {
    const savedTheme = localStorage.getItem("pieter_theme") as ThemeMode | null;
    const savedLang = localStorage.getItem("pieter_lang") as LanguageCode | null;

    const timer = setTimeout(() => {
      if (savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
        document.documentElement.classList.remove("dark", "light");
        document.documentElement.classList.add(savedTheme);
      }
      if (savedLang === "en" || savedLang === "id") {
        setLangState(savedLang);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      localStorage.setItem("pieter_theme", next);
      document.documentElement.classList.remove("dark", "light");
      document.documentElement.classList.add(next);
      return next;
    });
  };

  const setLang = (nextLang: LanguageCode) => {
    setLangState(nextLang);
    localStorage.setItem("pieter_lang", nextLang);
  };

  const toggleLang = () => {
    setLang(lang === "en" ? "id" : "en");
  };

  return (
    <PreferencesContext.Provider
      value={{ theme, lang, toggleTheme, setLang, toggleLang }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}

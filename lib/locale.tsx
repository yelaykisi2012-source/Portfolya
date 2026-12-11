"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { content, type Content, type Locale } from "./content";

type LocaleValue = {
  locale: Locale;
  setLocale: (next: Locale) => void;
  c: Content;
};

const LocaleContext = createContext<LocaleValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("locale");
    if (saved === "en" || saved === "uz") setLocaleState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem("locale", locale);
  }, [locale]);

  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);

  return (
    <LocaleContext.Provider value={{ locale, setLocale, c: content[locale] }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useLocale must be used inside LocaleProvider");
  return value;
}

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { locale, setLocale, c } = useLocale();

  return (
    <div
      role="group"
      aria-label={c.nav.language}
      className={`flex items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.03] p-0.5 ${className}`}
    >
      {(["en", "uz"] as const).map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => setLocale(item)}
          aria-pressed={locale === item}
          className={`rounded-full px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] transition-colors duration-300 ${
            locale === item
              ? "bg-lime text-ink"
              : "text-bone-dim hover:text-bone"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

"use client";

import { createContext, useContext, useState, useCallback } from "react";
import type { Locale, TranslationSet } from "@/lib/i18n";
import { translations } from "@/lib/i18n";

interface LanguageContextValue {
  locale: Locale;
  t: TranslationSet;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

export default function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [locale, setLocale] = useState<Locale>("en");

  const toggleLocale = useCallback(() => {
    setLocale((prev) => (prev === "en" ? "it" : "en"));
  }, []);

  const value: LanguageContextValue = {
    locale,
    t: translations[locale],
    toggleLocale,
  };

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

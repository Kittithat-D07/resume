import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Localized } from "~/data/profile";
import { syncDocumentLang } from "./locale-lang";

export type Locale = "th" | "en";

const STORAGE_KEY = "portfolio-locale";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggle: () => void;
  /** ดึงข้อความตามภาษาปัจจุบัน */
  t: (value: Localized) => string;
  /** ดึงข้อความตามภาษาที่ระบุ (ไม่ตาม context) */
  pick: (value: Localized, locale: Locale) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("th");

  // อ่านค่าที่บันทึกไว้หลัง mount เพื่อไม่ให้เกิด hydration mismatch
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "th" || stored === "en") {
      setLocaleState(stored);
    }
  }, []);

  // ให้ <html lang> ตามภาษาที่เลือก
  useEffect(() => {
    syncDocumentLang(document, locale);
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // localStorage อาจถูกบล็อก — ไม่เป็นไร ยังใช้งานได้ปกติ
    }
  };

  const toggle = () => setLocale(locale === "th" ? "en" : "th");

  const pick = (value: Localized, lang: Locale) => value[lang];

  const t = (value: Localized) => value[locale];

  return (
    <LocaleContext.Provider value={{ locale, setLocale, toggle, t, pick }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used inside <LocaleProvider>");
  }
  return context;
}

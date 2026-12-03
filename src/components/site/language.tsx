import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Bilingual, Language } from "@/lib/site-data";
const LanguageContext = createContext<{
  language: Language;
  setLanguage: (l: Language) => void;
  t: (s: Bilingual) => string;
}>({ language: "bn", setLanguage: () => {}, t: (s) => s.bn });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("bn");
  useEffect(() => {
    const saved = sessionStorage.getItem("bycc-language");
    if (saved === "en") setLanguage("en");
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  const change = (l: Language) => {
    setLanguage(l);
    sessionStorage.setItem("bycc-language", l);
  };
  return (
    <LanguageContext.Provider value={{ language, setLanguage: change, t: (s) => s[language] }}>
      <div data-language={language}>{children}</div>
    </LanguageContext.Provider>
  );
}
export const useLanguage = () => useContext(LanguageContext);

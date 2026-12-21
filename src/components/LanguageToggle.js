"use client";
import { useLang } from "@/hooks/useLang";

export default function LanguageToggle() {
  const { lang, setLang } = useLang();
  return (
    <button onClick={() => setLang(lang === "en" ? "so" : "en")} aria-label="Change language" className="p-2 text-sm font-semibold hover:text-heading">
      {lang === "en" ? "SO" : "EN"}
    </button>
  );
}

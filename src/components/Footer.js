"use client";

import { useLang } from "@/hooks/useLang";
import { ui } from "@/config/ui";
export default function Footer() {
  const { lang } = useLang();
  const t = ui[lang];
  return (
    <footer className="border-t border-line px-5 py-8 text-center text-sm">
      <p>© {new Date().getFullYear()} Tawakal Dahir Isse</p>
      <a href="#home" className="mt-3 inline-block text-button">{t.top} ↑</a>
    </footer>
  );
}

"use client";

import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { useLang } from "@/hooks/useLang";
import { ui } from "@/config/ui";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";

const ids = ["about", "education", "skills", "projects", "certifications", "contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { lang } = useLang();
  const t = ui[lang];

  const item = (i) => (
    <a href={`#${ids[i]}`} onClick={() => setOpen(false)} className="block text-sm hover:text-heading">
      {t.nav[i]}
    </a>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/70 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="text-lg font-bold text-heading">Tawakal</a>

        <div className="ml-auto mr-2 flex items-center md:order-last md:ml-4 md:mr-0">
          <LanguageToggle />
          <ThemeToggle />
        </div>

        <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>

        <ul className={`${open ? "flex" : "hidden"} absolute left-0 top-16 w-full flex-col gap-4 bg-card p-5 md:static md:flex md:w-auto md:flex-row md:items-center md:gap-6 md:bg-transparent md:p-0`}>
          <li>{item(0)}</li>
          <li>{item(1)}</li>
          <li>{item(2)}</li>
          <li className="group relative">
            <span tabIndex={0} className="flex cursor-default items-center gap-1 text-sm group-hover:text-heading">
              {t.work} <ChevronDown size={14} />
            </span>
            <ul className="mt-3 space-y-3 pl-4 md:absolute md:left-0 md:top-full md:mt-0 md:hidden md:min-w-48 md:space-y-2 md:rounded-xl md:border md:border-line md:bg-card md:p-4 md:group-focus-within:block md:group-hover:block">
              <li>{item(3)}</li>
              <li>{item(4)}</li>
            </ul>
          </li>
          <li>{item(5)}</li>
        </ul>
      </nav>
    </header>
  );
}

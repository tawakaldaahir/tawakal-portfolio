"use client";

import { useLang } from "@/hooks/useLang";
import { ui } from "@/config/ui";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import LanguageToggle from "./LanguageToggle";
import ThemeToggle from "./ThemeToggle";

const links = ["About", "Education", "Skills", "Projects", "Certifications", "Contact"];

export default function Navbar() {
  const { lang } = useLang();
  const t = ui[lang];
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="text-lg font-bold text-heading">Tawakal</a>

        <div className="flex items-center ml-auto mr-2 md:order-last md:ml-4 md:mr-0"><LanguageToggle /><ThemeToggle /></div>

        <button
          className="p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

        <ul
          className={`${open ? "flex" : "hidden"} absolute left-0 top-16 w-full flex-col gap-4 bg-card p-5 md:static md:flex md:w-auto md:flex-row md:bg-transparent md:p-0`}
        >
          {links.map((link, i) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-sm hover:text-heading"
              >
                {t.nav[i]}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
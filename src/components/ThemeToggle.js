"use client";

import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  function toggle() {
    const isLight = document.documentElement.classList.toggle("light");
    try {
      localStorage.setItem("theme", isLight ? "light" : "dark");
    } catch {}
  }

  return (
    <button onClick={toggle} aria-label="Toggle theme" className="rounded-lg p-2 hover:text-heading">
      <Sun size={20} className="block [.light_&]:hidden" />
      <Moon size={20} className="hidden [.light_&]:block" />
    </button>
  );
}

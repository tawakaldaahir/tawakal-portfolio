"use client";

import { useLang } from "@/hooks/useLang";
import { ui } from "@/config/ui";
import { categories } from "@/config/skills";

export default function Skills({ skills }) {
  const { lang } = useLang();
  const t = ui[lang];

  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-3xl font-bold text-heading">{t.skills}</h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => {
          const items = skills.filter((s) => s.category === c.key);
          if (!items.length) return null;
          return (
            <div key={c.key} className="card">
              <h3 className="font-semibold text-heading">{c[lang]}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((s) => (
                  <li key={s.id} className="rounded-full border border-line px-3 py-1 text-sm">{s.name}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

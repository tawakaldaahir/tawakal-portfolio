"use client";

import { useLang } from "@/hooks/useLang";
import { ui } from "@/config/ui";
import { skills } from "@/config/skills";

export default function Skills() {
  const { lang } = useLang();
  const t = ui[lang];
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-3xl font-bold text-heading">{t.skills}</h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <div key={group.en} className="rounded-xl bg-card p-5 transition hover:-translate-y-1">
            <h3 className="font-semibold text-heading">{group[lang]}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-full border border-line px-3 py-1 text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

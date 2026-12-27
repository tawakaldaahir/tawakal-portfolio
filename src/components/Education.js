"use client";

import { useLang } from "@/hooks/useLang";
import { content } from "@/config/content";

export default function Education({ profile }) {
  const { lang } = useLang();
  const t = content[lang].education;

  const items = profile?.education?.length
    ? profile.education.map((e) => ({
        year: e.year,
        title: (lang === "so" && e.title_so) || e.title_en,
        place: e.place,
      }))
    : t.items;

  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-3xl font-bold text-heading">{t.title}</h2>
      <ol className="mt-8 space-y-6 border-l border-line pl-6">
        {items.map((item) => (
          <li key={`${item.year}-${item.title}`} className="card">
            <p className="text-sm text-indicator">{item.year}</p>
            <h3 className="mt-1 font-semibold">{item.title}</h3>
            <p className="text-sm opacity-80">{item.place}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

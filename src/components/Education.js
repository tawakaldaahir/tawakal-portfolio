"use client";

import { useLang } from "@/hooks/useLang";
import { content } from "@/config/content";

export default function Education() {
  const { lang } = useLang();
  const t = content[lang].education;

  return (
    <section id="education" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-3xl font-bold text-heading">{t.title}</h2>
      <ol className="mt-8 space-y-6 border-l border-line pl-6">
        {t.items.map((item) => (
          <li key={item.title} className="rounded-xl bg-card p-5">
            <p className="text-sm text-indicator">{item.year}</p>
            <h3 className="mt-1 font-semibold">{item.title}</h3>
            <p className="text-sm opacity-80">{item.place}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

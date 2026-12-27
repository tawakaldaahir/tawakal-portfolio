"use client";

import { useLang } from "@/hooks/useLang";
import Image from "next/image";
import { content } from "@/config/content";

export default function About({ profile }) {
  const { lang } = useLang();
  const t = content[lang].about;
  const pick = (so, en, fallback) => (lang === "so" && so) || en || fallback;

  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-3xl font-bold text-heading">{t.title}</h2>
      <div className="mt-8 grid gap-8 md:grid-cols-[200px_1fr]">
        <Image src="/images/profile.jpg" alt="Tawakal Dahir Isse" width={200} height={200}
          className="aspect-square w-40 rounded-full object-cover object-top md:w-48" />
        <div>
          <p className="max-w-2xl leading-7">{pick(profile?.bio_so, profile?.bio_en, t.bio)}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="card">
              <h3 className="font-semibold text-heading">{t.interestsTitle}</h3>
              <p className="mt-2 text-sm">{pick(profile?.interests_so, profile?.interests_en, t.interests)}</p>
            </div>
            <div className="card">
              <h3 className="font-semibold text-heading">{t.goalTitle}</h3>
              <p className="mt-2 text-sm">{pick(profile?.objective_so, profile?.objective_en, t.goal)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useLang } from "@/hooks/useLang";
import { ui } from "@/config/ui";

const mediaBase = process.env.NEXT_PUBLIC_SUPABASE_URL + "/storage/v1/object/public/portfolio/";

export default function Projects({ projects }) {
  const { lang } = useLang();
  const t = ui[lang];

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-3xl font-bold text-heading">{t.nav[3]}</h2>

      {projects.length === 0 && (
        <p className="mt-6 opacity-70">{lang === "so" ? "Weli mashaariic ma jiraan." : "No projects yet."}</p>
      )}

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.id} className="card flex flex-col">
            {p.project_media?.length > 0 && (
              <div className="-mx-1 mb-4 flex gap-2 overflow-x-auto p-1">
                {p.project_media.map((m) => (
                  <a key={m.storage_path} href={mediaBase + m.storage_path} target="_blank" rel="noopener noreferrer" className="shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={mediaBase + m.storage_path} alt={p.title_en + " screenshot"} loading="lazy" className="h-28 w-44 rounded-lg object-cover" />
                  </a>
                ))}
              </div>
            )}
            <p className="flex items-center gap-2 text-xs">
              <span className={`h-2 w-2 rounded-full ${p.status === "completed" ? "bg-indicator" : "bg-yellow-400"}`} />
              {t.status[p.status]}
            </p>
            <h3 className="mt-3 font-semibold text-heading">
              {(lang === "so" && p.title_so) || p.title_en}
            </h3>
            <p className="mt-3 text-sm leading-6">
              {(lang === "so" && p.description_so) || p.description_en}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.technologies.map((tech) => (
                <li key={tech} className="rounded-full border border-line px-3 py-1 text-xs">{tech}</li>
              ))}
            </ul>
            {p.github_url && (
              <a href={p.github_url} target="_blank" rel="noopener noreferrer" className="mt-4 text-sm text-button underline">
                GitHub
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

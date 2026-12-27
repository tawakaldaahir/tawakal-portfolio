"use client";

import { useLang } from "@/hooks/useLang";
import { ui } from "@/config/ui";

const base = process.env.NEXT_PUBLIC_SUPABASE_URL + "/storage/v1/object/public/portfolio/";
const fmt = (d) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
  });

export default function Certifications({ certificates }) {
  const { lang } = useLang();
  const t = ui[lang];

  return (
    <section id="certifications" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-3xl font-bold text-heading">{t.nav[4]}</h2>

      {certificates.length === 0 && (
        <p className="mt-6 opacity-70">{lang === "so" ? "Weli shahaado ma jirto." : "No certificates yet."}</p>
      )}

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {certificates.map((c) => (
          <article key={c.id} className="card">
            <p className="text-sm text-indicator">{fmt(c.issue_date)}</p>
            <h3 className="mt-2 font-semibold text-heading">{c.name}</h3>
            <p className="mt-1 text-sm">{c.issuer}</p>
            {c.credential_id && <p className="mt-1 text-xs opacity-70">ID: {c.credential_id}</p>}
            {((lang === "so" && c.description_so) || c.description_en) && (
              <p className="mt-3 text-sm leading-6">{(lang === "so" && c.description_so) || c.description_en}</p>
            )}
            <div className="mt-4 flex gap-4 text-sm">
              {c.verification_url && (
                <a href={c.verification_url} target="_blank" rel="noopener noreferrer" className="text-button underline">{t.verify}</a>
              )}
              {c.file_path && (
                <a href={base + c.file_path} target="_blank" rel="noopener noreferrer" className="text-button underline">
                  {lang === "so" ? "Arag shahaadada" : "View certificate"}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

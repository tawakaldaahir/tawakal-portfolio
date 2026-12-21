import { certificates } from "@/config/certificates";

export default function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-3xl font-bold text-heading">Certifications</h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {certificates.map((c) => (
          <article key={c.name} className="rounded-xl bg-card p-5">
            <p className="text-sm text-indicator">{c.date}</p>
            <h3 className="mt-2 font-semibold text-heading">{c.name}</h3>
            <p className="mt-1 text-sm">{c.issuer}</p>
            {c.url && <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm underline">Verify</a>}
          </article>
        ))}
      </div>
    </section>
  );
}

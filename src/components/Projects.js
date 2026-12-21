import { projects } from "@/config/projects";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-3xl font-bold text-heading">Projects</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="flex flex-col rounded-xl bg-card p-5 transition hover:-translate-y-1">
            <p className="flex items-center gap-2 text-xs">
              <span className={`h-2 w-2 rounded-full ${p.status === "Completed" ? "bg-indicator" : "bg-yellow-400"}`} />
              {p.status}
            </p>
            <h3 className="mt-3 font-semibold text-heading">{p.title}</h3>
            <p className="mt-3 text-sm leading-6">{p.description.en}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs">{t}</li>
              ))}
            </ul>
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="mt-4 text-sm text-button underline">
                GitHub
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

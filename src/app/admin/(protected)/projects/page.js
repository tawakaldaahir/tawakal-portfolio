import { createClient } from "@/lib/supabase/server";
import { setPublished, deleteProject } from "./actions";

export default async function ProjectsAdmin() {
  const supabase = await createClient();
  const { data: projects } = await supabase
    .from("projects")
    .select("id, title_en, status, is_published")
    .order("sort_order")
    .order("created_at");

  return (
    <section className="py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-heading">Projects</h1>
        <a href="/admin/projects/new" className="rounded-lg bg-button px-4 py-2 text-sm font-medium text-on-button">
          New project
        </a>
      </div>

      {!projects?.length && <p className="mt-6 opacity-70">No projects yet.</p>}

      <ul className="mt-6 space-y-3">
        {projects?.map((p) => (
          <li key={p.id} className="card flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-semibold">{p.title_en}</p>
              <p className="text-xs opacity-70">
                {p.status} · {p.is_published ? "Published" : "Draft"}
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <a href={`/admin/projects/${p.id}`} className="rounded-lg border border-line px-3 py-1">Edit</a>
              <form action={setPublished}>
                <input type="hidden" name="id" value={p.id} />
                <input type="hidden" name="publish" value={String(!p.is_published)} />
                <button className="rounded-lg border border-line px-3 py-1">
                  {p.is_published ? "Unpublish" : "Publish"}
                </button>
              </form>
              <form action={deleteProject}>
                <input type="hidden" name="id" value={p.id} />
                <button className="rounded-lg border border-red-400/50 px-3 py-1 text-red-400">Delete</button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

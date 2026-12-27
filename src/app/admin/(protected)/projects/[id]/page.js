import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ProjectForm from "../ProjectForm";
import MediaManager from "../MediaManager";

export default async function EditProject({ params }) {
  const { id } = await params;
  let project = null;
  let media = [];

  if (id !== "new") {
    const supabase = await createClient();
    const { data } = await supabase.from("projects").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    project = data;

    const res = await supabase.from("project_media")
      .select("id, storage_path").eq("project_id", id).order("sort_order");
    media = res.data ?? [];
  }

  return (
    <section className="py-8">
      <h1 className="text-3xl font-bold text-heading">{project ? "Edit project" : "New project"}</h1>
      <ProjectForm project={project} />
      {project ? (
        <MediaManager projectId={project.id} media={media} />
      ) : (
        <p className="mt-8 text-sm opacity-70">Save the project first, then you can add screenshots.</p>
      )}
    </section>
  );
}

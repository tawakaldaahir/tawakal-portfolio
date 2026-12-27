import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ProjectForm from "../ProjectForm";

export default async function EditProject({ params }) {
  const { id } = await params;
  let project = null;

  if (id !== "new") {
    const supabase = await createClient();
    const { data } = await supabase.from("projects").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    project = data;
  }

  return (
    <section className="py-8">
      <h1 className="text-3xl font-bold text-heading">{project ? "Edit project" : "New project"}</h1>
      <ProjectForm project={project} />
    </section>
  );
}

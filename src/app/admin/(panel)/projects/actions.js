"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const clean = (formData, key, max) => {
  const v = String(formData.get(key) ?? "").trim();
  return v ? v.slice(0, max) : null;
};

const longFields = [
  "description_en", "description_so", "objectives_en", "objectives_so",
  "implementation_en", "implementation_so", "results_en", "results_so",
];

export async function saveProject(prev, formData) {
  const id = String(formData.get("id") || "");

  const title_en = clean(formData, "title_en", 200);
  if (!title_en) return { error: "English title is required." };

  const github_url = clean(formData, "github_url", 300);
  if (github_url && !/^https:\/\/github\.com\//.test(github_url)) {
    return { error: "GitHub link must start with https://github.com/" };
  }

  const row = {
    title_en,
    title_so: clean(formData, "title_so", 200),
    technologies: String(formData.get("technologies") || "")
      .split(",").map((s) => s.trim().slice(0, 50)).filter(Boolean).slice(0, 20),
    github_url,
    status: formData.get("status") === "completed" ? "completed" : "in_progress",
    is_published: formData.get("is_published") === "on",
    sort_order: Number.parseInt(formData.get("sort_order"), 10) || 0,
  };
  for (const f of longFields) row[f] = clean(formData, f, 4000);

  const supabase = await createClient();
  const { error } = id
    ? await supabase.from("projects").update(row).eq("id", id)
    : await supabase.from("projects").insert(row);
  if (error) return { error: "Could not save. Check your permissions." };

  updateTag("portfolio");
  revalidatePath("/admin/projects");
  redirect("/admin/projects");
}

export async function setPublished(formData) {
  const supabase = await createClient();
  await supabase.from("projects")
    .update({ is_published: formData.get("publish") === "true" })
    .eq("id", String(formData.get("id")));
  updateTag("portfolio");
  revalidatePath("/admin/projects");
}

export async function deleteProject(formData) {
  const supabase = await createClient();
  await supabase.from("projects").delete().eq("id", String(formData.get("id")));
  updateTag("portfolio");
  revalidatePath("/admin/projects");
}

export async function refreshPublic() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) updateTag("portfolio");
}

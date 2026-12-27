"use server";

import { revalidatePath, updateTag } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { categories } from "@/config/skills";

function done() {
  updateTag("portfolio");
  revalidatePath("/admin/skills");
}

export async function addSkill(formData) {
  const category = String(formData.get("category") || "");
  const name = String(formData.get("name") || "").trim().slice(0, 60);
  if (!categories.some((c) => c.key === category) || !name) return;

  const supabase = await createClient();
  await supabase.from("skills").insert({ category, name, is_published: true });
  done();
}

export async function setSkillPublished(formData) {
  const supabase = await createClient();
  await supabase.from("skills")
    .update({ is_published: formData.get("publish") === "true" })
    .eq("id", String(formData.get("id")));
  done();
}

export async function deleteSkill(formData) {
  const supabase = await createClient();
  await supabase.from("skills").delete().eq("id", String(formData.get("id")));
  done();
}

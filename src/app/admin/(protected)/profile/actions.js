"use server";

import { revalidatePath, updateTag } from "next/cache";
import { createClient } from "@/lib/supabase/server";

const clean = (formData, key, max) => {
  const v = String(formData.get(key) ?? "").trim();
  return v ? v.slice(0, max) : null;
};

export async function saveProfile(prev, formData) {
  const full_name = clean(formData, "full_name", 120);
  if (!full_name) return { error: "Full name is required." };

  const row = { full_name, is_published: true };
  for (const k of ["headline_en", "headline_so"]) row[k] = clean(formData, k, 200);
  for (const k of ["interests_en", "interests_so", "objective_en", "objective_so"]) row[k] = clean(formData, k, 500);
  for (const k of ["bio_en", "bio_so"]) row[k] = clean(formData, k, 3000);

  const supabase = await createClient();
  const { data: existing } = await supabase.from("profiles").select("id").limit(1).maybeSingle();

  const { error } = existing
    ? await supabase.from("profiles").update(row).eq("id", existing.id)
    : await supabase.from("profiles").insert(row);
  if (error) return { error: "Could not save. Check your permissions." };

  updateTag("portfolio");
  revalidatePath("/admin/profile");
  return { ok: true };
}

"use server";

import { revalidatePath, updateTag } from "next/cache";
import { createClient } from "@/lib/supabase/server";

const clean = (formData, key, max) => {
  const v = String(formData.get(key) ?? "").trim();
  return v ? v.slice(0, max) : null;
};

function parseEducation(raw) {
  try {
    const arr = JSON.parse(String(raw || "[]"));
    if (!Array.isArray(arr) || arr.length > 20) return null;
    const txt = (v, max) => String(v ?? "").trim().slice(0, max);
    return arr
      .map((e) => ({
        year: txt(e.year, 20),
        title_en: txt(e.title_en, 200),
        title_so: txt(e.title_so, 200),
        place: txt(e.place, 200),
      }))
      .filter((e) => e.year && e.title_en);
  } catch {
    return null;
  }
}

export async function saveProfile(prev, formData) {
  const full_name = clean(formData, "full_name", 120);
  if (!full_name) return { error: "Full name is required." };

  const row = { full_name, is_published: true };
  for (const k of ["headline_en", "headline_so"]) row[k] = clean(formData, k, 200);
  for (const k of ["interests_en", "interests_so", "objective_en", "objective_so"]) row[k] = clean(formData, k, 500);
  for (const k of ["bio_en", "bio_so"]) row[k] = clean(formData, k, 3000);

  const education = parseEducation(formData.get("education"));
  if (!education) return { error: "Education data is invalid." };
  row.education = education;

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

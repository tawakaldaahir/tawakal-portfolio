"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const clean = (formData, key, max) => {
  const v = String(formData.get(key) ?? "").trim();
  return v ? v.slice(0, max) : null;
};

function done() {
  updateTag("portfolio");
  revalidatePath("/admin/certificates");
}

export async function saveCertificate(prev, formData) {
  const id = String(formData.get("id") || "");
  const name = clean(formData, "name", 200);
  const issuer = clean(formData, "issuer", 200);
  const issue_date = clean(formData, "issue_date", 10);

  if (!name || !issuer) return { error: "Name and issuer are required." };
  if (!issue_date || !/^\d{4}-\d{2}-\d{2}$/.test(issue_date)) return { error: "Choose a valid issue date." };

  const verification_url = clean(formData, "verification_url", 500);
  if (verification_url && !/^https:\/\//.test(verification_url)) {
    return { error: "Verification link must start with https://" };
  }

  const row = {
    name, issuer, issue_date, verification_url,
    credential_id: clean(formData, "credential_id", 100),
    description_en: clean(formData, "description_en", 2000),
    description_so: clean(formData, "description_so", 2000),
    is_published: formData.get("is_published") === "on",
  };

  const supabase = await createClient();
  const { error } = id
    ? await supabase.from("certificates").update(row).eq("id", id)
    : await supabase.from("certificates").insert(row);
  if (error) return { error: "Could not save. Check your permissions." };

  done();
  redirect("/admin/certificates");
}

export async function setCertPublished(formData) {
  const supabase = await createClient();
  await supabase.from("certificates")
    .update({ is_published: formData.get("publish") === "true" })
    .eq("id", String(formData.get("id")));
  done();
}

export async function deleteCertificate(formData) {
  const id = String(formData.get("id"));
  const supabase = await createClient();
  const { data } = await supabase.from("certificates").select("file_path").eq("id", id).maybeSingle();
  const { error } = await supabase.from("certificates").delete().eq("id", id);
  if (!error && data?.file_path) await supabase.storage.from("portfolio").remove([data.file_path]);
  done();
}

export async function refreshCerts() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) done();
}

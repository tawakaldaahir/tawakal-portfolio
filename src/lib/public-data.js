import { createClient } from "@supabase/supabase-js";
import { cacheLife, cacheTag } from "next/cache";

export async function getProjects() {
  "use cache";
  cacheTag("portfolio");
  cacheLife("minutes");

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    { auth: { persistSession: false } }
  );

  const { data, error } = await supabase
    .from("projects")
    .select("id, title_en, title_so, description_en, description_so, technologies, github_url, status, project_media(storage_path, sort_order)")
    .eq("is_published", true)
    .order("sort_order")
    .order("created_at")
    .order("sort_order", { referencedTable: "project_media" });

  if (error) throw new Error("Could not load projects");
  return data;
}

export async function getSkills() {
  "use cache";
  cacheTag("portfolio");
  cacheLife("minutes");

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    { auth: { persistSession: false } }
  );

  const { data, error } = await supabase
    .from("skills")
    .select("id, category, name")
    .eq("is_published", true)
    .order("sort_order")
    .order("created_at");

  if (error) throw new Error("Could not load skills");
  return data;
}

export async function getCertificates() {
  "use cache";
  cacheTag("portfolio");
  cacheLife("minutes");

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    { auth: { persistSession: false } }
  );

  const { data, error } = await supabase
    .from("certificates")
    .select("id, name, issuer, issue_date, credential_id, verification_url, file_path, description_en, description_so")
    .eq("is_published", true)
    .order("issue_date", { ascending: false });

  if (error) throw new Error("Could not load certificates");
  return data;
}

export async function getProfile() {
  "use cache";
  cacheTag("portfolio");
  cacheLife("minutes");

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    { auth: { persistSession: false } }
  );

  const { data, error } = await supabase
    .from("profiles")
    .select("headline_en, headline_so, bio_en, bio_so, interests_en, interests_so, objective_en, objective_so, education")
    .eq("is_published", true)
    .limit(1)
    .maybeSingle();

  if (error) throw new Error("Could not load profile");
  return data;
}

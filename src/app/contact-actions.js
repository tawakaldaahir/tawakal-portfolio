"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";

const clean = (formData, key, max) => String(formData.get(key) ?? "").trim().slice(0, max);

export async function submitContact(prev, formData) {
  // Honeypot: bot-ku wuu buuxiyaa, qofka dhabta ahi ma arko
  if (clean(formData, "website", 200)) return { code: "ok" };

  const name = clean(formData, "name", 100);
  const email = clean(formData, "email", 254);
  const message = clean(formData, "message", 2000);

  if (!name || message.length < 5 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { code: "invalid" };
  }

  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const ip_hash = createHash("sha256")
    .update(ip + (process.env.CONTACT_SALT ?? "portfolio"))
    .digest("hex");

  const supabase = await createClient();
  const { error } = await supabase.from("contact_messages").insert({ name, email, message, ip_hash });

  if (error) return { code: error.message?.includes("rate_limited") ? "rate" : "failed" };
  return { code: "ok" };
}

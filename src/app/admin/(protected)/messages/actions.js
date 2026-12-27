"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function setRead(formData) {
  const supabase = await createClient();
  await supabase.from("contact_messages")
    .update({ is_read: formData.get("read") === "true" })
    .eq("id", String(formData.get("id")));
  revalidatePath("/admin/messages");
}

export async function deleteMessage(formData) {
  const supabase = await createClient();
  await supabase.from("contact_messages").delete().eq("id", String(formData.get("id")));
  revalidatePath("/admin/messages");
}

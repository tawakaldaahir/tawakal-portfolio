import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import ProfileForm from "./ProfileForm";

async function ProfileContent() {
  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("*").limit(1).maybeSingle();

  return (
    <section className="py-8">
      <h1 className="text-3xl font-bold text-heading">Profile</h1>
      <ProfileForm profile={data} />
    </section>
  );
}

export default function ProfileAdmin() {
  return (
    <Suspense fallback={<p className="py-8">Loading...</p>}>
      <ProfileContent />
    </Suspense>
  );
}

import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logout } from "../actions";

async function Gate({ children }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: admin } = await supabase
    .from("admins").select("role").eq("user_id", user.id).maybeSingle();

  const logoutForm = (
    <form action={logout}>
      <button className="rounded-lg border border-line px-3 py-1 text-sm hover:text-heading">Logout</button>
    </form>
  );

  if (!admin) {
    return (
      <main className="mx-auto max-w-md px-5 py-20 text-center">
        <p className="mb-4">Access denied.</p>
        {logoutForm}
      </main>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-6">
      <header className="flex items-center justify-between border-b border-line pb-4">
        <p className="font-semibold text-heading">Admin · <span className="text-sm font-normal">{admin.role}</span></p>
        <nav className="flex gap-4 text-sm"><a href="/admin/dashboard">Dashboard</a><a href="/admin/projects">Projects</a><a href="/admin/skills">Skills</a><a href="/admin/certificates">Certificates</a><a href="/admin/profile">Profile</a><a href="/admin/messages">Messages</a></nav>
        {logoutForm}
      </header>
      {children}
    </div>
  );
}

export default function ProtectedLayout({ children }) {
  return (
    <Suspense fallback={<p className="p-8">Loading...</p>}>
      <Gate>{children}</Gate>
    </Suspense>
  );
}

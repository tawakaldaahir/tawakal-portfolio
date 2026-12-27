import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { setCertPublished, deleteCertificate } from "./actions";

async function CertList() {
  const supabase = await createClient();
  const { data: certs } = await supabase
    .from("certificates")
    .select("id, name, issuer, issue_date, is_published, file_path")
    .order("issue_date", { ascending: false });

  return (
    <section className="py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-heading">Certificates</h1>
        <a href="/admin/certificates/new" className="rounded-lg bg-button px-4 py-2 text-sm font-medium text-on-button">New certificate</a>
      </div>

      {!certs?.length && <p className="mt-6 opacity-70">No certificates yet.</p>}

      <ul className="mt-6 space-y-3">
        {certs?.map((c) => (
          <li key={c.id} className="card flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-semibold">{c.name}</p>
              <p className="text-xs opacity-70">
                {c.issuer} · {c.issue_date} · {c.is_published ? "Published" : "Draft"} · {c.file_path ? "File attached" : "No file"}
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <a href={`/admin/certificates/${c.id}`} className="rounded-lg border border-line px-3 py-1">Edit</a>
              <form action={setCertPublished}>
                <input type="hidden" name="id" value={c.id} />
                <input type="hidden" name="publish" value={String(!c.is_published)} />
                <button className="rounded-lg border border-line px-3 py-1">{c.is_published ? "Unpublish" : "Publish"}</button>
              </form>
              <form action={deleteCertificate}>
                <input type="hidden" name="id" value={c.id} />
                <button className="rounded-lg border border-red-400/50 px-3 py-1 text-red-400">Delete</button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function CertificatesAdmin() {
  return (
    <Suspense fallback={<p className="py-8">Loading...</p>}>
      <CertList />
    </Suspense>
  );
}

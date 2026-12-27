import { Suspense } from "react";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import CertForm from "../CertForm";
import CertFile from "../CertFile";

async function EditContent({ params }) {
  const { id } = await params;
  let cert = null;

  if (id !== "new") {
    const supabase = await createClient();
    const { data } = await supabase.from("certificates").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    cert = data;
  }

  return (
    <section className="py-8">
      <h1 className="text-3xl font-bold text-heading">{cert ? "Edit certificate" : "New certificate"}</h1>
      <CertForm cert={cert} />
      {cert ? (
        <CertFile certId={cert.id} filePath={cert.file_path} />
      ) : (
        <p className="mt-8 text-sm opacity-70">Save the certificate first, then you can attach the file.</p>
      )}
    </section>
  );
}

export default function EditCertificate({ params }) {
  return (
    <Suspense fallback={<p className="py-8">Loading...</p>}>
      <EditContent params={params} />
    </Suspense>
  );
}

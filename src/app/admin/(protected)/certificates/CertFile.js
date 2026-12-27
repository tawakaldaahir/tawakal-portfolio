"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { refreshCerts } from "./actions";

const TYPES = { "application/pdf": "pdf", "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const MAX = 5 * 1024 * 1024;
const base = process.env.NEXT_PUBLIC_SUPABASE_URL + "/storage/v1/object/public/portfolio/";

export default function CertFile({ certId, filePath }) {
  const router = useRouter();
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function upload(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;

    const ext = TYPES[file.type];
    if (!ext) return setMsg("Only PDF, JPG, PNG or WebP files are allowed.");
    if (file.size > MAX) return setMsg("Maximum size is 5 MB.");

    setBusy(true);
    setMsg("");
    const supabase = createClient();
    const path = `certificates/${certId}/${crypto.randomUUID()}.${ext}`;

    const { error: upErr } = await supabase.storage.from("portfolio").upload(path, file, { contentType: file.type });
    if (upErr) { setBusy(false); return setMsg("Upload failed."); }

    const { error } = await supabase.from("certificates").update({ file_path: path }).eq("id", certId);
    if (error) {
      await supabase.storage.from("portfolio").remove([path]);
      setBusy(false);
      return setMsg("Could not save the file.");
    }

    if (filePath) await supabase.storage.from("portfolio").remove([filePath]);
    await refreshCerts();
    router.refresh();
    setBusy(false);
  }

  async function remove() {
    if (!confirm("Remove this file?")) return;
    setBusy(true);
    const supabase = createClient();
    const { error } = await supabase.from("certificates").update({ file_path: null }).eq("id", certId);
    if (error) { setBusy(false); return setMsg("Could not remove."); }
    await supabase.storage.from("portfolio").remove([filePath]);
    await refreshCerts();
    router.refresh();
    setBusy(false);
  }

  return (
    <div className="mt-10 border-t border-line pt-6">
      <h2 className="text-xl font-semibold text-heading">Certificate file (PDF or image)</h2>

      {filePath ? (
        <p className="mt-3 text-sm">
          <a href={base + filePath} target="_blank" rel="noopener noreferrer" className="text-button underline">View current file</a>
          <button onClick={remove} disabled={busy} className="ml-4 text-red-400">Remove</button>
        </p>
      ) : (
        <p className="mt-3 text-sm opacity-70">No file yet.</p>
      )}

      <label className="mt-4 inline-block text-sm">
        <span className="rounded-lg bg-button px-4 py-2 font-medium text-on-button">
          {busy ? "Working..." : filePath ? "Replace file" : "Upload file"}
        </span>
        <input type="file" accept="application/pdf,image/jpeg,image/png,image/webp" onChange={upload} disabled={busy} className="sr-only" />
      </label>
      {msg && <p role="alert" className="mt-3 text-sm text-red-400">{msg}</p>}
    </div>
  );
}

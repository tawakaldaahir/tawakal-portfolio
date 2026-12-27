"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { refreshPublic } from "./actions";

const TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const MAX = 5 * 1024 * 1024;
const base = process.env.NEXT_PUBLIC_SUPABASE_URL + "/storage/v1/object/public/portfolio/";

export default function MediaManager({ projectId, media }) {
  const router = useRouter();
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function upload(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;

    const ext = TYPES[file.type];
    if (!ext) return setMsg("Only JPG, PNG or WebP images are allowed.");
    if (file.size > MAX) return setMsg("Maximum size is 5 MB.");

    setBusy(true);
    setMsg("");
    const supabase = createClient();
    const path = `projects/${projectId}/${crypto.randomUUID()}.${ext}`;

    const { error: upErr } = await supabase.storage
      .from("portfolio").upload(path, file, { contentType: file.type });
    if (upErr) { setBusy(false); return setMsg("Upload failed."); }

    const { error } = await supabase.from("project_media")
      .insert({ project_id: projectId, storage_path: path, sort_order: media.length });
    if (error) {
      await supabase.storage.from("portfolio").remove([path]);
      setBusy(false);
      return setMsg("Could not save the image.");
    }

    await refreshPublic();
    router.refresh();
    setBusy(false);
  }

  async function remove(m) {
    if (!confirm("Delete this screenshot?")) return;
    setBusy(true);
    const supabase = createClient();
    const { error } = await supabase.from("project_media").delete().eq("id", m.id);
    if (error) { setBusy(false); return setMsg("Could not delete."); }
    await supabase.storage.from("portfolio").remove([m.storage_path]);
    await refreshPublic();
    router.refresh();
    setBusy(false);
  }

  return (
    <div className="mt-10 border-t border-line pt-6">
      <h2 className="text-xl font-semibold text-heading">Screenshots</h2>

      <ul className="mt-4 flex flex-wrap gap-3">
        {media.map((m) => (
          <li key={m.id} className="card !p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={base + m.storage_path} alt="Project screenshot" className="h-24 w-40 rounded-lg object-cover" />
            <button onClick={() => remove(m)} disabled={busy} className="mt-2 text-xs text-red-400">Delete</button>
          </li>
        ))}
      </ul>

      <label className="mt-4 inline-block text-sm">
        <span className="rounded-lg bg-button px-4 py-2 font-medium text-on-button">
          {busy ? "Working..." : "Upload screenshot"}
        </span>
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} disabled={busy} className="sr-only" />
      </label>
      {msg && <p role="alert" className="mt-3 text-sm text-red-400">{msg}</p>}
    </div>
  );
}

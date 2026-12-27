"use client";

import { useActionState } from "react";
import { saveProject } from "./actions";

const box = "mt-1 w-full rounded-lg border border-line bg-bg px-3 py-2";

const textFields = [
  ["title_en", "Title (EN)"], ["title_so", "Title (SO)"],
];
const areaFields = [
  ["description_en", "Description (EN)"], ["description_so", "Description (SO)"],
  ["objectives_en", "Objectives (EN)"], ["objectives_so", "Objectives (SO)"],
  ["implementation_en", "Implementation (EN)"], ["implementation_so", "Implementation (SO)"],
  ["results_en", "Results (EN)"], ["results_so", "Results (SO)"],
];

export default function ProjectForm({ project }) {
  const [state, action, pending] = useActionState(saveProject, null);
  const p = project ?? {};

  return (
    <form action={action} className="mt-6 space-y-4">
      <input type="hidden" name="id" value={p.id ?? ""} />

      {textFields.map(([name, label]) => (
        <label key={name} className="block text-sm">
          {label}
          <input name={name} defaultValue={p[name] ?? ""} maxLength={200} className={box} />
        </label>
      ))}

      {areaFields.map(([name, label]) => (
        <label key={name} className="block text-sm">
          {label}
          <textarea name={name} defaultValue={p[name] ?? ""} rows={3} maxLength={4000} className={box} />
        </label>
      ))}

      <label className="block text-sm">
        Technologies (comma separated)
        <input name="technologies" defaultValue={(p.technologies ?? []).join(", ")} className={box} />
      </label>

      <label className="block text-sm">
        GitHub link
        <input name="github_url" defaultValue={p.github_url ?? ""} placeholder="https://github.com/..." className={box} />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          Status
          <select name="status" defaultValue={p.status ?? "in_progress"} className={box}>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </label>
        <label className="block text-sm">
          Order (small number first)
          <input name="sort_order" type="number" defaultValue={p.sort_order ?? 0} className={box} />
        </label>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="is_published" defaultChecked={p.is_published ?? false} />
        Published (visible on the public site)
      </label>

      {state?.error && <p role="alert" className="text-sm text-red-400">{state.error}</p>}

      <div className="flex gap-3">
        <button disabled={pending} className="rounded-lg bg-button px-5 py-2 font-medium text-on-button disabled:opacity-60">
          {pending ? "Saving..." : "Save"}
        </button>
        <a href="/admin/projects" className="rounded-lg border border-line px-5 py-2">Cancel</a>
      </div>
    </form>
  );
}

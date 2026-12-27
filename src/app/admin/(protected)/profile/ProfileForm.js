"use client";

import { useState, useActionState } from "react";
import { saveProfile } from "./actions";

const box = "mt-1 w-full rounded-lg border border-line bg-bg px-3 py-2";

const fields = [
  ["headline_en", "Headline (EN)", 1], ["headline_so", "Headline (SO)", 1],
  ["bio_en", "Biography (EN)", 5], ["bio_so", "Biography (SO)", 5],
  ["interests_en", "Career interests (EN)", 2], ["interests_so", "Career interests (SO)", 2],
  ["objective_en", "Objective (EN)", 2], ["objective_so", "Objective (SO)", 2],
];

const emptyRow = { year: "", title_en: "", title_so: "", place: "" };

export default function ProfileForm({ profile }) {
  const [state, action, pending] = useActionState(saveProfile, null);
  const p = profile ?? {};
  const [rows, setRows] = useState(Array.isArray(p.education) ? p.education : []);

  const update = (i, key, value) =>
    setRows((r) => r.map((row, idx) => (idx === i ? { ...row, [key]: value } : row)));
  const remove = (i) => setRows((r) => r.filter((_, idx) => idx !== i));
  const up = (i) =>
    setRows((r) => {
      if (i === 0) return r;
      const copy = [...r];
      [copy[i - 1], copy[i]] = [copy[i], copy[i - 1]];
      return copy;
    });

  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block text-sm">Full name
        <input name="full_name" required maxLength={120} defaultValue={p.full_name ?? ""} className={box} />
      </label>

      {fields.map(([name, label, n]) => (
        <label key={name} className="block text-sm">{label}
          <textarea name={name} rows={n} defaultValue={p[name] ?? ""} className={box} />
        </label>
      ))}

      <div className="border-t border-line pt-6">
        <h2 className="text-xl font-semibold text-heading">Education</h2>
        <input type="hidden" name="education" value={JSON.stringify(rows)} />

        <div className="mt-4 space-y-4">
          {rows.map((row, i) => (
            <div key={i} className="card space-y-3">
              <div className="grid gap-3 sm:grid-cols-[110px_1fr]">
                <label className="text-sm">Year
                  <input value={row.year} onChange={(e) => update(i, "year", e.target.value)} maxLength={20} className={box} />
                </label>
                <label className="text-sm">Place
                  <input value={row.place} onChange={(e) => update(i, "place", e.target.value)} maxLength={200} className={box} />
                </label>
              </div>
              <label className="block text-sm">Title (EN)
                <input value={row.title_en} onChange={(e) => update(i, "title_en", e.target.value)} maxLength={200} className={box} />
              </label>
              <label className="block text-sm">Title (SO)
                <input value={row.title_so} onChange={(e) => update(i, "title_so", e.target.value)} maxLength={200} className={box} />
              </label>
              <div className="flex gap-3 text-sm">
                <button type="button" onClick={() => up(i)} className="rounded-lg border border-line px-3 py-1">Move up</button>
                <button type="button" onClick={() => remove(i)} className="rounded-lg border border-red-400/50 px-3 py-1 text-red-400">Remove</button>
              </div>
            </div>
          ))}
        </div>

        <button type="button" onClick={() => setRows((r) => [...r, { ...emptyRow }])}
          className="mt-4 rounded-lg border border-line px-4 py-2 text-sm">
          Add education item
        </button>
      </div>

      {state?.error && <p role="alert" className="text-sm text-red-400">{state.error}</p>}
      {state?.ok && <p role="status" className="text-sm text-indicator">Saved.</p>}

      <button disabled={pending} className="rounded-lg bg-button px-5 py-2 font-medium text-on-button disabled:opacity-60">
        {pending ? "Saving..." : "Save"}
      </button>
    </form>
  );
}

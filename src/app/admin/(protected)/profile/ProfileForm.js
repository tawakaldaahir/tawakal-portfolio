"use client";

import { useActionState } from "react";
import { saveProfile } from "./actions";

const box = "mt-1 w-full rounded-lg border border-line bg-bg px-3 py-2";

const fields = [
  ["headline_en", "Headline (EN)", 1], ["headline_so", "Headline (SO)", 1],
  ["bio_en", "Biography (EN)", 5], ["bio_so", "Biography (SO)", 5],
  ["interests_en", "Career interests (EN)", 2], ["interests_so", "Career interests (SO)", 2],
  ["objective_en", "Objective (EN)", 2], ["objective_so", "Objective (SO)", 2],
];

export default function ProfileForm({ profile }) {
  const [state, action, pending] = useActionState(saveProfile, null);
  const p = profile ?? {};

  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block text-sm">Full name
        <input name="full_name" required maxLength={120} defaultValue={p.full_name ?? ""} className={box} />
      </label>

      {fields.map(([name, label, rows]) => (
        <label key={name} className="block text-sm">{label}
          <textarea name={name} rows={rows} defaultValue={p[name] ?? ""} className={box} />
        </label>
      ))}

      {state?.error && <p role="alert" className="text-sm text-red-400">{state.error}</p>}
      {state?.ok && <p role="status" className="text-sm text-indicator">Saved.</p>}

      <button disabled={pending} className="rounded-lg bg-button px-5 py-2 font-medium text-on-button disabled:opacity-60">
        {pending ? "Saving..." : "Save"}
      </button>
    </form>
  );
}

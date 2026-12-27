"use client";

import { useActionState } from "react";
import { saveCertificate } from "./actions";

const box = "mt-1 w-full rounded-lg border border-line bg-bg px-3 py-2";

export default function CertForm({ cert }) {
  const [state, action, pending] = useActionState(saveCertificate, null);
  const c = cert ?? {};

  return (
    <form action={action} className="mt-6 space-y-4">
      <input type="hidden" name="id" value={c.id ?? ""} />

      <label className="block text-sm">Certificate name
        <input name="name" required maxLength={200} defaultValue={c.name ?? ""} className={box} />
      </label>
      <label className="block text-sm">Issuing organization
        <input name="issuer" required maxLength={200} defaultValue={c.issuer ?? ""} className={box} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">Issue date
          <input name="issue_date" type="date" required defaultValue={c.issue_date ?? ""} className={box} />
        </label>
        <label className="block text-sm">Credential ID (optional)
          <input name="credential_id" maxLength={100} defaultValue={c.credential_id ?? ""} className={box} />
        </label>
      </div>
      <label className="block text-sm">Verification link (optional)
        <input name="verification_url" placeholder="https://..." defaultValue={c.verification_url ?? ""} className={box} />
      </label>
      <label className="block text-sm">Description (EN)
        <textarea name="description_en" rows={3} maxLength={2000} defaultValue={c.description_en ?? ""} className={box} />
      </label>
      <label className="block text-sm">Description (SO)
        <textarea name="description_so" rows={3} maxLength={2000} defaultValue={c.description_so ?? ""} className={box} />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="is_published" defaultChecked={c.is_published ?? false} />
        Published (visible on the public site)
      </label>

      {state?.error && <p role="alert" className="text-sm text-red-400">{state.error}</p>}

      <div className="flex gap-3">
        <button disabled={pending} className="rounded-lg bg-button px-5 py-2 font-medium text-on-button disabled:opacity-60">
          {pending ? "Saving..." : "Save"}
        </button>
        <a href="/admin/certificates" className="rounded-lg border border-line px-5 py-2">Cancel</a>
      </div>
    </form>
  );
}

"use client";

import { useActionState } from "react";
import { login } from "../actions";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, null);

  return (
    <main className="mx-auto flex min-h-screen max-w-sm items-center px-5">
      <form action={action} className="card w-full space-y-4">
        <h1 className="text-2xl font-bold text-heading">Admin Login</h1>
        <label className="block text-sm">
          Email
          <input name="email" type="email" required autoComplete="email"
            className="mt-1 w-full rounded-lg border border-line bg-bg px-3 py-2" />
        </label>
        <label className="block text-sm">
          Password
          <input name="password" type="password" required autoComplete="current-password"
            className="mt-1 w-full rounded-lg border border-line bg-bg px-3 py-2" />
        </label>
        {state?.error && <p role="alert" className="text-sm text-red-400">{state.error}</p>}
        <button disabled={pending} className="w-full rounded-lg bg-button px-4 py-2 font-medium text-on-button disabled:opacity-50">
          {pending ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </main>
  );
}

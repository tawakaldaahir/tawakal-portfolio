import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { setRead, deleteMessage } from "./actions";

async function Inbox() {
  const supabase = await createClient();
  const { data: messages } = await supabase
    .from("contact_messages")
    .select("id, name, email, message, is_read, created_at")
    .order("created_at", { ascending: false })
    .limit(100);

  return (
    <section className="py-8">
      <h1 className="text-3xl font-bold text-heading">Messages</h1>
      <p className="mt-2 text-sm opacity-70">Only the owner can read messages.</p>

      {!messages?.length && <p className="mt-6 opacity-70">No messages yet.</p>}

      <ul className="mt-6 space-y-3">
        {messages?.map((m) => (
          <li key={m.id} className="card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-semibold">
                {m.name}{" "}
                <a href={`mailto:${m.email}`} className="text-sm font-normal text-button underline">{m.email}</a>
              </p>
              <p className="text-xs opacity-70">
                {new Date(m.created_at).toLocaleString("en-GB", { timeZone: "UTC" })} UTC · {m.is_read ? "Read" : "New"}
              </p>
            </div>
            <p className="mt-3 whitespace-pre-wrap break-words text-sm">{m.message}</p>
            <div className="mt-4 flex gap-2 text-sm">
              <form action={setRead}>
                <input type="hidden" name="id" value={m.id} />
                <input type="hidden" name="read" value={String(!m.is_read)} />
                <button className="rounded-lg border border-line px-3 py-1">{m.is_read ? "Mark unread" : "Mark read"}</button>
              </form>
              <form action={deleteMessage}>
                <input type="hidden" name="id" value={m.id} />
                <button className="rounded-lg border border-red-400/50 px-3 py-1 text-red-400">Delete</button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function MessagesAdmin() {
  return (
    <Suspense fallback={<p className="py-8">Loading...</p>}>
      <Inbox />
    </Suspense>
  );
}

import { createClient } from "@/lib/supabase/server";

async function count(supabase, table) {
  const { count } = await supabase.from(table).select("*", { count: "exact", head: true });
  return count ?? 0;
}

export default async function Dashboard() {
  const supabase = await createClient();
  const stats = [
    ["Projects", await count(supabase, "projects")],
    ["Certificates", await count(supabase, "certificates")],
    ["Skills", await count(supabase, "skills")],
  ];

  return (
    <section className="py-8">
      <h1 className="text-2xl font-bold text-heading">Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map(([label, n]) => (
          <div key={label} className="card">
            <p className="text-sm">{label}</p>
            <p className="mt-2 text-3xl font-bold text-heading">{n}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

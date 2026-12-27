import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { categories } from "@/config/skills";
import { addSkill, setSkillPublished, deleteSkill } from "./actions";

const box = "rounded-lg border border-line bg-bg px-3 py-2 text-sm";

async function SkillsList() {
  const supabase = await createClient();
  const { data: skills } = await supabase
    .from("skills").select("id, category, name, is_published").order("created_at");

  return (
    <section className="py-8">
      <h1 className="text-3xl font-bold text-heading">Skills</h1>

      <form action={addSkill} className="mt-6 flex flex-wrap gap-3">
        <select name="category" className={box}>
          {categories.map((c) => <option key={c.key} value={c.key}>{c.en}</option>)}
        </select>
        <input name="name" required maxLength={60} placeholder="e.g. Wireshark" className={box} />
        <button className="rounded-lg bg-button px-4 py-2 text-sm font-medium text-on-button">Add</button>
      </form>

      {categories.map((c) => {
        const items = skills?.filter((s) => s.category === c.key) ?? [];
        if (!items.length) return null;
        return (
          <div key={c.key} className="mt-8">
            <h2 className="font-semibold text-heading">{c.en}</h2>
            <ul className="mt-3 space-y-2">
              {items.map((s) => (
                <li key={s.id} className="card flex items-center justify-between !py-3">
                  <span>
                    {s.name}
                    <span className="ml-2 text-xs opacity-70">{s.is_published ? "Published" : "Draft"}</span>
                  </span>
                  <div className="flex gap-2 text-sm">
                    <form action={setSkillPublished}>
                      <input type="hidden" name="id" value={s.id} />
                      <input type="hidden" name="publish" value={String(!s.is_published)} />
                      <button className="rounded-lg border border-line px-3 py-1">
                        {s.is_published ? "Unpublish" : "Publish"}
                      </button>
                    </form>
                    <form action={deleteSkill}>
                      <input type="hidden" name="id" value={s.id} />
                      <button className="rounded-lg border border-red-400/50 px-3 py-1 text-red-400">Delete</button>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}

export default function SkillsAdmin() {
  return (
    <Suspense fallback={<p className="py-8">Loading...</p>}>
      <SkillsList />
    </Suspense>
  );
}

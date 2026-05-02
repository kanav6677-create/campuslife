import { getOpportunities } from "@/lib/api";

export default async function AdminPage() {
  const items = await getOpportunities();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-8">
      <h1 className="mb-2 text-2xl font-semibold">Admin Moderation</h1>
      <p className="mb-6 text-sm opacity-80">Approve or edit scraped opportunities before publishing.</p>

      <div className="grid gap-3">
        {items.slice(0, 15).map((item) => (
          <article key={item.id} className="glass-card flex items-center justify-between">
            <div>
              <p className="font-medium">{item.title}</p>
              <p className="text-sm opacity-80">{item.organizer}</p>
            </div>
            <div className="flex gap-2">
              <button className="rounded-xl bg-emerald-500/30 px-3 py-2 text-sm">Approve</button>
              <button className="rounded-xl bg-amber-500/30 px-3 py-2 text-sm">Edit</button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

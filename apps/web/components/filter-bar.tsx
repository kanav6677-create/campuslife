"use client";

import { useRouter, useSearchParams } from "next/navigation";

export const FilterBar = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const update = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!value) params.delete(key);
    else params.set(key, value);
    router.push(`/?${params.toString()}`);
  };

  return (
    <section className="glass-card grid gap-4 md:grid-cols-4">
      <input
        className="rounded-xl border border-white/20 bg-black/10 px-3 py-2 text-sm outline-none"
        placeholder="Search by title or organizer"
        defaultValue={searchParams.get("q") ?? ""}
        onBlur={(e) => update("q", e.target.value)}
      />
      <select
        className="rounded-xl border border-white/20 bg-black/10 px-3 py-2 text-sm outline-none"
        defaultValue={searchParams.get("domain") ?? ""}
        onChange={(e) => update("domain", e.target.value)}
      >
        <option value="">All domains</option>
        <option value="marketing">Marketing</option>
        <option value="finance">Finance</option>
        <option value="tech">Tech</option>
        <option value="consulting">Consulting</option>
      </select>
      <select
        className="rounded-xl border border-white/20 bg-black/10 px-3 py-2 text-sm outline-none"
        defaultValue={searchParams.get("deadline") ?? ""}
        onChange={(e) => update("deadline", e.target.value)}
      >
        <option value="">Any deadline</option>
        <option value="today">Today</option>
        <option value="week">This week</option>
      </select>
      <select
        className="rounded-xl border border-white/20 bg-black/10 px-3 py-2 text-sm outline-none"
        defaultValue={searchParams.get("minScore") ?? ""}
        onChange={(e) => update("minScore", e.target.value)}
      >
        <option value="">Any AI score</option>
        <option value="70">70+</option>
        <option value="80">80+</option>
        <option value="90">90+</option>
      </select>
    </section>
  );
};

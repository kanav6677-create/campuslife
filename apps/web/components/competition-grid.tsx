"use client";

import { Bookmark } from "lucide-react";
import { useMemo, useState } from "react";

export type CompetitionItem = {
  id?: string;
  _id?: string;
  title?: string;
  prize?: string;
};

type Props = {
  competitions: CompetitionItem[];
};

const generateScore = (seed: string) => {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return hash % 101;
};

const scoreStyle = (score: number) => {
  if (score > 70) {
    return "border-emerald-300/50 bg-emerald-500/20 text-emerald-100";
  }
  if (score >= 40) {
    return "border-amber-300/50 bg-amber-500/20 text-amber-100";
  }
  return "border-rose-300/50 bg-rose-500/20 text-rose-100";
};

export const CompetitionGrid = ({ competitions }: Props) => {
  const [savedCompetitionIds, setSavedCompetitionIds] = useState<Set<string>>(new Set());

  const normalized = useMemo(
    () =>
      competitions.map((item, index) => ({
        ...item,
        key: item.id ?? item._id ?? `${item.title ?? "competition"}-${index}`
      })),
    [competitions]
  );

  const toggleSaved = (competitionId: string) => {
    setSavedCompetitionIds((prev) => {
      const next = new Set(prev);
      if (next.has(competitionId)) {
        next.delete(competitionId);
      } else {
        next.add(competitionId);
      }
      return next;
    });
  };

  return (
    <section className="mx-auto grid w-full max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {normalized.map((item) => {
        const isSaved = savedCompetitionIds.has(item.key);
        const worthItScore = generateScore(item.key);

        return (
          <article
            key={item.key}
            className="group relative overflow-hidden rounded-[24px] border border-white/25 bg-gradient-to-br from-[#1f2b52]/60 via-[#1a2342]/65 to-[#151b35]/75 p-5 shadow-[0_14px_40px_rgba(5,8,20,0.45)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-2 hover:scale-[1.015] hover:border-indigo-300/50 hover:shadow-[0_24px_55px_rgba(67,56,202,0.35)]"
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-indigo-300/20 blur-2xl transition duration-300 group-hover:bg-indigo-300/35" />
            <div className="relative flex items-start justify-between gap-3">
              <div className="flex flex-col gap-2">
                <p className="text-xs font-medium uppercase tracking-wider text-indigo-200/90">Competition</p>
                <span
                  className={`w-fit rounded-full border px-2.5 py-1 text-xs font-semibold ${scoreStyle(worthItScore)}`}
                >
                  Worth It: {worthItScore}
                </span>
              </div>
              <button
                type="button"
                aria-label={isSaved ? "Remove bookmark" : "Save bookmark"}
                onClick={() => toggleSaved(item.key)}
                className={`rounded-full border p-2 transition ${
                  isSaved
                    ? "border-amber-300/60 bg-amber-400/20 text-amber-200"
                    : "border-white/25 bg-white/10 text-white/75 hover:bg-white/20"
                }`}
              >
                <Bookmark size={16} fill={isSaved ? "currentColor" : "none"} />
              </button>
            </div>

            <h2 className="mt-3 line-clamp-2 text-xl font-bold text-white/95">{item.title ?? "Untitled"}</h2>
            <div className="relative mt-5 rounded-2xl border border-emerald-300/40 bg-emerald-400/10 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]">
              <p className="text-xs uppercase tracking-wide text-emerald-200/90">Prize</p>
              <p className="mt-1 text-sm font-semibold text-emerald-100">{item.prize ?? "Not specified"}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
};

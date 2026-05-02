"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";

export const FeedEmptyState = () => {
  return (
    <section className="glass-card relative overflow-hidden border-white/25 bg-gradient-to-br from-white/20 via-indigo-500/10 to-cyan-400/10 p-8 text-center">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-8 top-4 h-24 w-24 rounded-full bg-cyan-300/20 blur-xl" />
        <div className="absolute -right-6 bottom-0 h-28 w-28 rounded-full bg-indigo-400/20 blur-xl" />
      </div>

      <div className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/30 bg-white/10">
        <Sparkles className="text-indigo-200" size={32} />
      </div>

      <h2 className="relative text-2xl font-bold text-white/95">No opportunities found yet</h2>
      <p className="relative mx-auto mt-2 max-w-xl text-sm text-white/75">
        Try refreshing the feed or clear filters to explore all active opportunities across competitions,
        internships, and hackathons.
      </p>

      <div className="relative mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
        >
          Refresh
        </button>
        <Link
          href="/"
          className="rounded-xl bg-indigo-500/75 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400/85"
        >
          Explore all
        </Link>
      </div>
    </section>
  );
};

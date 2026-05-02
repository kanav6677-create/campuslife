"use client";

import { OpportunityDTO } from "@coe/shared";
import { motion } from "framer-motion";
import { Bookmark, CheckCircle2, Clock3, ExternalLink, Trophy } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

type Props = {
  item: OpportunityDTO;
};

export const OpportunityCard = ({ item }: Props) => {
  const [bookmarked, setBookmarked] = useState(false);
  const [applied, setApplied] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const toastTimerRef = useRef<number | null>(null);
  const score = Math.max(0, Math.min(100, item.aiInsights?.worthItScore ?? 60));

  const deadlineMeta = useMemo(() => {
    const deadline = new Date(item.deadline);
    const now = Date.now();
    const diffMs = deadline.getTime() - now;
    const oneDay = 24 * 60 * 60 * 1000;
    const threeDays = 3 * oneDay;

    const urgencyLabel =
      diffMs >= 0 && diffMs < oneDay
        ? "🔥 Closing Soon"
        : diffMs >= oneDay && diffMs < threeDays
          ? "⏳ Ending Soon"
          : "Normal";

    const isUrgent = urgencyLabel !== "Normal";
    return {
      label: urgencyLabel,
      isUrgent
    };
  }, [item.deadline]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const onApplyClick = () => {
    setApplied(true);
    setShowToast(true);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setShowToast(false);
    }, 2200);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -3 }}
      className="glass-card group relative flex flex-col gap-4 overflow-hidden border-white/20 bg-gradient-to-br from-white/20 via-white/10 to-indigo-500/10"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300/60 to-transparent" />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-lg font-bold leading-snug text-white/95">{item.title}</h3>
          <p className="mt-1 text-sm text-white/65">{item.organizer}</p>
        </div>
        <button
          type="button"
          aria-label="Bookmark opportunity"
          onClick={() => setBookmarked((prev) => !prev)}
          className={`rounded-full border p-2 transition ${
            bookmarked
              ? "border-amber-300/60 bg-amber-400/20 text-amber-200"
              : "border-white/20 bg-white/10 text-white/70 hover:bg-white/20"
          }`}
        >
          <Bookmark size={16} fill={bookmarked ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-300/35 bg-emerald-400/10 p-3">
          <p className="mb-1 inline-flex items-center gap-1 text-[11px] uppercase tracking-wide text-emerald-200/90">
            <Trophy size={12} />
            Prize
          </p>
          <p className="text-sm font-semibold text-emerald-100">{item.prize ?? "Certificate / merit-based"}</p>
        </div>
        <div
          className={`rounded-xl border p-3 ${
            deadlineMeta.isUrgent
              ? "border-rose-300/55 bg-rose-500/15"
              : "border-sky-200/30 bg-sky-400/10"
          }`}
        >
          <p className="mb-1 inline-flex items-center gap-1 text-[11px] uppercase tracking-wide text-white/80">
            <Clock3 size={12} />
            Deadline
          </p>
          <p className={`text-sm font-semibold ${deadlineMeta.isUrgent ? "text-rose-200" : "text-sky-100"}`}>
            {new Date(item.deadline).toLocaleDateString()} - {deadlineMeta.label}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-indigo-200/35 bg-indigo-400/10 px-2.5 py-1 text-xs font-medium text-indigo-100"
          >
            {tag}
          </span>
        ))}
      </div>

      <div>
        <div className="mb-1 flex items-center justify-between text-xs">
          <span className="font-semibold uppercase tracking-wide text-white/70">Worth It Score</span>
          <span className="rounded-full bg-indigo-400/20 px-2 py-0.5 font-semibold text-indigo-100">{score}/100</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 transition-all duration-500"
            style={{ width: `${score}%` }}
          />
        </div>
      </div>

      <p className="text-sm text-white/80">
        {item.aiInsights?.summary30Sec ??
          "Strong learning opportunity with practical value for campus placements."}
      </p>

      <div className="mt-1 flex items-center justify-between">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
            applied ? "bg-emerald-400/20 text-emerald-200" : "bg-white/10 text-white/70"
          }`}
        >
          <CheckCircle2 size={13} />
          {applied ? "Applied" : "Not Applied"}
        </span>
        <a
          className="inline-flex items-center gap-1 rounded-xl bg-indigo-500/70 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-400/80"
          href={item.registrationLink}
          target="_blank"
          rel="noreferrer"
          onClick={onApplyClick}
        >
          {applied ? "Applied" : "Apply Now"} <ExternalLink size={14} />
        </a>
      </div>

      {showToast ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          className="pointer-events-none absolute bottom-4 right-4 rounded-xl border border-emerald-300/45 bg-emerald-500/20 px-3 py-2 text-sm font-medium text-emerald-100 backdrop-blur-md"
        >
          You're all set 🚀
        </motion.div>
      ) : null}
    </motion.article>
  );
};

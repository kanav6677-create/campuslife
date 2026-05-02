"use client";

import { FormEvent, useState } from "react";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1";

export default function OnboardingPage() {
  const [college, setCollege] = useState("Delhi University");
  const [course, setCourse] = useState("BCom (Hons)");
  const [year, setYear] = useState(2);
  const [interests, setInterests] = useState<string[]>(["finance"]);
  const [message, setMessage] = useState("");

  const toggle = (value: string) => {
    setInterests((prev) => (prev.includes(value) ? prev.filter((i) => i !== value) : [...prev, value]));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const token = localStorage.getItem("coe-access-token");
    const response = await fetch(`${API_BASE}/auth/onboarding`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ college, course, year, interests })
    });
    setMessage(response.ok ? "Profile saved." : "Could not save profile.");
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl items-center px-4">
      <form onSubmit={submit} className="glass-card grid w-full gap-3">
        <h1 className="text-2xl font-semibold">Tell us about you</h1>
        <input
          className="rounded-xl border border-white/20 bg-black/10 px-3 py-2 text-sm outline-none"
          value={college}
          onChange={(e) => setCollege(e.target.value)}
        />
        <input
          className="rounded-xl border border-white/20 bg-black/10 px-3 py-2 text-sm outline-none"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />
        <input
          className="rounded-xl border border-white/20 bg-black/10 px-3 py-2 text-sm outline-none"
          type="number"
          min={1}
          max={6}
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
        />
        <div className="flex flex-wrap gap-2">
          {["marketing", "finance", "tech", "consulting"].map((item) => (
            <button
              key={item}
              type="button"
              className={`rounded-full px-3 py-1 text-sm ${
                interests.includes(item) ? "bg-indigo-500/60" : "bg-white/10"
              }`}
              onClick={() => toggle(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <button className="rounded-xl bg-indigo-500/60 px-3 py-2 text-sm">Complete Onboarding</button>
        {message ? <p className="text-xs opacity-80">{message}</p> : null}
      </form>
    </main>
  );
}

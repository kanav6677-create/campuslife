"use client";

import { FormEvent, useState } from "react";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    if (response.ok) {
      localStorage.setItem("coe-access-token", data.data.accessToken);
      setMessage("Logged in successfully.");
    } else {
      setMessage(data.message ?? "Login failed.");
    }
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center px-4">
      <form className="glass-card flex w-full flex-col gap-3" onSubmit={submit}>
        <h1 className="text-2xl font-semibold">Student Login</h1>
        <input
          className="rounded-xl border border-white/20 bg-black/10 px-3 py-2 text-sm outline-none"
          placeholder="Email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="rounded-xl border border-white/20 bg-black/10 px-3 py-2 text-sm outline-none"
          placeholder="Password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="rounded-xl bg-indigo-500/60 px-3 py-2 text-sm">Login</button>
        <a href={`${API_BASE}/auth/google`} className="text-center text-sm text-indigo-300 hover:underline">
          Continue with Google
        </a>
        {message ? <p className="text-xs opacity-80">{message}</p> : null}
      </form>
    </main>
  );
}

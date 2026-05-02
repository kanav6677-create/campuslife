"use client";

import { useSearchParams } from "next/navigation";

export default function OauthSuccessPage() {
  const params = useSearchParams();
  const accessToken = params.get("accessToken");

  if (accessToken) {
    localStorage.setItem("coe-access-token", accessToken);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-xl items-center justify-center px-4">
      <section className="glass-card text-center">
        <h1 className="text-2xl font-semibold">Login Successful</h1>
        <p className="mt-2 text-sm opacity-80">Your Google session is connected. You can close this tab.</p>
      </section>
    </main>
  );
}

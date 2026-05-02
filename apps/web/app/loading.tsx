export default function Loading() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-4 py-10 md:px-8">
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-white/20 bg-white/10 px-8 py-6 backdrop-blur-xl">
        <span className="h-10 w-10 animate-spin rounded-full border-2 border-indigo-300/30 border-t-indigo-200" />
        <p className="text-sm text-white/80">Loading competitions...</p>
      </div>
    </main>
  );
}

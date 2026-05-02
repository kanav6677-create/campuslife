import { CompetitionGrid, type CompetitionItem } from "@/components/competition-grid";

type FetchCompetitionsResult = {
  competitions: CompetitionItem[];
  error: string | null;
};

const fetchCompetitions = async (): Promise<FetchCompetitionsResult> => {
  try {
    const response = await fetch("http://localhost:5000/competitions", {
      cache: "no-store"
    });

    if (!response.ok) {
      return {
        competitions: [],
        error: "Unable to fetch competitions right now. Please try again."
      };
    }
    const payload = (await response.json()) as
      | CompetitionItem[]
      | {
          data?: CompetitionItem[];
          competitions?: CompetitionItem[];
        };

    if (Array.isArray(payload)) return { competitions: payload, error: null };
    if (Array.isArray(payload.data)) return { competitions: payload.data, error: null };
    if (Array.isArray(payload.competitions)) return { competitions: payload.competitions, error: null };
    return { competitions: [], error: null };
  } catch {
    return {
      competitions: [],
      error: "Unable to connect to the competitions API. Please check if it is running."
    };
  }
};

export default async function Home() {
  const { competitions, error } = await fetchCompetitions();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-4 py-10 md:px-8">
      <header className="mx-auto w-full max-w-4xl rounded-3xl border border-white/25 bg-white/10 p-6 shadow-[0_20px_60px_rgba(10,12,30,0.35)] backdrop-blur-xl">
        <div>
          <h1 className="text-center text-3xl font-bold text-white/95 md:text-4xl">Competitions</h1>
          <p className="mt-2 text-sm text-white/75">Live feed from `http://localhost:5000/competitions`</p>
        </div>
      </header>

      {error ? (
        <section className="mx-auto w-full max-w-3xl rounded-3xl border border-rose-300/35 bg-rose-500/10 p-8 text-center shadow-[0_14px_45px_rgba(120,20,20,0.2)] backdrop-blur-xl">
          <p className="text-lg font-semibold text-rose-100">Something went wrong</p>
          <p className="mt-2 text-sm text-rose-100/80">{error}</p>
        </section>
      ) : competitions.length === 0 ? (
        <section className="rounded-3xl border border-white/20 bg-white/10 p-8 text-center backdrop-blur-xl">
          <p className="text-lg font-semibold text-white/90">No competitions available right now.</p>
          <p className="mt-2 text-sm text-white/70">Make sure the backend is running on port 5000.</p>
        </section>
      ) : (
        <CompetitionGrid competitions={competitions} />
      )}
    </main>
  );
}

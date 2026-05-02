import { OpportunityDTO } from "@coe/shared";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1";

type ApiResponse<T> = {
  success: boolean;
  data: T;
};

export const getOpportunities = async (query = "") => {
  const response = await fetch(`${API_BASE}/opportunities${query}`, { cache: "no-store" });
  if (!response.ok) return [];
  const data = (await response.json()) as ApiResponse<OpportunityDTO[]>;
  return data.data ?? [];
};

export const getTrending = async () => getOpportunities("/trending");

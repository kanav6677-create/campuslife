import { ScrapedOpportunity } from "./types";

const API_BASE = process.env.API_BASE_URL ?? "http://localhost:4000/api/v1";

export const pushOpportunity = async (payload: ScrapedOpportunity) => {
  const response = await fetch(`${API_BASE}/opportunities/ingest`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Ingest failed: ${response.status} ${errorText}`);
  }
};

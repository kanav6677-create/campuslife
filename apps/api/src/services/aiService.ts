import { OpportunityAIInsights } from "@coe/shared";
import { env } from "../config/env";

const fallbackInsights = (description = ""): OpportunityAIInsights => ({
  worthItScore: 65,
  difficulty: "medium",
  estimatedHours: 12,
  resumeValue: 70,
  summaryBullets: [
    "Good for building practical exposure in a focused domain.",
    "Can be completed with moderate weekly effort.",
    "Useful to showcase initiative on resume and LinkedIn."
  ],
  summary30Sec: description.slice(0, 240) || "Practical opportunity with clear skill-building and resume upside."
});

export const generateOpportunityInsights = async (
  title: string,
  description: string
): Promise<OpportunityAIInsights> => {
  if (!env.OPENAI_API_KEY) {
    return fallbackInsights(description);
  }

  const prompt = `You are evaluating a student opportunity in India.
Title: ${title}
Description: ${description}

Return strict JSON with keys:
worthItScore (0-100),
difficulty (easy|medium|hard),
estimatedHours (number),
resumeValue (0-100),
summaryBullets (exactly 3 short bullets),
summary30Sec (max 55 words).`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "Return valid JSON only." },
        { role: "user", content: prompt }
      ]
    })
  });

  if (!response.ok) {
    return fallbackInsights(description);
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };

  const raw = data.choices?.[0]?.message?.content;
  if (!raw) return fallbackInsights(description);

  try {
    return JSON.parse(raw) as OpportunityAIInsights;
  } catch {
    return fallbackInsights(description);
  }
};

export const summarizeReviews = async (reviews: string[]): Promise<string> => {
  if (!reviews.length) return "Not enough reviews yet.";
  if (!env.OPENAI_API_KEY) return "Students report this is useful for resumes but needs disciplined effort.";

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      temperature: 0.2,
      messages: [
        { role: "system", content: "Summarize student reviews into one concise insight sentence." },
        { role: "user", content: reviews.join("\n") }
      ]
    })
  });

  if (!response.ok) return "Students found this useful, but time requirements vary by preparation level.";
  const data = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> };
  return data.choices?.[0]?.message?.content ?? "Students found this useful, but time requirements vary by preparation level.";
};

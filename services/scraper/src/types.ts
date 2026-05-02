export type ScrapedOpportunity = {
  title: string;
  organizer: string;
  description?: string;
  deadline: string;
  prize?: string;
  eligibility?: string;
  registrationLink: string;
  tags: Array<"marketing" | "finance" | "tech" | "consulting" | "general">;
  type: "internship" | "competition" | "hackathon" | "fellowship" | "job";
  source: string;
  sourceUrl: string;
};

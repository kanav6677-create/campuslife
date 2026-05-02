export type OpportunityDomain = "marketing" | "finance" | "tech" | "consulting" | "general";
export type OpportunityType = "internship" | "competition" | "hackathon" | "fellowship" | "job";
export type DifficultyLevel = "easy" | "medium" | "hard";

export interface OpportunityAIInsights {
  worthItScore: number;
  difficulty: DifficultyLevel;
  estimatedHours: number;
  resumeValue: number;
  summaryBullets: string[];
  summary30Sec: string;
}

export interface OpportunityDTO {
  id: string;
  title: string;
  organizer: string;
  deadline: string;
  prize?: string;
  eligibility?: string;
  registrationLink: string;
  tags: OpportunityDomain[];
  type: OpportunityType;
  source: string;
  sourceUrl: string;
  aiInsights?: OpportunityAIInsights;
}

export interface StudentProfileDTO {
  college: string;
  course: string;
  year: number;
  interests: OpportunityDomain[];
}

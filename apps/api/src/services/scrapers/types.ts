export type ScrapedCompetition = {
  title: string;
  organizer: string;
  description: string;
  deadline: string;
  prize: string;
  registrationLink: string;
  difficulty: "easy" | "medium" | "hard";
  tags: Array<"marketing" | "finance" | "tech">;
  source: string;
  sourceUrl: string;
};

export interface CompetitionScraper {
  sourceName: string;
  scrapeCompetitions(): Promise<ScrapedCompetition[]>;
}

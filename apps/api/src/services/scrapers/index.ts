import { PlaceholderCompetitionScraper } from "./placeholderCompetitionScraper";
import { CompetitionScraper, ScrapedCompetition } from "./types";

export type ScraperRegistry = {
  competitionScrapers: CompetitionScraper[];
};

export const scraperRegistry: ScraperRegistry = {
  competitionScrapers: [new PlaceholderCompetitionScraper()]
};

export const runCompetitionScrapers = async (): Promise<ScrapedCompetition[]> => {
  const results = await Promise.all(
    scraperRegistry.competitionScrapers.map((scraper) => scraper.scrapeCompetitions())
  );
  return results.flat();
};

export type { CompetitionScraper, ScrapedCompetition };

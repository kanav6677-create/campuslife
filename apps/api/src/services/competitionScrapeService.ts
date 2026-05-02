import { runCompetitionScrapers } from "./scrapers";

export const previewScrapedCompetitions = async () => {
  // Central orchestration layer for future queue/cron based scraping flows.
  const scraped = await runCompetitionScrapers();
  return scraped.map((item, index) => ({
    id: `scraped-preview-${index + 1}`,
    ...item
  }));
};

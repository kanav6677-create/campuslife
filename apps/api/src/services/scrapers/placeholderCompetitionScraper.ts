import { CompetitionScraper, ScrapedCompetition } from "./types";

export class PlaceholderCompetitionScraper implements CompetitionScraper {
  sourceName = "placeholder-source";

  async scrapeCompetitions(): Promise<ScrapedCompetition[]> {
    // Placeholder implementation for future real scraping integrations.
    // Swap this with source-specific crawlers (Unstop, company pages, etc.).
    return [
      {
        title: "Sample Campus Innovation Challenge",
        organizer: "Campus Opportunities Engine",
        description: "Placeholder competition record from scraper service.",
        deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        prize: "INR 25,000",
        registrationLink: "https://example.com/register",
        difficulty: "medium",
        tags: ["tech"],
        source: this.sourceName,
        sourceUrl: "https://example.com/competition"
      }
    ];
  }
}

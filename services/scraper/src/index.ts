import cron from "node-cron";
import dotenv from "dotenv";
import { pushOpportunity } from "./http";
import { scrapeCompanyCareers } from "./sources/companyPages";
import { scrapePublicCompetitionPages } from "./sources/publicCompetitions";
import { scrapeUnstopPublic } from "./sources/unstop";

dotenv.config();

const runPipeline = async () => {
  console.log("Starting scrape pipeline...");
  const [unstop, careers, publicPages] = await Promise.all([
    scrapeUnstopPublic(),
    scrapeCompanyCareers(),
    scrapePublicCompetitionPages()
  ]);
  const merged = [...unstop, ...careers, ...publicPages];

  for (const item of merged) {
    try {
      await pushOpportunity(item);
    } catch (error) {
      console.error(`Failed ingest for ${item.sourceUrl}`, error);
    }
  }

  console.log(`Pipeline complete. Processed ${merged.length} opportunities.`);
};

void runPipeline();

// Every 4 hours
cron.schedule("0 */4 * * *", () => {
  void runPipeline();
});

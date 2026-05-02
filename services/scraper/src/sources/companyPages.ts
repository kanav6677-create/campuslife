import puppeteer from "puppeteer";
import { ScrapedOpportunity } from "../types";

const targets = [
  { name: "Google Careers", url: "https://careers.google.com/jobs/results/" },
  { name: "Microsoft Careers", url: "https://jobs.careers.microsoft.com/global/en/search" }
];

export const scrapeCompanyCareers = async (): Promise<ScrapedOpportunity[]> => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  const results: ScrapedOpportunity[] = [];
  try {
    for (const target of targets) {
      await page.goto(target.url, { waitUntil: "domcontentloaded" });
      const url = page.url();
      results.push({
        title: `${target.name} student/intern opportunities`,
        organizer: target.name,
        description: "Public listing page for internships and early career opportunities.",
        deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        registrationLink: url,
        eligibility: "Open to undergraduate students (role dependent).",
        tags: ["tech", "general"],
        type: "internship",
        source: "company-careers",
        sourceUrl: url
      });
    }
    return results;
  } finally {
    await browser.close();
  }
};

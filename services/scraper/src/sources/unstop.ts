import puppeteer from "puppeteer";
import { ScrapedOpportunity } from "../types";

export const scrapeUnstopPublic = async (): Promise<ScrapedOpportunity[]> => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  try {
    // Always validate robots.txt and terms before enabling production scraping.
    await page.goto("https://unstop.com/hackathons", { waitUntil: "domcontentloaded" });
    const items = await page.$$eval("a", (anchors) =>
      anchors
        .filter((a) => a.href.includes("/hackathons/"))
        .slice(0, 15)
        .map((a) => ({
          title: a.textContent?.trim() || "Unstop Opportunity",
          sourceUrl: a.href
        }))
    );

    return items.map((item) => ({
      title: item.title,
      organizer: "Unstop",
      description: "Discovered from Unstop public listing.",
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      registrationLink: item.sourceUrl,
      tags: ["tech"],
      type: "hackathon",
      source: "unstop",
      sourceUrl: item.sourceUrl
    }));
  } finally {
    await browser.close();
  }
};

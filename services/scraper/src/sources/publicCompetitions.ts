import { ScrapedOpportunity } from "../types";

// Seed list for legal/public pages where scraping is allowed.
const curatedPublicPages: Array<{
  title: string;
  organizer: string;
  url: string;
  tags: ScrapedOpportunity["tags"];
  type: ScrapedOpportunity["type"];
}> = [
  {
    title: "IIT Delhi Innovation Challenge",
    organizer: "IIT Delhi",
    url: "https://home.iitd.ac.in/",
    tags: ["tech", "consulting"],
    type: "competition"
  },
  {
    title: "NITI Aayog Student Initiatives",
    organizer: "NITI Aayog",
    url: "https://www.niti.gov.in/",
    tags: ["consulting", "general"],
    type: "fellowship"
  }
];

export const scrapePublicCompetitionPages = async (): Promise<ScrapedOpportunity[]> => {
  return curatedPublicPages.map((item) => ({
    title: item.title,
    organizer: item.organizer,
    description: "Public information page discovered from an allowed source.",
    deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    registrationLink: item.url,
    tags: item.tags,
    type: item.type,
    source: "public-pages",
    sourceUrl: item.url
  }));
};

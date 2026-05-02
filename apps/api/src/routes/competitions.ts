import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { previewScrapedCompetitions } from "../services/competitionScrapeService";
import { searchOpportunities } from "../services/opportunityService";

export const competitionsRouter = Router();

const sampleCompetitions = [
  {
    id: "sample-1",
    title: "Delhi Startup Pitch Challenge",
    prize: "INR 1,00,000 + incubation support",
    description: "Pitch your startup idea to a panel of founders and investors from Delhi NCR.",
    deadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    difficulty: "medium"
  },
  {
    id: "sample-2",
    title: "Campus Marketing League",
    prize: "INR 50,000 + internship opportunities",
    description: "Build and execute a real campaign strategy for a consumer brand.",
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    difficulty: "easy"
  },
  {
    id: "sample-3",
    title: "FinQuest Case Competition",
    prize: "INR 75,000 + PPO interviews",
    description: "Solve a finance growth case and present recommendations to industry mentors.",
    deadline: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000).toISOString(),
    difficulty: "hard"
  },
  {
    id: "sample-4",
    title: "Hack Gurgaon 24",
    prize: "INR 2,00,000 + cloud credits",
    description: "A 24-hour hackathon focused on AI, productivity and campus tech tools.",
    deadline: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000).toISOString(),
    difficulty: "medium"
  },
  {
    id: "sample-5",
    title: "Consulting Sprint India",
    prize: "INR 60,000 + mentorship with consultants",
    description: "Analyze a business scaling challenge and present a client-ready strategy deck.",
    deadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
    difficulty: "medium"
  }
] as const;

const serializeCompetition = (item: any) => ({
  id: item._id?.toString() ?? item.id,
  title: item.title ?? "Untitled Competition",
  prize: item.prize ?? "Not specified",
  description: item.description ?? "Detailed description will be updated soon.",
  deadline: new Date(item.deadline ?? Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  difficulty: item.aiInsights?.difficulty ?? item.difficulty ?? "medium"
});

competitionsRouter.get(
  "/",
  asyncHandler(async (req, res) => {
    const data = await searchOpportunities({
      q: req.query.q as string | undefined,
      domain: req.query.domain as string | undefined,
      deadline: req.query.deadline as "today" | "week" | undefined,
      minScore: req.query.minScore ? Number(req.query.minScore) : undefined,
      collegeEligibility: req.query.college as string | undefined,
      minPrize: req.query.minPrize ? Number(req.query.minPrize) : undefined,
      types: ["competition", "hackathon"]
    });

    const competitions = data.map(serializeCompetition);
    const missingCount = Math.max(0, 5 - competitions.length);
    const padded = [...competitions, ...sampleCompetitions.slice(0, missingCount)];

    res.json({
      success: true,
      data: padded
    });
  })
);

competitionsRouter.get(
  "/scrape/preview",
  asyncHandler(async (_req, res) => {
    const scraped = await previewScrapedCompetitions();
    res.json({
      success: true,
      data: scraped
    });
  })
);

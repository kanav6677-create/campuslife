import { FilterQuery } from "mongoose";
import { OpportunityModel } from "../models/Opportunity";

type SearchFilters = {
  q?: string;
  domain?: string;
  deadline?: "today" | "week";
  minScore?: number;
  collegeEligibility?: string;
  minPrize?: number;
  types?: Array<"internship" | "competition" | "hackathon" | "fellowship" | "job">;
};

const getUrgencyBucket = (deadlineInput: Date | string) => {
  const now = Date.now();
  const deadlineMs = new Date(deadlineInput).getTime();
  const diffMs = deadlineMs - now;
  const oneDay = 24 * 60 * 60 * 1000;
  const threeDays = 3 * oneDay;

  if (diffMs >= 0 && diffMs < oneDay) return 0;
  if (diffMs >= oneDay && diffMs < threeDays) return 1;
  if (diffMs >= threeDays) return 2;
  return 3;
};

export const searchOpportunities = async (filters: SearchFilters) => {
  const query: FilterQuery<typeof OpportunityModel> = { isApproved: true };

  if (filters.q) {
    query.$text = { $search: filters.q };
  }
  if (filters.domain) {
    query.tags = filters.domain;
  }
  if (filters.deadline) {
    const now = new Date();
    const upper = new Date(now);
    upper.setDate(upper.getDate() + (filters.deadline === "today" ? 1 : 7));
    query.deadline = { $gte: now, $lte: upper };
  }
  if (filters.minScore) {
    query["aiInsights.worthItScore"] = { $gte: filters.minScore };
  }
  if (filters.collegeEligibility) {
    query.eligibility = { $regex: filters.collegeEligibility, $options: "i" };
  }
  if (filters.minPrize) {
    query.prize = { $regex: `${filters.minPrize}|[1-9][0-9]{4,}`, $options: "i" };
  }
  if (filters.types?.length) {
    query.type = { $in: filters.types };
  }

  const rows = await OpportunityModel.find(query)
    .sort({ deadline: 1, "aiInsights.worthItScore": -1 })
    .limit(100)
    .lean();

  return rows.sort((a, b) => {
    const urgencyDelta = getUrgencyBucket(a.deadline) - getUrgencyBucket(b.deadline);
    if (urgencyDelta !== 0) return urgencyDelta;

    const deadlineDelta = new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    if (deadlineDelta !== 0) return deadlineDelta;

    return (b.aiInsights?.worthItScore ?? 0) - (a.aiInsights?.worthItScore ?? 0);
  });
};

export const getTrendingByCollege = async (college: string) => {
  return OpportunityModel.find({
    isApproved: true,
    deadline: { $gte: new Date() },
    $or: [{ eligibility: { $regex: college, $options: "i" } }, { tags: { $in: ["general"] } }]
  })
    .sort({ engagementScore: -1, deadline: 1 })
    .limit(20)
    .lean();
};

export const getPersonalizedFeed = async (interests: string[], college?: string) => {
  return OpportunityModel.find({
    isApproved: true,
    deadline: { $gte: new Date() },
    tags: { $in: interests.length ? interests : ["general"] },
    ...(college ? { eligibility: { $regex: college, $options: "i" } } : {})
  })
    .sort({ "aiInsights.worthItScore": -1, deadline: 1 })
    .limit(30)
    .lean();
};

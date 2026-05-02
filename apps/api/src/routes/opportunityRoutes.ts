import { Router } from "express";
import mongoose from "mongoose";
import { ensureCacheConnected, getCacheClient } from "../config/cache";
import { requireAuth } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { ApplicationModel } from "../models/Application";
import { BookmarkModel } from "../models/Bookmark";
import { OpportunityModel } from "../models/Opportunity";
import { ReviewModel } from "../models/Review";
import { generateOpportunityInsights, summarizeReviews } from "../services/aiService";
import { normalizeOpportunityPayload } from "../services/opportunityNormalizationService";
import {
  getPersonalizedFeed,
  getTrendingByCollege,
  searchOpportunities
} from "../services/opportunityService";
import { asyncHandler } from "../utils/asyncHandler";
import { AppError } from "../utils/appError";
import { applicationSchema, reviewSchema } from "../validators/opportunity";
import { serializeOpportunity } from "./serializers/opportunitySerializer";

export const opportunityRouter = Router();
const cache = getCacheClient();

opportunityRouter.get(
  "/",
  asyncHandler(async (req, res) => {
    const key = `opportunities:${JSON.stringify(req.query)}`;
    await ensureCacheConnected();
    const cached = await cache.get(key).catch(() => null);
    if (cached) {
      return res.json({ success: true, data: JSON.parse(cached), cached: true });
    }

    const opportunities = await searchOpportunities({
      q: req.query.q as string | undefined,
      domain: req.query.domain as string | undefined,
      deadline: req.query.deadline as "today" | "week" | undefined,
      minScore: req.query.minScore ? Number(req.query.minScore) : undefined,
      collegeEligibility: req.query.college as string | undefined,
      minPrize: req.query.minPrize ? Number(req.query.minPrize) : undefined
    });
    const serialized = opportunities.map(serializeOpportunity);
    await cache.set(key, JSON.stringify(serialized), "EX", 120).catch(() => undefined);
    res.json({ success: true, data: serialized });
  })
);

opportunityRouter.get(
  "/trending",
  requireAuth,
  asyncHandler(async (req, res) => {
    const college = req.user?.college ?? "Delhi University";
    const data = (await getTrendingByCollege(college)).map(serializeOpportunity);
    res.json({ success: true, data });
  })
);

opportunityRouter.get(
  "/recommended",
  requireAuth,
  asyncHandler(async (req, res) => {
    const data = (await getPersonalizedFeed(req.user?.interests ?? [], req.user?.college)).map(
      serializeOpportunity
    );
    res.json({ success: true, data });
  })
);

opportunityRouter.post(
  "/:id/bookmark",
  requireAuth,
  asyncHandler(async (req, res) => {
    await BookmarkModel.findOneAndUpdate(
      { userId: req.user!.userId, opportunityId: req.params.id },
      {},
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    await OpportunityModel.findByIdAndUpdate(req.params.id, { $inc: { engagementScore: 2 } });
    res.status(201).json({ success: true });
  })
);

opportunityRouter.post(
  "/:id/apply",
  requireAuth,
  validateBody(applicationSchema),
  asyncHandler(async (req, res) => {
    const application = await ApplicationModel.findOneAndUpdate(
      { userId: req.user!.userId, opportunityId: req.params.id },
      { status: req.body.status, note: req.body.note },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    await OpportunityModel.findByIdAndUpdate(req.params.id, { $inc: { engagementScore: 3 } });
    res.status(201).json({ success: true, data: application });
  })
);

opportunityRouter.post(
  "/:id/reviews",
  requireAuth,
  validateBody(reviewSchema),
  asyncHandler(async (req, res) => {
    const review = await ReviewModel.create({
      userId: req.user!.userId,
      opportunityId: req.params.id,
      rating: req.body.rating,
      experience: req.body.experience
    });

    const reviews = await ReviewModel.find({ opportunityId: req.params.id }).lean();
    const insight = await summarizeReviews(reviews.map((item) => item.experience));
    await ReviewModel.findByIdAndUpdate(review.id, { aiInsight: insight });
    await OpportunityModel.findByIdAndUpdate(req.params.id, { $inc: { engagementScore: 1 } });

    res.status(201).json({ success: true, data: { ...review.toObject(), aiInsight: insight } });
  })
);

opportunityRouter.get(
  "/:id/reviews/insight",
  asyncHandler(async (req, res) => {
    const reviews = await ReviewModel.find({ opportunityId: req.params.id }).sort({ createdAt: -1 }).limit(20).lean();
    const insight = await summarizeReviews(reviews.map((item) => item.experience));
    res.json({ success: true, data: { insight, reviewCount: reviews.length } });
  })
);

opportunityRouter.post(
  "/ingest",
  asyncHandler(async (req, res, next) => {
    const normalized = normalizeOpportunityPayload(req.body);
    if (!normalized.sourceUrl || !normalized.registrationLink) {
      return next(new AppError("Invalid ingest payload", 400));
    }

    const insights = await generateOpportunityInsights(normalized.title, normalized.description);
    const created = await OpportunityModel.findOneAndUpdate(
      { dedupeKey: normalized.dedupeKey },
      {
        ...normalized,
        aiInsights: insights
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    const keys = await cache.keys("opportunities:*").catch(() => []);
    if (keys.length) {
      await cache.del(...keys).catch(() => undefined);
    }

    res.status(201).json({ success: true, data: serializeOpportunity(created) });
  })
);

opportunityRouter.get(
  "/me/bookmarks",
  requireAuth,
  asyncHandler(async (req, res) => {
    const data = await BookmarkModel.aggregate([
      { $match: { userId: new mongoose.Types.ObjectId(req.user!.userId) } },
      {
        $lookup: {
          from: "opportunities",
          localField: "opportunityId",
          foreignField: "_id",
          as: "opportunity"
        }
      },
      { $unwind: "$opportunity" },
      { $replaceRoot: { newRoot: "$opportunity" } }
    ]);
    res.json({ success: true, data: data.map(serializeOpportunity) });
  })
);

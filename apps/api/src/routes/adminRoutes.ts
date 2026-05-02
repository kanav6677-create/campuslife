import { Router } from "express";
import { requireAdmin, requireAuth } from "../middleware/auth";
import { OpportunityModel } from "../models/Opportunity";
import {
  cleanupAndNormalizeOpportunities,
  normalizeOpportunityPayload
} from "../services/opportunityNormalizationService";
import { asyncHandler } from "../utils/asyncHandler";

export const adminRouter = Router();

adminRouter.use(requireAuth, requireAdmin);

adminRouter.get(
  "/opportunities/pending",
  asyncHandler(async (_req, res) => {
    const items = await OpportunityModel.find({ isApproved: false }).sort({ createdAt: -1 }).limit(200).lean();
    res.json({ success: true, data: items });
  })
);

adminRouter.patch(
  "/opportunities/:id/approve",
  asyncHandler(async (req, res) => {
    const item = await OpportunityModel.findByIdAndUpdate(
      req.params.id,
      { isApproved: true },
      { new: true }
    ).lean();
    res.json({ success: true, data: item });
  })
);

adminRouter.patch(
  "/opportunities/:id",
  asyncHandler(async (req, res) => {
    const current = await OpportunityModel.findById(req.params.id).lean();
    if (!current) {
      return res.status(404).json({ success: false, message: "Opportunity not found" });
    }
    const normalized = normalizeOpportunityPayload({
      ...current,
      ...req.body
    });
    const item = await OpportunityModel.findByIdAndUpdate(req.params.id, normalized, { new: true }).lean();
    res.json({ success: true, data: item });
  })
);

adminRouter.post(
  "/opportunities",
  asyncHandler(async (req, res) => {
    const normalized = normalizeOpportunityPayload(req.body);
    const item = await OpportunityModel.create({
      ...normalized,
      isApproved: true
    });
    res.status(201).json({ success: true, data: item });
  })
);

adminRouter.post(
  "/opportunities/cleanup",
  asyncHandler(async (_req, res) => {
    const stats = await cleanupAndNormalizeOpportunities();
    res.json({ success: true, data: stats });
  })
);

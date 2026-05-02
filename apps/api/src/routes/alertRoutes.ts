import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { buildDailyDigestForUser, upsertAlertPreferences } from "../services/alertService";
import { asyncHandler } from "../utils/asyncHandler";

const alertSchema = z.object({
  emailDigestEnabled: z.boolean(),
  pushEnabled: z.boolean(),
  frequency: z.enum(["daily", "weekly"]),
  preferredTags: z.array(z.string()).default([])
});

export const alertRouter = Router();

alertRouter.use(requireAuth);

alertRouter.put(
  "/preferences",
  validateBody(alertSchema),
  asyncHandler(async (req, res) => {
    const updated = await upsertAlertPreferences(req.user!.userId, req.body);
    res.json({ success: true, data: updated });
  })
);

alertRouter.get(
  "/digest/preview",
  asyncHandler(async (req, res) => {
    const digest = await buildDailyDigestForUser(req.user!.userId);
    res.json({ success: true, data: digest });
  })
);

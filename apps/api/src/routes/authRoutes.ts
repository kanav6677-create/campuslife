import { Router } from "express";
import passport from "passport";
import { isGoogleAuthEnabled } from "../config/passport";
import { requireAuth } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { UserModel } from "../models/User";
import { loginWithEmail, registerWithEmail, buildSessionResponse } from "../services/authService";
import { asyncHandler } from "../utils/asyncHandler";
import { AppError } from "../utils/appError";
import { loginSchema, onboardingSchema, registerSchema } from "../validators/auth";

export const authRouter = Router();

authRouter.post(
  "/register",
  validateBody(registerSchema),
  asyncHandler(async (req, res) => {
    const session = await registerWithEmail(req.body.email, req.body.password);
    res.status(201).json({ success: true, data: session });
  })
);

authRouter.post(
  "/login",
  validateBody(loginSchema),
  asyncHandler(async (req, res) => {
    const session = await loginWithEmail(req.body.email, req.body.password);
    res.json({ success: true, data: session });
  })
);

authRouter.post(
  "/onboarding",
  requireAuth,
  validateBody(onboardingSchema),
  asyncHandler(async (req, res) => {
    await UserModel.findByIdAndUpdate(req.user!.userId, {
      college: req.body.college,
      course: req.body.course,
      year: req.body.year,
      interests: req.body.interests,
      isOnboarded: true
    });
    const session = await buildSessionResponse(req.user!.userId);
    res.json({ success: true, data: session });
  })
);

authRouter.get(
  "/google",
  (req, res, next) => {
    if (!isGoogleAuthEnabled) {
      return next(new AppError("Google OAuth is not configured", 400));
    }
    return passport.authenticate("google", { scope: ["profile", "email"], session: false })(req, res, next);
  }
);

authRouter.get(
  "/google/callback",
  (req, res, next) => {
    if (!isGoogleAuthEnabled) {
      return next(new AppError("Google OAuth is not configured", 400));
    }
    return passport.authenticate("google", { session: false }, async (error, user: any) => {
      if (error || !user) return next(new AppError("Google authentication failed", 401));
      const session = await buildSessionResponse(user.id);
      const query = new URLSearchParams({
        accessToken: session.accessToken,
        refreshToken: session.refreshToken
      }).toString();
      return res.redirect(`${process.env.CLIENT_WEB_URL ?? "http://localhost:3000"}/oauth/success?${query}`);
    })(req, res, next);
  }
);

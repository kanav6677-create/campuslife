import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "../utils/appError";

type AccessTokenPayload = {
  sub: string;
  email: string;
  role: "student" | "admin";
  interests: string[];
  college?: string;
};

export const requireAuth = (req: Request, _res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return next(new AppError("Unauthorized", 401));
  }

  const token = authHeader.split(" ")[1];

  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET) as AccessTokenPayload;
    req.user = {
      userId: payload.sub,
      email: payload.email,
      role: payload.role,
      interests: payload.interests as Express.UserContext["interests"],
      college: payload.college
    };
    return next();
  } catch {
    return next(new AppError("Invalid or expired token", 401));
  }
};

export const requireAdmin = (req: Request, _res: Response, next: NextFunction) => {
  if (!req.user || req.user.role !== "admin") {
    return next(new AppError("Admin access required", 403));
  }
  return next();
};

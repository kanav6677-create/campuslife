import bcrypt from "bcryptjs";
import { UserModel } from "../models/User";
import { AppError } from "../utils/appError";
import { createAccessToken, createRefreshToken } from "./tokenService";

export const registerWithEmail = async (email: string, password: string) => {
  const existing = await UserModel.findOne({ email }).lean();
  if (existing) throw new AppError("Email already registered", 409);

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await UserModel.create({
    email,
    passwordHash,
    role: "student",
    interests: []
  });

  return buildSessionResponse(user.id);
};

export const loginWithEmail = async (email: string, password: string) => {
  const user = await UserModel.findOne({ email });
  if (!user?.passwordHash) throw new AppError("Invalid credentials", 401);

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) throw new AppError("Invalid credentials", 401);

  return buildSessionResponse(user.id);
};

export const buildSessionResponse = async (userId: string) => {
  const user = await UserModel.findById(userId).lean();
  if (!user) throw new AppError("User not found", 404);

  const accessToken = createAccessToken({
    sub: user.id,
    email: user.email,
    role: user.role,
    interests: user.interests ?? [],
    college: user.college
  });
  const refreshToken = createRefreshToken({ sub: user.id, email: user.email });

  return {
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      isOnboarded: user.isOnboarded,
      college: user.college,
      course: user.course,
      year: user.year,
      interests: user.interests
    },
    accessToken,
    refreshToken
  };
};

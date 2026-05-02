import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const onboardingSchema = z.object({
  college: z.string().min(2),
  course: z.string().min(2),
  year: z.number().min(1).max(6),
  interests: z.array(z.enum(["marketing", "finance", "tech", "consulting", "general"])).min(1)
});

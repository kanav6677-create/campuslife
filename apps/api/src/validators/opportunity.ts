import { z } from "zod";

export const createOpportunitySchema = z.object({
  title: z.string().min(2),
  organizer: z.string().min(2),
  description: z.string().optional(),
  deadline: z.string().datetime(),
  prize: z.string().optional(),
  eligibility: z.string().optional(),
  registrationLink: z.string().url(),
  tags: z.array(z.enum(["marketing", "finance", "tech", "consulting", "general"])),
  type: z.enum(["internship", "competition", "hackathon", "fellowship", "job"]),
  source: z.string().min(2),
  sourceUrl: z.string().url()
});

export const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  experience: z.string().min(10)
});

export const applicationSchema = z.object({
  status: z.enum(["applied", "in-progress", "rejected", "selected"]),
  note: z.string().max(280).optional()
});

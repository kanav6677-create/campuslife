import mongoose, { InferSchemaType } from "mongoose";

const OpportunitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, index: "text" },
    organizer: { type: String, required: true, index: true },
    description: { type: String },
    deadline: { type: Date, index: true },
    prize: { type: String },
    eligibility: { type: String },
    registrationLink: { type: String, required: true },
    tags: [{ type: String, index: true }],
    type: {
      type: String,
      enum: ["internship", "competition", "hackathon", "fellowship", "job"],
      index: true
    },
    dedupeKey: { type: String, index: true },
    source: { type: String, required: true, index: true },
    sourceUrl: { type: String, required: true, unique: true },
    isApproved: { type: Boolean, default: false, index: true },
    engagementScore: { type: Number, default: 0, index: true },
    aiInsights: {
      worthItScore: { type: Number, min: 0, max: 100, index: true },
      difficulty: { type: String, enum: ["easy", "medium", "hard"] },
      estimatedHours: { type: Number },
      resumeValue: { type: Number, min: 0, max: 100 },
      summaryBullets: [{ type: String }],
      summary30Sec: { type: String }
    }
  },
  { timestamps: true }
);

OpportunitySchema.index({ tags: 1, deadline: 1, isApproved: 1 });
OpportunitySchema.index({ "aiInsights.worthItScore": -1, deadline: 1 });
OpportunitySchema.index({ dedupeKey: 1 });

export type OpportunityDocument = InferSchemaType<typeof OpportunitySchema>;
export const OpportunityModel = mongoose.model("Opportunity", OpportunitySchema);

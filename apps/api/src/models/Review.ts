import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    opportunityId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Opportunity",
      required: true,
      index: true
    },
    rating: { type: Number, required: true, min: 1, max: 5, index: true },
    experience: { type: String, required: true },
    aiInsight: { type: String }
  },
  { timestamps: true }
);

ReviewSchema.index({ opportunityId: 1, createdAt: -1 });

export const ReviewModel = mongoose.model("Review", ReviewSchema);

import mongoose from "mongoose";

const ApplicationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    opportunityId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Opportunity",
      required: true,
      index: true
    },
    status: { type: String, enum: ["applied", "in-progress", "rejected", "selected"], default: "applied" },
    note: { type: String }
  },
  { timestamps: true }
);

ApplicationSchema.index({ userId: 1, opportunityId: 1 }, { unique: true });

export const ApplicationModel = mongoose.model("Application", ApplicationSchema);

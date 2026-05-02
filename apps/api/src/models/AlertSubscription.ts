import mongoose from "mongoose";

const AlertSubscriptionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true, index: true },
    emailDigestEnabled: { type: Boolean, default: true },
    pushEnabled: { type: Boolean, default: true },
    frequency: { type: String, enum: ["daily", "weekly"], default: "daily" },
    preferredTags: [{ type: String }]
  },
  { timestamps: true }
);

export const AlertSubscriptionModel = mongoose.model("AlertSubscription", AlertSubscriptionSchema);

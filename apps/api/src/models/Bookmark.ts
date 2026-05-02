import mongoose from "mongoose";

const BookmarkSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    opportunityId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Opportunity",
      required: true,
      index: true
    }
  },
  { timestamps: true }
);

BookmarkSchema.index({ userId: 1, opportunityId: 1 }, { unique: true });

export const BookmarkModel = mongoose.model("Bookmark", BookmarkSchema);

import mongoose, { InferSchemaType } from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String },
    googleId: { type: String, index: true, sparse: true },
    role: { type: String, enum: ["student", "admin"], default: "student" },
    college: { type: String, index: true },
    course: { type: String },
    year: { type: Number, min: 1, max: 6 },
    interests: [{ type: String }],
    isOnboarded: { type: Boolean, default: false }
  },
  { timestamps: true }
);

UserSchema.index({ college: 1, interests: 1 });

export type UserDocument = InferSchemaType<typeof UserSchema>;
export const UserModel = mongoose.model("User", UserSchema);

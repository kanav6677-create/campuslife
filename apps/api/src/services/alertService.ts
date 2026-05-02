import { AlertSubscriptionModel } from "../models/AlertSubscription";
import { OpportunityModel } from "../models/Opportunity";
import { UserModel } from "../models/User";

export const upsertAlertPreferences = async (
  userId: string,
  payload: {
    emailDigestEnabled: boolean;
    pushEnabled: boolean;
    frequency: "daily" | "weekly";
    preferredTags: string[];
  }
) =>
  AlertSubscriptionModel.findOneAndUpdate(
    { userId },
    { ...payload },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  ).lean();

export const buildDailyDigestForUser = async (userId: string) => {
  const user = await UserModel.findById(userId).lean();
  if (!user) return null;

  const recommendations = await OpportunityModel.find({
    isApproved: true,
    tags: { $in: user.interests?.length ? user.interests : ["general"] },
    deadline: { $gte: new Date() }
  })
    .sort({ deadline: 1, "aiInsights.worthItScore": -1 })
    .limit(10)
    .lean();

  return {
    userEmail: user.email,
    opportunities: recommendations.map((item) => ({
      title: item.title,
      deadline: item.deadline,
      registrationLink: item.registrationLink
    }))
  };
};

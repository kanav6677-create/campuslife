import passport from "passport";
import { Strategy as GoogleStrategy, Profile } from "passport-google-oauth20";
import { env } from "./env";
import { UserModel } from "../models/User";

const canEnableGoogle =
  Boolean(env.GOOGLE_CLIENT_ID) && Boolean(env.GOOGLE_CLIENT_SECRET) && Boolean(env.GOOGLE_CALLBACK_URL);

if (canEnableGoogle) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: env.GOOGLE_CLIENT_ID!,
        clientSecret: env.GOOGLE_CLIENT_SECRET!,
        callbackURL: env.GOOGLE_CALLBACK_URL!
      },
      async (_accessToken, _refreshToken, profile: Profile, done) => {
        try {
          const email = profile.emails?.[0]?.value;
          if (!email) {
            return done(new Error("No email returned by Google"));
          }

          let user = await UserModel.findOne({ email });
          if (!user) {
            user = await UserModel.create({
              email,
              googleId: profile.id,
              role: "student",
              interests: []
            });
          }
          return done(null, user);
        } catch (error) {
          return done(error as Error);
        }
      }
    )
  );
}

export const isGoogleAuthEnabled = canEnableGoogle;

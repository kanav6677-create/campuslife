import { OpportunityDomain } from "@coe/shared";

declare global {
  namespace Express {
    interface UserContext {
      userId: string;
      email: string;
      role: "student" | "admin";
      interests: OpportunityDomain[];
      college?: string;
    }

    interface Request {
      user?: UserContext;
    }
  }
}

export {};

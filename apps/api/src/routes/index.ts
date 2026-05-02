import { Router } from "express";
import { adminRouter } from "./adminRoutes";
import { alertRouter } from "./alertRoutes";
import { authRouter } from "./authRoutes";
import { competitionsRouter } from "./competitions";
import { healthRouter } from "./healthRoutes";
import { opportunityRouter } from "./opportunityRoutes";

export const apiRouter = Router();

apiRouter.use("/health", healthRouter);
apiRouter.use("/auth", authRouter);
apiRouter.use("/opportunities", opportunityRouter);
apiRouter.use("/competitions", competitionsRouter);
apiRouter.use("/alerts", alertRouter);
apiRouter.use("/admin", adminRouter);

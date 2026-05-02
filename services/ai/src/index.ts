import dotenv from "dotenv";
import express from "express";
import { z } from "zod";

dotenv.config();

const app = express();
app.use(express.json({ limit: "1mb" }));

const enrichSchema = z.object({
  title: z.string(),
  description: z.string().default("")
});

app.get("/health", (_req, res) => {
  res.json({ success: true, service: "ai-service" });
});

app.post("/enrich", (req, res) => {
  const parsed = enrichSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ success: false, message: "Invalid payload" });
  }

  // This service can be scaled independently behind a queue.
  return res.json({
    success: true,
    data: {
      worthItScore: 68,
      difficulty: "medium",
      estimatedHours: 10,
      resumeValue: 74,
      summaryBullets: [
        "Strong practical learning opportunity.",
        "Requires moderate commitment for completion.",
        "Adds measurable value to student profile."
      ],
      summary30Sec: `${parsed.data.title} is a practical opportunity with moderate effort and good resume upside.`
    }
  });
});

const port = Number(process.env.AI_SERVICE_PORT ?? 4050);
app.listen(port, () => {
  console.log(`AI service listening on ${port}`);
});

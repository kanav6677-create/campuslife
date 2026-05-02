import { app } from "./index";
import { connectDatabase } from "./config/database";
import { env } from "./config/env";

const start = async () => {
  try {
    await connectDatabase();
    app.listen(env.API_PORT, () => {
      console.log(`API listening on port ${env.API_PORT}`);
    });
  } catch (error) {
    console.error("Server failed to start", error);
    process.exit(1);
  }
};

void start();

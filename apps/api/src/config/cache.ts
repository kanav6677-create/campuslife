import Redis from "ioredis";
import { env } from "./env";

let client: Redis | null = null;
let cacheConnectionPromise: Promise<void> | null = null;

export const getCacheClient = () => {
  if (!client) {
    client = new Redis(env.REDIS_URL, {
      lazyConnect: true,
      maxRetriesPerRequest: 2
    });
  }
  return client;
};

export const ensureCacheConnected = async () => {
  const cache = getCacheClient();
  if (cache.status === "ready" || cache.status === "connecting") return;
  if (!cacheConnectionPromise) {
    cacheConnectionPromise = cache.connect().finally(() => {
      cacheConnectionPromise = null;
    });
  }
  await cacheConnectionPromise.catch(() => undefined);
};

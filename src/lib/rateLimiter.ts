import Redis from "ioredis";

const WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS) || 60_000; // default 1 minute
const MAX_REQUESTS = Number(process.env.RATE_LIMIT_MAX) || 20;

let redis: Redis | null = null;
try {
  if (process.env.REDIS_URL) {
    redis = new Redis(process.env.REDIS_URL);
  }
} catch (e) {
  // ignore; fall back to memory
  redis = null as any;
}

// In-memory fallback (for local/dev single-instance only)
const memoryMap = new Map<string, { count: number; reset: number }>();

export async function checkRateLimit(userId: string) {
  const now = Date.now();

  if (redis) {
    try {
      const key = `rl:${userId}`;
      // Atomic increment
      const count = await redis.incr(key);
      if (count === 1) {
        // set TTL to window (seconds)
        await redis.expire(key, Math.ceil(WINDOW_MS / 1000));
      }
      const ttl = await redis.ttl(key);
      const reset = now + (ttl > 0 ? ttl * 1000 : WINDOW_MS);

      return {
        allowed: count <= MAX_REQUESTS,
        remaining: Math.max(0, MAX_REQUESTS - count),
        reset,
      };
    } catch (e) {
      // On Redis error, fall back to memory
      console.warn("Redis rate limiter error, falling back to in-memory limiter:", e);
    }
  }

  // in-memory fallback
  const entry = memoryMap.get(userId) || { count: 0, reset: now + WINDOW_MS };
  if (now > entry.reset) {
    entry.count = 0;
    entry.reset = now + WINDOW_MS;
  }
  entry.count += 1;
  memoryMap.set(userId, entry);

  return {
    allowed: entry.count <= MAX_REQUESTS,
    remaining: Math.max(0, MAX_REQUESTS - entry.count),
    reset: entry.reset,
  };
}

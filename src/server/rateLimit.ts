// In-memory fixed-window limiter. Per-process: use a shared store (Redis) if running several instances.
export function createRateLimiter(max: number, windowMs: number) {
  const hits = new Map<string, { count: number; resetAt: number }>();
  return {
    /** Returns true when the request is allowed, false when the key exceeded the limit. */
    take(key: string, now = Date.now()): boolean {
      if (hits.size > 5000) for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
      const rec = hits.get(key);
      if (!rec || rec.resetAt <= now) {
        hits.set(key, { count: 1, resetAt: now + windowMs });
        return true;
      }
      if (rec.count >= max) return false;
      rec.count++;
      return true;
    },
  };
}

export function clientIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
}

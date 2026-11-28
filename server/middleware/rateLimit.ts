import type { NextFunction, Request, Response } from 'express';

interface Bucket {
  count: number;
  resetAt: number;
}

/**
 * Deliberately simple in-memory limiter: 5 submissions per IP per 10 minutes.
 * It is per-process, which is appropriate for a single-instance school site.
 */
export function createRateLimit({ windowMs = 10 * 60 * 1000, max = 5 } = {}) {
  const buckets = new Map<string, Bucket>();

  const sweep = setInterval(() => {
    const now = Date.now();
    for (const [key, bucket] of buckets) {
      if (bucket.resetAt <= now) buckets.delete(key);
    }
  }, windowMs);
  sweep.unref?.();

  return (request: Request, response: Response, next: NextFunction) => {
    const key = request.ip ?? request.socket.remoteAddress ?? 'unknown';
    const now = Date.now();
    const bucket = buckets.get(key);

    if (!bucket || bucket.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }

    bucket.count += 1;
    if (bucket.count > max) {
      const retryAfter = Math.ceil((bucket.resetAt - now) / 1000);
      response.setHeader('Retry-After', String(retryAfter));
      return response.status(429).json({ error: 'rate_limited', retryAfter });
    }

    return next();
  };
}

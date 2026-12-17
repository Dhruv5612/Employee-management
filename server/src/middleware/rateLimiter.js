import { ApiError } from '../utils/ApiError.js';

/**
 * In-memory sliding/fixed-window rate limiter middleware.
 * Protects auth, public forms, and API routes against brute-force and DoS bursts.
 */
export function createRateLimiter({ windowMs = 15 * 60 * 1000, max = 100, message = 'Too many requests, please try again later.' } = {}) {
  const hits = new Map();

  // Periodically purge expired buckets to prevent unbounded memory growth
  const timer = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of hits.entries()) {
      if (now >= entry.resetAt) {
        hits.delete(key);
      }
    }
  }, Math.min(windowMs, 5 * 60 * 1000));
  if (typeof timer.unref === 'function') {
    timer.unref();
  }

  return (req, res, next) => {
    if (process.env.NODE_ENV === 'test') {
      return next();
    }

    const clientIp = req.ip || req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || 'unknown';
    const key = `${clientIp}:${req.baseUrl || ''}`;
    const now = Date.now();

    let entry = hits.get(key);
    if (!entry || now >= entry.resetAt) {
      entry = { count: 0, resetAt: now + windowMs };
      hits.set(key, entry);
    }

    entry.count += 1;

    const remaining = Math.max(0, max - entry.count);
    res.setHeader('X-RateLimit-Limit', String(max));
    res.setHeader('X-RateLimit-Remaining', String(remaining));
    res.setHeader('X-RateLimit-Reset', String(Math.ceil(entry.resetAt / 1000)));

    if (entry.count > max) {
      const retryAfter = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retryAfter));
      return next(new ApiError(429, message));
    }

    next();
  };
}

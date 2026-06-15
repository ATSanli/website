/**
 * Simple in-memory rate limiter for preventing form spam
 * In production, use Redis or similar
 */

interface RateLimitStore {
  [key: string]: { count: number; resetTime: number };
}

const store: RateLimitStore = {};

/**
 * Check if request should be rate limited
 * @param identifier - Unique identifier (IP, email, etc.)
 * @param limit - Max requests allowed
 * @param windowMs - Time window in milliseconds
 */
export function checkRateLimit(
  identifier: string,
  limit: number = 5,
  windowMs: number = 60000 // 1 minute
): boolean {
  const now = Date.now();
  const record = store[identifier];

  if (!record || now > record.resetTime) {
    // Create new record
    store[identifier] = {
      count: 1,
      resetTime: now + windowMs,
    };
    return true;
  }

  if (record.count < limit) {
    record.count++;
    return true;
  }

  return false;
}

/**
 * Get remaining requests for identifier
 */
export function getRemainingRequests(identifier: string, limit: number = 5): number {
  const record = store[identifier];
  if (!record || Date.now() > record.resetTime) {
    return limit;
  }
  return Math.max(0, limit - record.count);
}

/**
 * Clear rate limit for identifier
 */
export function clearRateLimit(identifier: string): void {
  delete store[identifier];
}

/**
 * Get client IP from request headers
 */
export function getClientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return headers.get('x-real-ip') || 'unknown';
}

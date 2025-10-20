import { logger } from '@/lib/bolt/logger';

type CacheEntry<T> = {
  data: T;
  timestamp: number;
  expiresAt: number;
};

class QueryCache {
  private cache: Map<string, CacheEntry<any>> = new Map();
  private readonly defaultTTL = 5 * 60 * 1000; // 5 minutos

  set<T>(key: string, data: T, ttl: number = this.defaultTTL): void {
    const now = Date.now();
    this.cache.set(key, {
      data,
      timestamp: now,
      expiresAt: now + ttl
    });
    logger.debug(`Cache set: ${key}`);
  }

  get<T>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      logger.debug(`Cache expired: ${key}`);
      return null;
    }

    logger.debug(`Cache hit: ${key}`);
    return entry.data;
  }

  invalidate(key: string): void {
    this.cache.delete(key);
    logger.debug(`Cache invalidated: ${key}`);
  }

  clear(): void {
    this.cache.clear();
    logger.debug('Cache cleared');
  }
}

export const queryCache = new QueryCache();
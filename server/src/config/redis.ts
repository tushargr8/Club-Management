import Redis from 'ioredis';
import { env } from './env';
import { logger } from '../utils/logger';

let redisClient: Redis | null = null;

try {
  redisClient = new Redis(env.redisUrl, {
    retryStrategy: (times) => {
      if (times > 3) {
        logger.warn('Redis connection failed after 3 retries — refresh token blacklisting disabled');
        return null;
      }
      return Math.min(times * 100, 3000);
    },
    lazyConnect: true,
  });

  redisClient.on('connect', () => logger.info('Redis connected'));
  redisClient.on('error', (err) => logger.warn('Redis error:', { message: err.message }));
} catch {
  logger.warn('Redis initialization failed — running without Redis');
}

export { redisClient };

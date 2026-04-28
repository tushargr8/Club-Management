import 'dotenv/config';
import { env } from './config/env';
import { app } from './app';
import { prisma } from './config/database';
import { redisClient } from './config/redis';
import { logger } from './utils/logger';

const startServer = async () => {
  try {
    // Validate env (throws on missing required vars)
    logger.info(`Starting in ${env.nodeEnv} mode...`);

    // Connect to database
    await prisma.$connect();
    logger.info('Database connected successfully');

    // Connect Redis (optional)
    if (redisClient) {
      try {
        await redisClient.connect();
      } catch {
        logger.warn('Redis connection skipped — continuing without Redis');
      }
    }

    const server = app.listen(env.port, () => {
      logger.info(`🚀 Real Madrid CF API running on port ${env.port}`);
      logger.info(`📡 Health: http://localhost:${env.port}/api/v1/health`);
    });

    // Graceful shutdown
    const shutdown = async (signal: string) => {
      logger.info(`${signal} received — shutting down gracefully`);
      server.close(async () => {
        await prisma.$disconnect();
        if (redisClient) await redisClient.quit();
        logger.info('Server closed');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
  } catch (error) {
    logger.error('Failed to start server:', error);
    await prisma.$disconnect();
    process.exit(1);
  }
};

startServer();

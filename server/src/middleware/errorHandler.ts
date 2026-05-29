import { Request, Response, NextFunction } from 'express';
import { Prisma } from '@prisma/client';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { logger } from '../utils/logger';
import { env } from '../config/env';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  logger.error('Error:', {
    message: err.message,
    stack: env.isDevelopment ? err.stack : undefined,
    path: req.path,
    method: req.method,
  });

  // Known operational errors
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json(
      ApiResponse.error(err.statusCode, err.message, err.errors),
    );
  }

  // Prisma unique constraint violation
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      const target = err.meta?.target;
      const field = Array.isArray(target)
        ? target.join(', ')
        : typeof target === 'string'
          ? target
          : 'field';
      return res
        .status(409)
        .json(ApiResponse.error(409, `A record with this ${field} already exists`));
    }
    if (err.code === 'P2025') {
      return res.status(404).json(ApiResponse.error(404, 'Record not found'));
    }
  }

  // Prisma validation errors
  if (err instanceof Prisma.PrismaClientValidationError) {
    return res.status(400).json(ApiResponse.error(400, 'Invalid data provided'));
  }

  // JWT errors (caught upstream, but safety net)
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json(ApiResponse.error(401, 'Invalid token'));
  }

  // Unknown errors — don't leak stack traces in production
  return res.status(500).json(
    ApiResponse.error(
      500,
      env.isProduction ? 'Internal server error' : err.message,
      env.isDevelopment ? [err.stack || ''] : undefined,
    ),
  );
};

import { Response, NextFunction } from 'express';
import { AuthRequest } from './authGuard';
import { ApiError } from '../utils/ApiError';

export const requireAdmin = (req: AuthRequest, _res: Response, next: NextFunction) => {
  if (!req.user) {
    return next(ApiError.unauthorized());
  }

  if (req.user.role !== 'ADMIN') {
    return next(ApiError.forbidden('Admin access required'));
  }

  next();
};

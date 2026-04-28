import { Response, CookieOptions } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/database';
import { redisClient } from '../config/redis';
import { env } from '../config/env';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { AuthRequest } from '../middleware/authGuard';

const REFRESH_COOKIE_OPTIONS: CookieOptions = {
  httpOnly: true,
  secure: env.isProduction,
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  path: '/',
};

const generateTokens = (payload: { id: number; role: string; email: string }) => {
  const accessToken = jwt.sign(payload, env.jwt.accessSecret, {
    expiresIn: env.jwt.accessExpiresIn as string,
  } as jwt.SignOptions);

  const refreshToken = jwt.sign(payload, env.jwt.refreshSecret, {
    expiresIn: env.jwt.refreshExpiresIn as string,
  } as jwt.SignOptions);

  return { accessToken, refreshToken };
};

// POST /api/v1/auth/register
export const register = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { name, email, password } = req.body as { name: string; email: string; password: string };

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw ApiError.conflict('Email already registered');

  const hashed = await bcrypt.hash(password, 12);

  const user = await prisma.user.create({
    data: { name, email, password: hashed },
    select: { id: true, name: true, email: true, role: true, avatar: true, createdAt: true },
  });

  const { accessToken, refreshToken } = generateTokens({ id: user.id, role: user.role, email: user.email });

  await prisma.user.update({ where: { id: user.id }, data: { refreshToken } });

  res.cookie('refreshToken', refreshToken, REFRESH_COOKIE_OPTIONS);
  res.status(201).json(ApiResponse.created('Registration successful', { user, accessToken }));
});

// POST /api/v1/auth/login
export const login = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { email, password } = req.body as { email: string; password: string };

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw ApiError.unauthorized('Invalid email or password');

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw ApiError.unauthorized('Invalid email or password');

  const { accessToken, refreshToken } = generateTokens({ id: user.id, role: user.role, email: user.email });

  await prisma.user.update({ where: { id: user.id }, data: { refreshToken } });

  const { password: _pw, refreshToken: _rt, ...safeUser } = user;

  res.cookie('refreshToken', refreshToken, REFRESH_COOKIE_OPTIONS);
  res.json(ApiResponse.success('Login successful', { user: safeUser, accessToken }));
});

// POST /api/v1/auth/logout
export const logout = asyncHandler(async (req: AuthRequest, res: Response) => {
  const token = req.cookies?.refreshToken as string | undefined;

  if (token) {
    // Blacklist in Redis if available
    if (redisClient) {
      await redisClient.setex(`bl:${token}`, 7 * 24 * 60 * 60, '1').catch(() => null);
    }
    // Clear from DB
    await prisma.user.updateMany({ where: { refreshToken: token }, data: { refreshToken: null } });
  }

  res.clearCookie('refreshToken', { path: '/' });
  res.json(ApiResponse.success('Logged out successfully'));
});

// POST /api/v1/auth/refresh
export const refreshToken = asyncHandler(async (req: AuthRequest, res: Response) => {
  const token = req.cookies?.refreshToken as string | undefined;
  if (!token) throw ApiError.unauthorized('Refresh token required');

  // Check Redis blacklist
  if (redisClient) {
    const blacklisted = await redisClient.get(`bl:${token}`).catch(() => null);
    if (blacklisted) throw ApiError.unauthorized('Token has been revoked');
  }

  const decoded = jwt.verify(token, env.jwt.refreshSecret) as { id: number; role: string; email: string };

  const user = await prisma.user.findUnique({ where: { id: decoded.id } });
  if (!user || user.refreshToken !== token) throw ApiError.unauthorized('Invalid refresh token');

  const { accessToken, refreshToken: newRefreshToken } = generateTokens({
    id: user.id,
    role: user.role,
    email: user.email,
  });

  await prisma.user.update({ where: { id: user.id }, data: { refreshToken: newRefreshToken } });

  res.cookie('refreshToken', newRefreshToken, REFRESH_COOKIE_OPTIONS);
  res.json(ApiResponse.success('Token refreshed', { accessToken }));
});

// GET /api/v1/auth/me
export const getMe = asyncHandler(async (req: AuthRequest, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();

  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: { id: true, name: true, email: true, role: true, avatar: true, createdAt: true },
  });

  if (!user) throw ApiError.notFound('User not found');

  res.json(ApiResponse.success('User fetched', user));
});

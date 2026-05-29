import { Request, Response } from 'express';
import { prisma } from '../config/database';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';

// GET /api/v1/coaches
export const getCoaches = asyncHandler(async (_req: Request, res: Response) => {
  const coaches = await prisma.coach.findMany({
    orderBy: [{ isCurrent: 'desc' }, { tenureStart: 'desc' }],
  });
  res.json(ApiResponse.success('Coaches fetched', coaches));
});

// GET /api/v1/coaches/:id
export const getCoachById = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string, 10);
  if (isNaN(id)) throw ApiError.badRequest('Invalid coach ID');

  const coach = await prisma.coach.findUnique({ where: { id } });
  if (!coach) throw ApiError.notFound('Coach not found');

  res.json(ApiResponse.success('Coach fetched', coach));
});

// POST /api/v1/coaches [ADMIN]
export const createCoach = asyncHandler(async (req: Request, res: Response) => {
  const coach = await prisma.coach.create({ data: req.body });
  res.status(201).json(ApiResponse.created('Coach created', coach));
});

// PUT /api/v1/coaches/:id [ADMIN]
export const updateCoach = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string, 10);
  if (isNaN(id)) throw ApiError.badRequest('Invalid coach ID');

  const coach = await prisma.coach.update({ where: { id }, data: req.body });
  res.json(ApiResponse.success('Coach updated', coach));
});

// DELETE /api/v1/coaches/:id [ADMIN]
export const deleteCoach = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string, 10);
  if (isNaN(id)) throw ApiError.badRequest('Invalid coach ID');

  await prisma.coach.delete({ where: { id } });
  res.json(ApiResponse.success('Coach deleted'));
});

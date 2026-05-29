import { Request, Response } from 'express';
import { prisma } from '../config/database';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';

// GET /api/v1/fixtures
export const getFixtures = asyncHandler(async (req: Request, res: Response) => {
  const month = req.query.month ? parseInt(req.query.month as string) : undefined;
  const year = req.query.year ? parseInt(req.query.year as string) : undefined;
  const status = req.query.status as string | undefined;

  const where = {
    ...(status && status !== 'ALL' && { status: status as 'UPCOMING' | 'LIVE' | 'COMPLETED' | 'POSTPONED' }),
    ...(month && year && {
      match: {
        date: {
          gte: new Date(year, month - 1, 1),
          lt: new Date(year, month, 1),
        },
      },
    }),
  };

  const fixtures = await prisma.fixture.findMany({
    where,
    include: { match: true },
    orderBy: { match: { date: 'asc' } },
  });

  res.json(ApiResponse.success('Fixtures fetched', fixtures));
});

// GET /api/v1/fixtures/:id
export const getFixtureById = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string, 10);
  if (isNaN(id)) throw ApiError.badRequest('Invalid fixture ID');

  const fixture = await prisma.fixture.findUnique({
    where: { id },
    include: { match: true },
  });

  if (!fixture) throw ApiError.notFound('Fixture not found');
  res.json(ApiResponse.success('Fixture fetched', fixture));
});

// POST /api/v1/fixtures [ADMIN]
export const createFixture = asyncHandler(async (req: Request, res: Response) => {
  const fixture = await prisma.fixture.create({
    data: req.body,
    include: { match: true },
  });
  res.status(201).json(ApiResponse.created('Fixture created', fixture));
});

// PUT /api/v1/fixtures/:id [ADMIN]
export const updateFixture = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string, 10);
  if (isNaN(id)) throw ApiError.badRequest('Invalid fixture ID');

  const fixture = await prisma.fixture.update({
    where: { id },
    data: req.body,
    include: { match: true },
  });
  res.json(ApiResponse.success('Fixture updated', fixture));
});

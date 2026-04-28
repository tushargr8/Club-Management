import { Request, Response } from 'express';
import { prisma } from '../config/database';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';

// GET /api/v1/matches
export const getMatches = asyncHandler(async (req: Request, res: Response) => {
  const page = Math.max(1, parseInt(req.query.page as string) || 1);
  const limit = Math.min(50, parseInt(req.query.limit as string) || 10);
  const result = req.query.result as string | undefined;
  const competition = req.query.competition as string | undefined;

  const where = {
    ...(result && result !== 'ALL' && { result: result as 'WIN' | 'LOSS' | 'DRAW' }),
    ...(competition && { competition: { contains: competition } }),
  };

  const [total, matches] = await Promise.all([
    prisma.match.count({ where }),
    prisma.match.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { date: 'desc' },
      include: { fixture: true },
    }),
  ]);

  res.json(
    new ApiResponse(200, 'Matches fetched', matches, {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    }),
  );
});

// GET /api/v1/matches/:id
export const getMatchById = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) throw ApiError.badRequest('Invalid match ID');

  const match = await prisma.match.findUnique({
    where: { id },
    include: {
      playerStats: {
        include: { player: { select: { id: true, name: true, jerseyNo: true, position: true, photoUrl: true } } },
        orderBy: { rating: 'desc' },
      },
      fixture: true,
    },
  });

  if (!match) throw ApiError.notFound('Match not found');
  res.json(ApiResponse.success('Match fetched', match));
});

// POST /api/v1/matches [ADMIN]
export const createMatch = asyncHandler(async (req: Request, res: Response) => {
  const match = await prisma.match.create({ data: req.body });
  res.status(201).json(ApiResponse.created('Match created', match));
});

// PUT /api/v1/matches/:id [ADMIN]
export const updateMatch = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) throw ApiError.badRequest('Invalid match ID');

  const match = await prisma.match.update({ where: { id }, data: req.body });
  res.json(ApiResponse.success('Match updated', match));
});

// DELETE /api/v1/matches/:id [ADMIN]
export const deleteMatch = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) throw ApiError.badRequest('Invalid match ID');

  await prisma.match.delete({ where: { id } });
  res.json(ApiResponse.success('Match deleted'));
});

import { Request, Response } from 'express';
import { prisma } from '../config/database';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';

// GET /api/v1/players
export const getPlayers = asyncHandler(async (req: Request, res: Response) => {
  const page = Math.max(1, parseInt(req.query.page as string) || 1);
  const limit = Math.min(50, parseInt(req.query.limit as string) || 12);
  const search = (req.query.search as string) || '';
  const position = req.query.position as string | undefined;

  const where = {
    isActive: true,
    ...(search && {
      OR: [
        { name: { contains: search } },
        { nationality: { contains: search } },
      ],
    }),
    ...(position && position !== 'ALL' && { position: position as 'GK' | 'DEF' | 'MID' | 'FWD' }),
  };

  const [total, players] = await Promise.all([
    prisma.player.count({ where }),
    prisma.player.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: [{ goals: 'desc' }, { name: 'asc' }],
    }),
  ]);

  res.json(
    new ApiResponse(200, 'Players fetched', players, {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    }),
  );
});

// GET /api/v1/players/:id
export const getPlayerById = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) throw ApiError.badRequest('Invalid player ID');

  const player = await prisma.player.findUnique({
    where: { id },
    include: {
      stats: {
        include: { match: { select: { opponent: true, date: true, result: true, competition: true } } },
        orderBy: { match: { date: 'desc' } },
        take: 20,
      },
    },
  });

  if (!player) throw ApiError.notFound('Player not found');

  res.json(ApiResponse.success('Player fetched', player));
});

// POST /api/v1/players [ADMIN]
export const createPlayer = asyncHandler(async (req: Request, res: Response) => {
  const player = await prisma.player.create({ data: req.body });
  res.status(201).json(ApiResponse.created('Player created', player));
});

// PUT /api/v1/players/:id [ADMIN]
export const updatePlayer = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) throw ApiError.badRequest('Invalid player ID');

  const player = await prisma.player.update({ where: { id }, data: req.body });
  res.json(ApiResponse.success('Player updated', player));
});

// DELETE /api/v1/players/:id [ADMIN]
export const deletePlayer = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) throw ApiError.badRequest('Invalid player ID');

  await prisma.player.delete({ where: { id } });
  res.json(ApiResponse.success('Player deleted'));
});

// GET /api/v1/players/:id/stats
export const getPlayerStats = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) throw ApiError.badRequest('Invalid player ID');

  const stats = await prisma.playerStat.findMany({
    where: { playerId: id },
    include: {
      match: { select: { opponent: true, date: true, result: true, competition: true, scoreHome: true, scoreAway: true } },
    },
    orderBy: { match: { date: 'desc' } },
  });

  res.json(ApiResponse.success('Player stats fetched', stats));
});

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
  const id = parseInt(req.params.id as string, 10);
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

// Helper: sanitize incoming match data so Prisma gets proper types
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function sanitizeMatchData(body: Record<string, any>): any {
  const data = { ...body };

  // Convert date string to full ISO-8601 DateTime
  if (typeof data.date === 'string') {
    const d = new Date(data.date);
    if (!isNaN(d.getTime())) {
      data.date = d.toISOString();
    }
  }

  // Coerce numeric fields that may arrive as strings from form data
  if (data.scoreHome !== undefined) data.scoreHome = Number(data.scoreHome);
  if (data.scoreAway !== undefined) data.scoreAway = Number(data.scoreAway);
  if (data.possession !== undefined) data.possession = Number(data.possession);
  if (data.totalShots !== undefined) data.totalShots = Number(data.totalShots);
  if (data.fouls !== undefined) data.fouls = Number(data.fouls);
  if (data.yellowCards !== undefined) data.yellowCards = Number(data.yellowCards);
  if (data.redCards !== undefined) data.redCards = Number(data.redCards);
  if (data.freeKicks !== undefined) data.freeKicks = Number(data.freeKicks);

  // Coerce boolean
  if (data.isHome === 'true' || data.isHome === true) {
    data.isHome = true;
  } else if (data.isHome === 'false' || data.isHome === false) {
    data.isHome = false;
  }

  return data;
}

// POST /api/v1/matches [ADMIN]
export const createMatch = asyncHandler(async (req: Request, res: Response) => {
  const data = sanitizeMatchData(req.body);
  const match = await prisma.match.create({ data });
  res.status(201).json(ApiResponse.created('Match created', match));
});

// PUT /api/v1/matches/:id [ADMIN]
export const updateMatch = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string, 10);
  if (isNaN(id)) throw ApiError.badRequest('Invalid match ID');

  const data = sanitizeMatchData(req.body);
  const match = await prisma.match.update({ where: { id }, data });
  res.json(ApiResponse.success('Match updated', match));
});

// DELETE /api/v1/matches/:id [ADMIN]
export const deleteMatch = asyncHandler(async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string, 10);
  if (isNaN(id)) throw ApiError.badRequest('Invalid match ID');

  await prisma.match.delete({ where: { id } });
  res.json(ApiResponse.success('Match deleted'));
});

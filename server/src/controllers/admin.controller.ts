import { Request, Response } from 'express';
import { prisma } from '../config/database';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';

// GET /api/v1/admin/stats
export const getAdminStats = asyncHandler(async (_req: Request, res: Response) => {
  const [
    totalPlayers,
    totalMatches,
    wins,
    losses,
    draws,
    goalStats,
    topScorers,
  ] = await Promise.all([
    prisma.player.count({ where: { isActive: true } }),
    prisma.match.count(),
    prisma.match.count({ where: { result: 'WIN' } }),
    prisma.match.count({ where: { result: 'LOSS' } }),
    prisma.match.count({ where: { result: 'DRAW' } }),
    prisma.match.aggregate({ _sum: { scoreHome: true }, where: { isHome: true } }),
    prisma.player.findMany({
      where: { isActive: true },
      orderBy: { goals: 'desc' },
      take: 10,
      select: { id: true, name: true, position: true, goals: true, assists: true, photoUrl: true, jerseyNo: true },
    }),
  ]);

  const totalGoals = goalStats._sum.scoreHome || 0;
  const winRate = totalMatches > 0 ? Math.round((wins / totalMatches) * 100) : 0;

  // Goals per match over last 10 matches for line chart
  const recentMatches = await prisma.match.findMany({
    orderBy: { date: 'desc' },
    take: 10,
    select: {
      id: true,
      date: true,
      opponent: true,
      scoreHome: true,
      scoreAway: true,
      result: true,
      isHome: true,
    },
  });

  res.json(
    ApiResponse.success('Admin stats fetched', {
      overview: { totalPlayers, totalMatches, wins, losses, draws, winRate, totalGoals },
      topScorers,
      recentMatches: recentMatches.reverse(),
    }),
  );
});

// GET /api/v1/admin/activity
export const getRecentActivity = asyncHandler(async (_req: Request, res: Response) => {
  // Return recently created/updated records across entities as activity feed
  const [recentPlayers, recentMatches, recentCoaches] = await Promise.all([
    prisma.player.findMany({
      orderBy: { updatedAt: 'desc' },
      take: 5,
      select: { id: true, name: true, updatedAt: true, createdAt: true },
    }),
    prisma.match.findMany({
      orderBy: { createdAt: 'desc' },
      take: 5,
      select: { id: true, opponent: true, createdAt: true, result: true },
    }),
    prisma.coach.findMany({
      orderBy: { updatedAt: 'desc' },
      take: 3,
      select: { id: true, name: true, updatedAt: true },
    }),
  ]);

  const activity = [
    ...recentPlayers.map((p) => ({ type: 'player', action: 'updated', name: p.name, id: p.id, timestamp: p.updatedAt })),
    ...recentMatches.map((m) => ({ type: 'match', action: 'added', name: `vs ${m.opponent}`, id: m.id, result: m.result, timestamp: m.createdAt })),
    ...recentCoaches.map((c) => ({ type: 'coach', action: 'updated', name: c.name, id: c.id, timestamp: c.updatedAt })),
  ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  res.json(ApiResponse.success('Recent activity fetched', activity));
});

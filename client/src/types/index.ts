// ── API Envelope ────────────────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;
  errors?: string[];
  pagination?: Pagination;
}

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ── Enums ────────────────────────────────────────────────────────
export type Role = 'ADMIN' | 'FAN';
export type Position = 'GK' | 'DEF' | 'MID' | 'FWD';
export type Result = 'WIN' | 'LOSS' | 'DRAW';
export type FixtureStatus = 'UPCOMING' | 'LIVE' | 'COMPLETED' | 'POSTPONED';

// ── User ─────────────────────────────────────────────────────────
export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  createdAt: string;
}

// ── Player ───────────────────────────────────────────────────────
export interface Player {
  id: number;
  name: string;
  jerseyNo: number;
  position: Position;
  nationality: string;
  dateOfBirth: string;
  photoUrl?: string;
  goals: number;
  assists: number;
  matchesPlayed: number;
  rating: number;
  marketValue?: string;
  isActive: boolean;
  stats?: PlayerStat[];
  createdAt: string;
  updatedAt: string;
}

// ── PlayerStat ───────────────────────────────────────────────────
export interface PlayerStat {
  id: number;
  playerId: number;
  matchId: number;
  goals: number;
  assists: number;
  rating: number;
  minutesPlayed: number;
  yellowCards: number;
  redCards: number;
  match?: {
    opponent: string;
    date: string;
    result: Result;
    competition: string;
    scoreHome: number;
    scoreAway: number;
  };
  player?: Pick<Player, 'id' | 'name' | 'jerseyNo' | 'position' | 'photoUrl'>;
}

// ── Match ────────────────────────────────────────────────────────
export interface TimelineEvent {
  minute: number;
  event: 'GOAL' | 'YELLOW_CARD' | 'RED_CARD' | 'SUBSTITUTION' | 'PENALTY';
  player: string;
}

export interface Match {
  id: number;
  opponent: string;
  opponentLogo?: string;
  date: string;
  venue: string;
  isHome: boolean;
  scoreHome: number;
  scoreAway: number;
  result: Result;
  possession: number;
  totalShots: number;
  fouls: number;
  yellowCards: number;
  redCards: number;
  freeKicks: number;
  competition: string;
  timeline?: TimelineEvent[];
  playerStats?: PlayerStat[];
  fixture?: Fixture;
  createdAt: string;
}

// ── Fixture ──────────────────────────────────────────────────────
export interface Fixture {
  id: number;
  matchId: number;
  isHome: boolean;
  stadium: string;
  location: string;
  ticketUrl?: string;
  status: FixtureStatus;
  match?: Match;
}

// ── Coach ────────────────────────────────────────────────────────
export interface Coach {
  id: number;
  name: string;
  photoUrl?: string;
  nationality: string;
  tenureStart: string;
  tenureEnd?: string;
  trophies: number;
  matchesMgd: number;
  wins: number;
  losses: number;
  draws: number;
  isCurrent: boolean;
  bio?: string;
  createdAt: string;
  updatedAt: string;
}

// ── News ─────────────────────────────────────────────────────────
export interface News {
  id: number;
  title: string;
  excerpt: string;
  imageUrl?: string;
  source: string;
  publishedAt: string;
  category: string;
  createdAt: string;
}

// ── Admin Stats ──────────────────────────────────────────────────
export interface AdminStats {
  overview: {
    totalPlayers: number;
    totalMatches: number;
    wins: number;
    losses: number;
    draws: number;
    winRate: number;
    totalGoals: number;
  };
  topScorers: Pick<Player, 'id' | 'name' | 'position' | 'goals' | 'assists' | 'photoUrl' | 'jerseyNo'>[];
  recentMatches: Pick<Match, 'id' | 'date' | 'opponent' | 'scoreHome' | 'scoreAway' | 'result' | 'isHome'>[];
}

export interface ActivityItem {
  type: 'player' | 'match' | 'coach';
  action: string;
  name: string;
  id: number;
  result?: Result;
  timestamp: string;
}

// ── Form Types ───────────────────────────────────────────────────
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  name: string;
  email: string;
  password: string;
}

export interface PlayerForm {
  name: string;
  jerseyNo: number;
  position: Position;
  nationality: string;
  dateOfBirth: string;
  photoUrl?: string;
  goals?: number;
  assists?: number;
  matchesPlayed?: number;
  rating?: number;
  marketValue?: string;
  isActive?: boolean;
}

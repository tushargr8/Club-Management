import type { Position, Result, FixtureStatus } from '@/types';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export const Badge = ({ children, className = '' }: BadgeProps) => (
  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}>
    {children}
  </span>
);

export const PositionBadge = ({ position }: { position: Position }) => {
  const map: Record<Position, { label: string; cls: string }> = {
    GK: { label: 'GK', cls: 'badge-gk' },
    DEF: { label: 'DEF', cls: 'badge-def' },
    MID: { label: 'MID', cls: 'badge-mid' },
    FWD: { label: 'FWD', cls: 'badge-fwd' },
  };
  const { label, cls } = map[position];
  return <Badge className={cls}>{label}</Badge>;
};

export const ResultBadge = ({ result }: { result: Result }) => {
  const map: Record<Result, { label: string; cls: string }> = {
    WIN: { label: 'W', cls: 'badge-win' },
    LOSS: { label: 'L', cls: 'badge-loss' },
    DRAW: { label: 'D', cls: 'badge-draw' },
  };
  const { label, cls } = map[result];
  return <Badge className={cls}>{label}</Badge>;
};

export const FixtureStatusBadge = ({ status }: { status: FixtureStatus }) => {
  const map: Record<FixtureStatus, { label: string; cls: string }> = {
    UPCOMING: { label: 'Upcoming', cls: 'badge-upcoming' },
    LIVE: { label: '● LIVE', cls: 'badge-live' },
    COMPLETED: { label: 'Completed', cls: 'badge-completed' },
    POSTPONED: { label: 'Postponed', cls: 'badge-postponed' },
  };
  const { label, cls } = map[status];
  return <Badge className={cls}>{label}</Badge>;
};

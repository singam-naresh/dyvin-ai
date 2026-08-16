import type { ReactNode } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import type { Trend } from '@/types';
import { cn, statusColor, statusLabel, trendSign } from '@/lib/format';

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium capitalize', statusColor(status), className)}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
      {statusLabel(status)}
    </span>
  );
}

export function TrendBadge({ trend, className }: { trend: Trend; className?: string }) {
  const Icon = trend.direction === 'up' ? TrendingUp : trend.direction === 'down' ? TrendingDown : Minus;
  const color = trend.direction === 'up' ? 'text-success-600' : trend.direction === 'down' ? 'text-danger-600' : 'text-ink-500';
  return (
    <span className={cn('inline-flex items-center gap-1 text-xs font-medium tnum', color, className)}>
      <Icon className="w-3.5 h-3.5" strokeWidth={2.25} />
      {trendSign(trend)}
    </span>
  );
}

export function Pill({ children, tone = 'neutral', className }: { children: ReactNode; tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger'; className?: string }) {
  const tones: Record<string, string> = {
    neutral: 'text-ink-600 bg-ink-100 border-ink-200',
    accent: 'text-accent-600 bg-accent-50 border-accent-200',
    success: 'text-success-600 bg-success-50 border-success-500/20',
    warning: 'text-warning-600 bg-warning-50 border-warning-500/20',
    danger: 'text-danger-600 bg-danger-50 border-danger-500/20',
  };
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border', tones[tone], className)}>
      {children}
    </span>
  );
}

export function SeverityBadge({ severity }: { severity: string }) {
  return <StatusBadge status={severity} />;
}

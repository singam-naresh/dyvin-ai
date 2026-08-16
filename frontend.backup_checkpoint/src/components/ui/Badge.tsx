import React, { type ReactNode } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@lib/utils';
import { statusColor, statusLabel, trendSign, type Trend } from '@lib/format';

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
  const color = trend.direction === 'up' ? 'text-success' : trend.direction === 'down' ? 'text-danger' : 'text-muted-foreground';
  return (
    <span className={cn('inline-flex items-center gap-1 text-xs font-medium tnum', color, className)}>
      <Icon className="w-3.5 h-3.5" strokeWidth={2.25} />
      {trendSign(trend)}
    </span>
  );
}

export function Pill({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode;
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
  className?: string;
}) {
  const tones: Record<string, string> = {
    neutral: 'text-ink-600 bg-ink-100 border-ink-200',
    accent: 'text-accent-600 bg-accent-50 border-accent-200',
    success: 'text-success bg-success-subtle border-success/20',
    warning: 'text-warning bg-warning-subtle border-warning/20',
    danger: 'text-danger bg-danger-subtle border-danger/20',
  };
  return (
    <span className={cn('inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border', tones[tone], className)}>
      {children}
    </span>
  );
}

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'outline' | 'brand';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
}

export function Badge({ className, variant = 'default', size = 'md', dot, children, ...props }: BadgeProps) {
  const variants: Record<string, string> = {
    default: 'bg-primary/10 text-primary border-primary/20',
    secondary: 'bg-muted text-muted-foreground border-border',
    success: 'bg-success-subtle text-success border-success/20',
    warning: 'bg-warning-subtle text-warning border-warning/20',
    danger: 'bg-danger-subtle text-danger border-danger/20',
    info: 'bg-info-subtle text-info border-info/20',
    outline: 'border border-border text-foreground bg-transparent',
    brand: 'bg-brand-500/10 text-brand-600 border-brand-500/20',
  };
  const sizes: Record<string, string> = {
    sm: 'text-[10px] px-1.5 py-0.5',
    md: 'text-xs px-2 py-0.5',
    lg: 'text-sm px-2.5 py-1',
  };

  return (
    <span className={cn('inline-flex items-center gap-1 rounded font-medium border transition-colors', variants[variant], sizes[size], className)} {...props}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />}
      {children}
    </span>
  );
}

import { type TrendDirection } from '@/types';

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function trendColor(trend: { direction: TrendDirection; value: number }): string {
  if (trend.direction === 'up') return 'text-success-600';
  if (trend.direction === 'down') return 'text-danger-600';
  return 'text-ink-500';
}

export function trendArrow(trend: { direction: TrendDirection; value: number }): string {
  if (trend.direction === 'up') return '↑';
  if (trend.direction === 'down') return '↓';
  return '→';
}

export function trendSign(trend: { direction: TrendDirection; value: number }): string {
  const v = trend.value.toFixed(1);
  if (trend.direction === 'down') return `−${v}%`;
  return `+${v}%`;
}

export function formatNum(n: number): string {
  return n.toLocaleString('en-US');
}

export function statusColor(status: string): string {
  const map: Record<string, string> = {
    strong: 'text-success-600 bg-success-50',
    moderate: 'text-info-600 bg-info-50',
    weak: 'text-warning-600 bg-warning-50',
    emerging: 'text-accent-600 bg-accent-50',
    active: 'text-success-600 bg-success-50',
    idle: 'text-ink-500 bg-ink-100',
    error: 'text-danger-600 bg-danger-50',
    paused: 'text-ink-500 bg-ink-100',
    open: 'text-warning-600 bg-warning-50',
    in_progress: 'text-info-600 bg-info-50',
    done: 'text-success-600 bg-success-50',
    dismissed: 'text-ink-400 bg-ink-100',
    ready: 'text-success-600 bg-success-50',
    generating: 'text-info-600 bg-info-50',
    scheduled: 'text-accent-600 bg-accent-50',
    draft: 'text-ink-500 bg-ink-100',
    critical: 'text-danger-600 bg-danger-50',
    high: 'text-danger-600 bg-danger-50',
    medium: 'text-warning-600 bg-warning-50',
    low: 'text-info-600 bg-info-50',
    info: 'text-ink-500 bg-ink-100',
    investigating: 'text-warning-600 bg-warning-50',
    resolved: 'text-success-600 bg-success-50',
  };
  return map[status] ?? 'text-ink-500 bg-ink-100';
}

export function statusLabel(status: string): string {
  const map: Record<string, string> = {
    in_progress: 'In Progress',
    open: 'Open',
    done: 'Done',
    dismissed: 'Dismissed',
    strong: 'Strong',
    moderate: 'Moderate',
    weak: 'Weak',
    emerging: 'Emerging',
    active: 'Active',
    idle: 'Idle',
    error: 'Error',
    paused: 'Paused',
    ready: 'Ready',
    generating: 'Generating',
    scheduled: 'Scheduled',
    draft: 'Draft',
    critical: 'Critical',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    info: 'Info',
    investigating: 'Investigating',
    resolved: 'Resolved',
  };
  return map[status] ?? status;
}

export function urgencyColor(urgency: string): string {
  const map: Record<string, string> = {
    now: 'text-danger-600 bg-danger-50 border-danger-500/20',
    week: 'text-warning-600 bg-warning-50 border-warning-500/20',
    month: 'text-info-600 bg-info-50 border-info-500/20',
    quarter: 'text-ink-500 bg-ink-100 border-ink-200',
  };
  return map[urgency] ?? 'text-ink-500 bg-ink-100 border-ink-200';
}

export function urgencyLabel(urgency: string): string {
  const map: Record<string, string> = {
    now: 'Act Now',
    week: 'This Week',
    month: 'This Month',
    quarter: 'This Quarter',
  };
  return map[urgency] ?? urgency;
}

export function impactColor(impact: string): string {
  const map: Record<string, string> = {
    high: 'text-danger-600',
    medium: 'text-warning-600',
    low: 'text-ink-500',
  };
  return map[impact] ?? 'text-ink-500';
}

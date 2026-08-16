export type TrendDirection = 'up' | 'down' | 'flat' | 'neutral';

export interface Trend {
  direction: TrendDirection;
  value: number;
}

export function trendColor(trend: { direction: TrendDirection; value: number }): string {
  if (trend.direction === 'up') return 'text-success';
  if (trend.direction === 'down') return 'text-danger';
  return 'text-ink-500';
}

export function trendArrow(trend: { direction: TrendDirection; value: number }): string {
  if (trend.direction === 'up') return '↑';
  if (trend.direction === 'down') return '↓';
  return '→';
}

export function trendSign(trend: { direction: TrendDirection; value: number }): string {
  const v = Math.abs(trend.value).toFixed(1);
  if (trend.direction === 'down') return `−${v}%`;
  if (trend.direction === 'up') return `+${v}%`;
  return `${v}%`;
}

export function formatNum(n: number): string {
  return n.toLocaleString('en-US');
}

export function statusColor(status: string): string {
  const map: Record<string, string> = {
    strong: 'text-success bg-success/10',
    moderate: 'text-info bg-info/10',
    weak: 'text-warning bg-warning/10',
    emerging: 'text-accent-600 bg-accent-50',
    active: 'text-success bg-success/10',
    idle: 'text-ink-500 bg-ink-100',
    error: 'text-danger bg-danger/10',
    paused: 'text-ink-500 bg-ink-100',
    open: 'text-warning bg-warning/10',
    in_progress: 'text-info bg-info/10',
    done: 'text-success bg-success/10',
    dismissed: 'text-ink-400 bg-ink-100',
    ready: 'text-success bg-success/10',
    generating: 'text-info bg-info/10',
    scheduled: 'text-accent-600 bg-accent-50',
    draft: 'text-ink-500 bg-ink-100',
    critical: 'text-danger bg-danger/10',
    high: 'text-danger bg-danger/10',
    medium: 'text-warning bg-warning/10',
    low: 'text-info bg-info/10',
    info: 'text-ink-500 bg-ink-100',
    investigating: 'text-warning bg-warning/10',
    resolved: 'text-success bg-success/10',
  };
  return map[status.toLowerCase()] ?? 'text-ink-500 bg-ink-100';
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
  return map[status.toLowerCase()] ?? status;
}

export function urgencyColor(urgency: string): string {
  const map: Record<string, string> = {
    now: 'text-danger bg-danger/10 border-danger/20',
    week: 'text-warning bg-warning/10 border-warning/20',
    month: 'text-info bg-info/10 border-info/20',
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
    high: 'text-danger',
    medium: 'text-warning',
    low: 'text-ink-500',
  };
  return map[impact] ?? 'text-ink-500';
}

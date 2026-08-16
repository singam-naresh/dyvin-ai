import React from 'react';
import { cn } from '@lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export interface MetricItem {
  id: string;
  label: string;
  value: string;
  change?: string;
  direction?: 'up' | 'down' | 'neutral';
  period?: string;
}

export function Metric({ item, compact = false }: { item: MetricItem; compact?: boolean }) {
  const Icon = item.direction === 'up' ? TrendingUp : item.direction === 'down' ? TrendingDown : Minus;
  const changeColor = item.direction === 'up' ? 'text-success' : item.direction === 'down' ? 'text-danger' : 'text-muted-foreground';

  return (
    <div className={cn('flex flex-col gap-1', compact ? 'py-0' : 'py-1')}>
      <span className="text-xs font-medium text-muted-foreground leading-tight">{item.label}</span>
      <div className="flex items-baseline gap-2">
        <span className="text-xl font-bold text-foreground font-mono leading-none">{item.value}</span>
        {item.change && (
          <span className={cn('inline-flex items-center gap-0.5 text-xs font-semibold font-mono', changeColor)}>
            <Icon className="w-3.5 h-3.5" />
            {item.change}
          </span>
        )}
      </div>
      {!compact && item.period && (
        <span className="text-[11px] text-muted-foreground leading-tight">{item.period}</span>
      )}
    </div>
  );
}

export function MetricRail({ items }: { items: MetricItem[] }) {
  return (
    <div className="flex items-stretch divide-x divide-border overflow-x-auto">
      {items.map((item) => (
        <div key={item.id} className="flex-1 px-6 py-4 min-w-[140px]">
          <Metric item={item} compact />
        </div>
      ))}
    </div>
  );
}

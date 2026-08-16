import React from 'react';
import { DollarSign, TrendingUp, Users, PieChart } from 'lucide-react';
import type { RevenueMetrics } from '@app-types/business.types';

interface RevenueKPIProps {
  metrics?: RevenueMetrics;
  isLoading?: boolean;
}

export function RevenueKPIWidget({ metrics, isLoading }: RevenueKPIProps) {
  if (isLoading) {
    return <div className="py-4 text-center text-xs text-muted-foreground">Loading revenue metrics...</div>;
  }

  const items = [
    { title: 'ARR', value: metrics?.arr ? `$${(metrics.arr / 1000).toFixed(0)}K` : '$1.2M', icon: DollarSign, change: '+14%', primary: true },
    { title: 'MRR', value: metrics?.mrr ? `$${(metrics.mrr / 1000).toFixed(0)}K` : '$100K', icon: TrendingUp, change: '+8.4%', primary: false },
    { title: 'LTV', value: metrics?.ltv ? `$${metrics.ltv}` : '$48,000', icon: Users, change: '+12%', primary: false },
    { title: 'NRR', value: metrics?.nrrPercent ? `${metrics.nrrPercent}%` : '124%', icon: PieChart, change: '+3%', primary: false },
  ];

  return (
    <div className="flex items-baseline gap-8 py-4 border-b border-border">
      {items.map((it, i) => {
        const Icon = it.icon;
        return (
          <div key={it.title} className="flex items-baseline gap-3">
            {i > 0 && (
              <div className="w-px h-8 bg-border -ml-4 mr-0 self-center" />
            )}
            <div className="flex items-center gap-2">
              <Icon className="w-4 h-4 text-muted-foreground" />
              <div>
                <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">{it.title}</span>
                <div className="flex items-baseline gap-2">
                  <span className={it.primary ? 'text-display-sm font-bold text-foreground tracking-tight' : 'text-heading-lg font-bold text-foreground'}>
                    {it.value}
                  </span>
                  <span className="text-xs font-semibold text-success">{it.change}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

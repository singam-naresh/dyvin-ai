import type { Kpi } from '@/types';
import { TrendBadge } from '@/ui/Badge';
import { Sparkline } from '@/ui/Charts';
import { cn } from '@/lib/format';

export function Metric({ kpi, compact = false }: { kpi: Kpi; compact?: boolean }) {
  return (
    <div className={cn('flex flex-col gap-1', compact ? 'py-0' : 'py-1')}>
      <span className="text-xs font-medium text-ink-500 leading-tight">{kpi.label}</span>
      <div className="flex items-baseline gap-2">
        <span className="text-xl font-semibold text-ink-900 tnum leading-none">{kpi.value}</span>
        <TrendBadge trend={kpi.trend} />
      </div>
      {!compact && <span className="text-xs text-ink-400 leading-tight">{kpi.period}</span>}
      {kpi.spark && kpi.spark.length > 0 && (
        <div className="mt-1">
          <Sparkline data={kpi.spark} color="#2E6A9C" width={120} height={28} />
        </div>
      )}
    </div>
  );
}

export function MetricRail({ items }: { items: Kpi[] }) {
  return (
    <div className="flex items-stretch divide-x divide-ink-200">
      {items.map((kpi) => (
        <div key={kpi.id} className="flex-1 px-6 py-4 min-w-0">
          <Metric kpi={kpi} compact />
        </div>
      ))}
    </div>
  );
}

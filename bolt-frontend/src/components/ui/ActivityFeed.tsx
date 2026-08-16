import { CheckCircle2, Info, AlertTriangle, XCircle } from 'lucide-react';
import type { ActivityItem } from '@/types';
import { cn } from '@/lib/format';

const typeConfig: Record<string, { icon: typeof CheckCircle2; color: string }> = {
  success: { icon: CheckCircle2, color: 'text-success-600' },
  info: { icon: Info, color: 'text-info-600' },
  warning: { icon: AlertTriangle, color: 'text-warning-600' },
  error: { icon: XCircle, color: 'text-danger-600' },
};

export function ActivityFeed({ items }: { items: ActivityItem[] }) {
  return (
    <div className="flex flex-col">
      {items.map((item, i) => {
        const cfg = typeConfig[item.type] ?? typeConfig.info;
        const Icon = cfg.icon;
        return (
          <div key={item.id} className="flex items-start gap-3 py-2.5 animate-rise-in" style={{ animationDelay: `${i * 30}ms` }}>
            <Icon className={cn('w-4 h-4 mt-0.5 shrink-0', cfg.color)} />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-ink-700 leading-snug">
                <span className="font-medium text-ink-900">{item.actor}</span> {item.action}{' '}
                <span className="text-ink-600">{item.target}</span>
              </p>
              <span className="text-xs text-ink-400">{item.time}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Timeline({ items }: { items: { id: string; time: string; label: string; description?: string; tone?: 'default' | 'success' | 'warning' | 'danger' }[] }) {
  const toneColor: Record<string, string> = {
    default: 'bg-ink-300',
    success: 'bg-success-500',
    warning: 'bg-warning-500',
    danger: 'bg-danger-500',
  };
  return (
    <div className="relative pl-6">
      <div className="absolute left-[5px] top-1 bottom-1 w-px bg-ink-200" />
      {items.map((item, i) => (
        <div key={item.id} className="relative pb-5 last:pb-0 animate-rise-in" style={{ animationDelay: `${i * 50}ms` }}>
          <span className={cn('absolute left-[-22px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white', toneColor[item.tone ?? 'default'])} />
          <span className="text-xs text-ink-400 tnum">{item.time}</span>
          <p className="text-sm font-medium text-ink-900 mt-0.5">{item.label}</p>
          {item.description && <p className="text-sm text-ink-500 mt-0.5">{item.description}</p>}
        </div>
      ))}
    </div>
  );
}

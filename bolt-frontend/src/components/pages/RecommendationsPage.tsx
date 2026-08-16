import { useState } from 'react';
import { CheckCircle2, Circle, Clock, XCircle, ChevronRight, Lightbulb } from 'lucide-react';
import { PageHeader, Panel, Toolbar, SegmentedControl, SearchField } from '@/ui/Layout';
import { EmptyState } from '@/ui/Feedback';
import { DetailDrawer } from '@/ui/Overlays';
import { TrendBadge, StatusBadge, Pill } from '@/ui/Badge';
import { ProgressBar } from '@/ui/Charts';
import { recommendations } from '@/data';
import type { RecommendationRow } from '@/types';
import { cn, urgencyColor, urgencyLabel, impactColor, statusColor, statusLabel } from '@/lib/format';

const statusIcons: Record<string, typeof CheckCircle2> = {
  open: Circle,
  in_progress: Clock,
  done: CheckCircle2,
  dismissed: XCircle,
};

export function RecommendationsPage() {
  const [filter, setFilter] = useState('open');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<RecommendationRow | null>(null);

  const filtered = recommendations.filter((r) => {
    const matchFilter = filter === 'all' || r.status === filter;
    const matchSearch = !search || r.title.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const counts = {
    all: recommendations.length,
    open: recommendations.filter((r) => r.status === 'open').length,
    in_progress: recommendations.filter((r) => r.status === 'in_progress').length,
    done: recommendations.filter((r) => r.status === 'done').length,
    dismissed: recommendations.filter((r) => r.status === 'dismissed').length,
  };

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Recommendations"
        description="Operational decision queue — ranked by impact, urgency, and confidence."
      />

      {/* FOCAL: Decision queue */}
      <Panel padded={false}>
        <div className="px-6 pt-5 pb-3 border-b border-ink-100 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-1">
            {(['all', 'open', 'in_progress', 'done', 'dismissed'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 text-sm font-medium border-b-2 -mb-px transition-colors',
                  filter === s ? 'text-ink-900 border-accent-500' : 'text-ink-500 border-transparent hover:text-ink-700',
                )}
              >
                {statusLabel(s)}
                <span className={cn('text-xs tnum px-1.5 py-0.5 rounded', filter === s ? 'bg-accent-50 text-accent-600' : 'bg-ink-100 text-ink-500')}>
                  {counts[s]}
                </span>
              </button>
            ))}
          </div>
          <SearchField value={search} onChange={setSearch} placeholder="Search recommendations…" className="w-56" />
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={<Lightbulb className="w-6 h-6" />} title="No recommendations" description="No items match the current filter." />
        ) : (
          <div className="divide-y divide-ink-100">
            {filtered.map((rec, i) => {
              const Icon = statusIcons[rec.status] ?? Circle;
              return (
                <div
                  key={rec.id}
                  onClick={() => setSelected(rec)}
                  className="flex items-start gap-4 px-6 py-4 hover:bg-ink-50 cursor-pointer transition-colors animate-rise-in"
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  <Icon className={cn('w-5 h-5 mt-0.5 shrink-0', statusColor(rec.status).split(' ')[0])} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink-900 leading-snug">{rec.title}</p>
                    <p className="text-sm text-ink-500 mt-1 leading-relaxed">{rec.rationale}</p>
                    <div className="flex items-center gap-2 mt-2.5 flex-wrap">
                      <Pill tone={rec.impact === 'high' ? 'danger' : rec.impact === 'medium' ? 'warning' : 'neutral'}>
                        {rec.impact} impact
                      </Pill>
                      <span className={cn('inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium border', urgencyColor(rec.urgency))}>
                        {urgencyLabel(rec.urgency)}
                      </span>
                      <span className="text-xs text-ink-400">{rec.evidence.length} evidence points</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-ink-400">Confidence</span>
                      <span className="text-sm font-semibold text-ink-900 tnum">{rec.confidence}%</span>
                    </div>
                    <div className="w-24"><ProgressBar value={rec.confidence} color="#2E6A9C" /></div>
                    <ChevronRight className="w-4 h-4 text-ink-300 mt-1" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Panel>

      {/* Detail drawer */}
      <DetailDrawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
        subtitle="Recommendation detail"
        width={560}
        footer={
          <>
            <button className="px-3 py-1.5 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">Dismiss</button>
            <button className="px-3 py-1.5 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">Mark In Progress</button>
          </>
        }
      >
        {selected && (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-xs text-ink-500">Impact</span>
                <span className={cn('text-sm font-semibold', impactColor(selected.impact))}>{selected.impact}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-ink-500">Urgency</span>
                <span className="text-sm font-semibold text-ink-900">{urgencyLabel(selected.urgency)}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-ink-500">Confidence</span>
                <span className="text-sm font-semibold text-ink-900 tnum">{selected.confidence}%</span>
              </div>
            </div>
            <div className="border-t border-ink-100 pt-4">
              <span className="text-xs text-ink-500 uppercase tracking-wide">Rationale</span>
              <p className="text-sm text-ink-700 mt-2 leading-relaxed">{selected.rationale}</p>
            </div>
            <div className="border-t border-ink-100 pt-4">
              <span className="text-xs text-ink-500 uppercase tracking-wide">Supporting Evidence</span>
              <div className="flex flex-col gap-2 mt-2">
                {selected.evidence.map((e, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-ink-700">
                    <span className="w-1 h-1 rounded-full bg-accent-500 mt-2 shrink-0" />
                    {e}
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-ink-100 pt-4">
              <span className="text-xs text-ink-500 uppercase tracking-wide">Status</span>
              <div className="mt-2"><StatusBadge status={selected.status} /></div>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}

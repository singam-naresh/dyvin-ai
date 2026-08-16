import React, { useState } from 'react';
import { CheckCircle2, Circle, Clock, XCircle, ChevronRight, Lightbulb } from 'lucide-react';
import { PageHeader, Panel, SearchField } from '@components/ui/Layout';
import { EmptyState } from '@components/ui/Feedback';
import { DetailDrawer } from '@components/ui/Overlays';
import { StatusBadge, Pill } from '@components/ui/Badge';
import { ProgressBar } from '@components/ui/Charts';
import { useAiSearchRecommendations, useExecuteGeoAction } from '@hooks/useAiSearch';
import { cn } from '@lib/utils';
import { urgencyColor, urgencyLabel, impactColor, statusColor, statusLabel } from '@lib/format';
import type { RecommendationRow } from '../../types/bolt';

const statusIcons: Record<string, typeof CheckCircle2> = {
  open: Circle,
  in_progress: Clock,
  done: CheckCircle2,
  dismissed: XCircle,
};

export default function RecommendationsPage() {
  const [filter, setFilter] = useState('open');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<RecommendationRow | null>(null);

  const { data: apiRecs } = useAiSearchRecommendations();
  const executeActionMutation = useExecuteGeoAction();

  const fallbackRecommendations: RecommendationRow[] = [
    { id: 'r1', title: 'Expand query coverage for "AI search analytics" cluster', rationale: 'Visibility dropped 3.2% while competitors gained. Commercial queries under-served.', impact: 'high', urgency: 'now', confidence: 92, status: 'open', evidence: ['Query volume up 18% in core segment', 'Proficient.ai gained +5.2% share', '3 key commercial keywords unindexed'] },
    { id: 'r2', title: 'Strengthen citation authority on Gartner and Forrester', rationale: 'Authority citations drive 38% of model visibility.', impact: 'high', urgency: 'week', confidence: 87, status: 'open', evidence: ['Gartner citations correlate with 44% of GPT-4o rank', '2 broken references detected'] },
    { id: 'r3', title: 'Optimize content for Gemini 1.5 formatting', rationale: 'Gemini share declining but still 18% of citations. Formatting mismatch detected.', impact: 'medium', urgency: 'week', confidence: 74, status: 'in_progress', evidence: ['Gemini prefers schema.org JSON-LD formatting', 'Current pages rely on HTML tables'] },
    { id: 'r4', title: 'Publish comparison guide vs. Cresta', rationale: 'Cresta visibility growing in enterprise space.', impact: 'medium', urgency: 'month', confidence: 68, status: 'open', evidence: ['14 customer queries asking "Dyvin vs Cresta"', 'No official comparison page indexed'] },
    { id: 'r5', title: 'Update Wikipedia domain reference citations', rationale: 'Wikipedia citations improved Perplexity rank by 14%.', impact: 'low', urgency: 'quarter', confidence: 61, status: 'done', evidence: ['Wikipedia citation created W14', 'Perplexity rank improved from #4 to #2'] },
  ];

  const recommendationsList: RecommendationRow[] = apiRecs?.map((r: any) => ({
    id: r.id,
    title: r.title,
    rationale: r.rationale || r.description,
    impact: r.impact || 'medium',
    urgency: r.urgency || 'week',
    confidence: r.confidenceScore ?? 85,
    status: r.status || 'open',
    evidence: r.evidence || ['API telemetry verified', 'Model rank scan completed'],
  })) ?? fallbackRecommendations;

  const filtered = recommendationsList.filter((r) => {
    const matchFilter = filter === 'all' || r.status === filter;
    const matchSearch = !search || r.title.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const counts = {
    all: recommendationsList.length,
    open: recommendationsList.filter((r) => r.status === 'open').length,
    in_progress: recommendationsList.filter((r) => r.status === 'in_progress').length,
    done: recommendationsList.filter((r) => r.status === 'done').length,
    dismissed: recommendationsList.filter((r) => r.status === 'dismissed').length,
  };

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Recommendations"
        description="Operational decision queue — ranked by impact, urgency, and confidence."
      />

      <Panel padded={false}>
        <div className="px-6 pt-5 pb-3 border-b border-ink-100 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-1">
            {(['all', 'open', 'in_progress', 'done', 'dismissed'] as const).map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 text-sm font-medium border-b-2 -mb-px transition-colors',
                  filter === s ? 'text-ink-900 border-accent-500' : 'text-ink-500 border-transparent hover:text-ink-700'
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

      <DetailDrawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
        subtitle="Recommendation detail"
        width={560}
        footer={
          <>
            <button className="px-3 py-1.5 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">Dismiss</button>
            <button
              onClick={() => {
                if (selected) executeActionMutation.mutate(selected.title);
                setSelected(null);
              }}
              className="px-3 py-1.5 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors"
            >
              Execute Action
            </button>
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

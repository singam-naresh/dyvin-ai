import React, { useState } from 'react';
import { Plus, GitCompare } from 'lucide-react';
import { PageHeader, Panel, Toolbar, SearchField, SegmentedControl } from '@components/ui/Layout';
import { DataTable, type Column } from '@components/ui/DataTable';
import { TrendBadge, StatusBadge } from '@components/ui/Badge';
import { DetailDrawer } from '@components/ui/Overlays';
import { EmptyState } from '@components/ui/Feedback';
import { HBarChart, ProgressBar } from '@components/ui/Charts';
import { useAiSearchCompetitors } from '@hooks/useAiSearch';
import { statusColor, statusLabel } from '@lib/format';
import { cn } from '@lib/utils';
import type { CompetitorRow } from '../../types/bolt';

export default function CustomerIntelligencePage() {
  const [search, setSearch] = useState('');
  const [threatFilter, setThreatFilter] = useState('all');
  const [selected, setSelected] = useState<CompetitorRow | null>(null);

  const { data: apiCompetitors } = useAiSearchCompetitors();

  const fallbackCompetitors: CompetitorRow[] = [
    { id: 'c1', name: 'Proficient', domain: 'proficient.ai', visibility: 72, delta: { direction: 'up', value: 5.2 }, share: 24, threat: 'high', momentum: 68, topGap: 'AI search analytics queries' },
    { id: 'c2', name: 'Lumigo', domain: 'lumigo.io', visibility: 64, delta: { direction: 'up', value: 3.1 }, share: 19, threat: 'medium', momentum: 54, topGap: 'LLM optimization workflows' },
    { id: 'c3', name: 'Cresta', domain: 'cresta.com', visibility: 58, delta: { direction: 'up', value: 0.4 }, share: 16, threat: 'low', momentum: 42, topGap: 'Real-time agent guidance' },
    { id: 'c4', name: 'Profound', domain: 'profound.com', visibility: 51, delta: { direction: 'down', value: 2.1 }, share: 12, threat: 'low', momentum: 35, topGap: 'Enterprise governance controls' },
    { id: 'c5', name: 'GEO.ai', domain: 'geo.ai', visibility: 48, delta: { direction: 'up', value: 7.8 }, share: 11, threat: 'critical', momentum: 82, topGap: 'Generative search optimization' },
  ];

  const competitorsList: CompetitorRow[] = apiCompetitors?.map((c: any) => ({
    id: c.id || c.name,
    name: c.name,
    domain: c.domain || `${c.name.toLowerCase()}.com`,
    visibility: c.visibilityScore ?? 60,
    delta: { direction: (c.change ?? 0) >= 0 ? 'up' : 'down', value: Math.abs(c.change ?? 4.1) },
    share: c.marketShare ?? 15,
    threat: c.threatLevel || 'medium',
    momentum: c.momentumScore ?? 55,
    topGap: c.topGap || 'Commercial search queries',
  })) ?? fallbackCompetitors;

  const filtered = competitorsList.filter((c) => {
    const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.domain.toLowerCase().includes(search.toLowerCase());
    const matchThreat = threatFilter === 'all' || c.threat === threatFilter;
    return matchSearch && matchThreat;
  });

  const columns: Column<CompetitorRow>[] = [
    {
      key: 'name',
      header: 'Competitor',
      width: '20%',
      render: (r) => (
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-7 h-7 rounded bg-ink-100 text-ink-600 text-xs font-semibold shrink-0">
            {r.name.slice(0, 2).toUpperCase()}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-medium text-ink-900 truncate">{r.name}</span>
            <span className="text-xs text-ink-400 truncate">{r.domain}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'visibility',
      header: 'Visibility',
      align: 'right',
      render: (r) => (
        <div className="flex items-center justify-end gap-2">
          <div className="w-16"><ProgressBar value={r.visibility} color="#2E6A9C" /></div>
          <span className="font-medium text-ink-900 tnum w-10 text-right">{r.visibility}%</span>
        </div>
      ),
    },
    { key: 'delta', header: 'Trend', align: 'right', render: (r) => <TrendBadge trend={r.delta} /> },
    { key: 'share', header: 'Market Share', align: 'right', render: (r) => <span className="tnum text-ink-700">{r.share}%</span> },
    {
      key: 'momentum',
      header: 'Momentum',
      align: 'right',
      render: (r) => (
        <div className="flex items-center justify-end gap-2">
          <div className="w-12"><ProgressBar value={r.momentum} color={r.momentum > 60 ? '#EF4444' : r.momentum > 40 ? '#F59E0B' : '#9BA3B0'} /></div>
          <span className="tnum text-ink-700 w-8 text-right">{r.momentum}</span>
        </div>
      ),
    },
    { key: 'threat', header: 'Threat', align: 'center', render: (r) => <StatusBadge status={r.threat} /> },
    { key: 'gap', header: 'Top Gap', render: (r) => <span className="text-ink-600 text-sm">{r.topGap}</span> },
  ];

  const comparisonBars = competitorsList.map((c) => ({ label: c.name, value: c.visibility }));

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Competitor Intelligence"
        description="Competitive positioning, movement, and threats across the AI visibility landscape."
        actions={
          <Toolbar>
            <button className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">
              <GitCompare className="w-4 h-4" /> Compare
            </button>
            <button className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">
              <Plus className="w-4 h-4" /> Add Competitor
            </button>
          </Toolbar>
        }
      />

      <Panel padded={false} className="overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-x divide-ink-200">
          <div className="p-6">
            <h3 className="text-base font-semibold text-ink-900 mb-1">Visibility Comparison</h3>
            <p className="text-sm text-ink-500 mb-5">Your position vs. monitored competitors</p>
            <HBarChart items={comparisonBars} color="#2E6A9C" />
            <div className="mt-4 pt-4 border-t border-ink-100 flex items-center gap-2 text-sm text-ink-500">
              <span className="font-medium text-ink-900">Dyvin AI: 76%</span>
              <span className="text-ink-300">·</span>
              <span className="text-success">+14% QoQ</span>
            </div>
          </div>
          <div className="p-6 flex flex-col gap-4">
            <h3 className="text-base font-semibold text-ink-900">Threat Summary</h3>
            <div className="grid grid-cols-2 gap-3">
              {(['critical', 'high', 'medium', 'low'] as const).map((threat) => {
                const count = competitorsList.filter((c) => c.threat === threat).length;
                return (
                  <div key={threat} className={cn('flex flex-col gap-1 p-4 rounded-md border', statusColor(threat) === 'text-danger bg-danger/10' ? 'border-danger/20 bg-danger/10' : statusColor(threat) === 'text-warning bg-warning/10' ? 'border-warning/20 bg-warning/10' : 'border-ink-200 bg-ink-50')}>
                    <span className={cn('text-2xl font-semibold tnum', statusColor(threat).split(' ')[0])}>{count}</span>
                    <span className="text-sm text-ink-600">{statusLabel(threat)} threat</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-2 p-4 bg-ink-50 border border-ink-200 rounded-md">
              <p className="text-sm text-ink-700 leading-relaxed">
                <span className="font-medium text-ink-900">GEO.ai</span> shows the highest momentum (+7.8%) in your core query space. Defensive content recommended in overlapping commercial clusters.
              </p>
            </div>
          </div>
        </div>
      </Panel>

      <Panel padded={false}>
        <div className="px-6 pt-5 pb-3 flex items-center justify-between gap-4 flex-wrap">
          <h3 className="text-base font-semibold text-ink-900">Competitor Registry</h3>
          <Toolbar>
            <SearchField value={search} onChange={setSearch} placeholder="Search competitors…" className="w-56" />
            <SegmentedControl
              options={[{ id: 'all', label: 'All' }, { id: 'critical', label: 'Critical' }, { id: 'high', label: 'High' }, { id: 'medium', label: 'Medium' }, { id: 'low', label: 'Low' }]}
              value={threatFilter}
              onChange={setThreatFilter}
            />
          </Toolbar>
        </div>
        <DataTable
          columns={columns}
          rows={filtered}
          onRowClick={setSelected}
          empty={<EmptyState title="No competitors found" description="Try adjusting your filters." />}
        />
      </Panel>

      <DetailDrawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name ?? ''}
        subtitle={selected?.domain}
        footer={
          <>
            <button className="px-3 py-1.5 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">Dismiss</button>
            <button className="px-3 py-1.5 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">Create Strategy</button>
          </>
        }
      >
        {selected && (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-xs text-ink-500">Visibility</span>
                <span className="text-xl font-semibold text-ink-900 tnum">{selected.visibility}%</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-ink-500">Market Share</span>
                <span className="text-xl font-semibold text-ink-900 tnum">{selected.share}%</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-ink-500">Momentum</span>
                <span className="text-xl font-semibold text-ink-900 tnum">{selected.momentum}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-ink-500">Threat Level</span>
                <StatusBadge status={selected.threat} />
              </div>
            </div>
            <div className="border-t border-ink-100 pt-4">
              <span className="text-xs text-ink-500 uppercase tracking-wide">Top Gap</span>
              <p className="text-sm text-ink-700 mt-1">{selected.topGap}</p>
            </div>
            <div className="border-t border-ink-100 pt-4">
              <span className="text-xs text-ink-500 uppercase tracking-wide">Trend</span>
              <div className="mt-2"><TrendBadge trend={selected.delta} /></div>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
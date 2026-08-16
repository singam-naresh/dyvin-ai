import { useState } from 'react';
import { Download, Filter, Eye, TrendingUp } from 'lucide-react';
import { PageHeader, Panel, Toolbar, Tabs, SearchField, SegmentedControl } from '@/ui/Layout';
import { LineChart, DonutChart, HBarChart, ProgressBar } from '@/ui/Charts';
import { TrendBadge, StatusBadge } from '@/ui/Badge';
import { DataTable, type Column } from '@/ui/DataTable';
import { EmptyState } from '@/ui/Feedback';
import { visibilityTrend, visibilityModels, citationSources, queryRows } from '@/data';
import type { QueryRow } from '@/types';
import { cn, statusColor } from '@/lib/format';

const visibilityColors = ['#2E6A9C', '#4F86B6', '#7FAACE', '#AECCE0', '#C2C8D2'];

export function AISearchPage() {
  const [tab, setTab] = useState('queries');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredQueries = queryRows.filter((q) => {
    const matchSearch = !search || q.query.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || q.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const donutSegments = visibilityModels.map((m, i) => ({
    label: m.name,
    value: m.share,
    color: visibilityColors[i % visibilityColors.length],
  }));

  const sourceBars = citationSources.map((s) => ({ label: s.domain, value: s.citations, sublabel: `${s.authority}` }));

  const columns: Column<QueryRow>[] = [
    { key: 'query', header: 'Query', width: '40%', render: (r) => <span className="font-medium text-ink-900">{r.query}</span> },
    { key: 'intent', header: 'Intent', render: (r) => <span className="text-ink-600">{r.intent}</span> },
    { key: 'visibility', header: 'Visibility', align: 'right', render: (r) => (
      <div className="flex items-center justify-end gap-2">
        <div className="w-16"><ProgressBar value={r.visibility} color={r.visibility > 60 ? '#10B981' : r.visibility > 40 ? '#2E6A9C' : '#F59E0B'} /></div>
        <span className="font-medium text-ink-900 tnum w-10 text-right">{r.visibility}%</span>
      </div>
    ) },
    { key: 'delta', header: 'Δ', align: 'right', render: (r) => <TrendBadge trend={r.delta} /> },
    { key: 'model', header: 'Top Model', render: (r) => <span className="text-ink-600">{r.topModel}</span> },
    { key: 'competitor', header: 'Leader', render: (r) => <span className="text-ink-600">{r.competitor}</span> },
    { key: 'status', header: 'Status', align: 'center', render: (r) => <StatusBadge status={r.status} /> },
  ];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="AI Search Intelligence"
        description="How visible your organization is across AI systems — model performance, citation authority, and query coverage."
        actions={
          <Toolbar>
            <button className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">
              <Filter className="w-4 h-4" /> Filter
            </button>
            <button className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">
              <Download className="w-4 h-4" /> Export
            </button>
          </Toolbar>
        }
      />

      {/* FOCAL: Visibility overview */}
      <Panel padded={false} className="overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 divide-x divide-ink-200">
          {/* Big number + trend */}
          <div className="lg:col-span-2 p-6 flex flex-col justify-center gap-4">
            <span className="text-xs font-medium text-ink-500 uppercase tracking-wide">Overall Visibility Score</span>
            <div className="flex items-baseline gap-3">
              <span className="text-display text-ink-900 tnum">76<span className="text-2xl text-ink-400">/100</span></span>
              <TrendBadge trend={{ direction: 'up', value: 14.2 }} />
            </div>
            <p className="text-sm text-ink-500 leading-relaxed">Citation share improved across all monitored models. Claude 3.5 and GPT-4o driving the majority of gains. 12 high-intent queries remain under-served.</p>
            <div className="flex items-center gap-2 text-sm text-success-600 font-medium">
              <TrendingUp className="w-4 h-4" /> +14% quarter-over-quarter
            </div>
          </div>
          {/* Trend chart */}
          <div className="lg:col-span-3 p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-ink-900">Visibility Trend — 24 weeks</h3>
              <SegmentedControl options={[{ id: 'weekly', label: 'Weekly' }, { id: 'monthly', label: 'Monthly' }]} value="weekly" onChange={() => {}} />
            </div>
            <LineChart series={[{ data: visibilityTrend, color: '#2E6A9C' }]} labels={Array.from({ length: visibilityTrend.length }, (_, i) => `W${i + 1}`)} height={220} showArea />
          </div>
        </div>
      </Panel>

      {/* SECONDARY: Model share + Citation sources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Panel>
          <h3 className="text-base font-semibold text-ink-900 mb-1">Model Citation Share</h3>
          <p className="text-sm text-ink-500 mb-5">Distribution across five monitored models</p>
          <DonutChart segments={donutSegments} centerValue="2,856" centerLabel="total citations" />
        </Panel>
        <Panel>
          <h3 className="text-base font-semibold text-ink-900 mb-1">Citation Source Authority</h3>
          <p className="text-sm text-ink-500 mb-5">Top domains citing your organization</p>
          <HBarChart items={sourceBars} color="#2E6A9C" />
        </Panel>
      </div>

      {/* DETAIL: Query tracking table */}
      <Panel padded={false}>
        <div className="px-6 pt-5 pb-3 flex items-center justify-between gap-4 flex-wrap">
          <h3 className="text-base font-semibold text-ink-900">Query Coverage</h3>
          <Toolbar>
            <SearchField value={search} onChange={setSearch} placeholder="Search queries…" className="w-56" />
            <SegmentedControl
              options={[{ id: 'all', label: 'All' }, { id: 'strong', label: 'Strong' }, { id: 'moderate', label: 'Moderate' }, { id: 'weak', label: 'Weak' }, { id: 'emerging', label: 'Emerging' }]}
              value={statusFilter}
              onChange={setStatusFilter}
            />
          </Toolbar>
        </div>
        <DataTable
          columns={columns}
          rows={filteredQueries}
          empty={<EmptyState icon={<Eye className="w-6 h-6" />} title="No queries found" description="Try adjusting your search or filter." />}
        />
      </Panel>
    </div>
  );
}

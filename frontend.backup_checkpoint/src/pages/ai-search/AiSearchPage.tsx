import React, { useState } from 'react';
import { useOrgStore } from '@stores/orgStore';
import { useWorkspaceStore } from '@stores/workspaceStore';
import { useAiSearchDashboard, useAiSearchPrompts } from '@hooks/useAiSearch';
import { PageHeader, Panel, Toolbar, Tabs, SearchField, SegmentedControl } from '@components/ui/Layout';
import { LineChart, DonutChart, HBarChart, ProgressBar } from '@components/ui/Charts';
import { TrendBadge, StatusBadge } from '@components/ui/Badge';
import { DataTable, type Column } from '@components/ui/DataTable';
import { PageLoader } from '@components/feedback/PageLoader';
import { UploadKeywordsModal } from '@components/modals/UploadKeywordsModal';
import { ModelGeoComparisonMatrix } from '@components/search-intelligence/ModelGeoComparisonMatrix';
import { KnowledgeGraphExplorer } from '@components/search-intelligence/KnowledgeGraphExplorer';
import { GeoVisibilityHeatmap } from '@components/search-intelligence/GeoVisibilityHeatmap';
import { GovernancePolicyManager } from '@components/search-intelligence/GovernancePolicyManager';
import { Download, Filter, TrendingUp, UploadCloud } from 'lucide-react';

interface QueryItem {
  id: string;
  query: string;
  intent: string;
  visibility: number;
  delta: { direction: 'up' | 'down' | 'neutral'; value: number };
  topModel: string;
  competitor: string;
  status: string;
}

export default function AiSearchPage() {
  const { activeOrg } = useOrgStore();
  const { activeWorkspace } = useWorkspaceStore();
  const orgId = activeOrg?.id || 'org-default';
  const projectId = activeWorkspace?.id || 'proj-default';

  const [activeTab, setActiveTab] = useState('queries');
  const [searchQuery, setSearchQuery] = useState('');
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const { data: dashboard, isLoading: isDashboardLoading } = useAiSearchDashboard();
  const { data: apiQueries, isLoading: isQueriesLoading } = useAiSearchPrompts(orgId);

  if (isDashboardLoading) {
    return <PageLoader label="Loading AI Search Intelligence..." />;
  }

  const visibilityScore = dashboard?.overallAiVisibilityScore ?? 76;
  const growthRate = dashboard?.growthRatePct ?? 14.2;

  const visibilityTrendData = [
    42, 44, 43, 46, 48, 47, 50, 52, 54, 53, 56, 58, 60, 62, 61, 64, 66, 68, 67, 70, 72, 74, 73, visibilityScore,
  ];

  const donutSegments = [
    { label: 'GPT-4o', value: 34, color: '#2E6A9C' },
    { label: 'Claude 3.5', value: 28, color: '#4F86B6' },
    { label: 'Gemini 1.5', value: 18, color: '#7FAACE' },
    { label: 'Perplexity', value: 12, color: '#AECCE0' },
    { label: 'Llama 3.1', value: 8, color: '#C2C8D2' },
  ];

  const citationBars = [
    { label: 'gartner.com', value: 312, sublabel: '94' },
    { label: 'forrester.com', value: 248, sublabel: '89' },
    { label: 'techcrunch.com', value: 196, sublabel: '82' },
    { label: 'wikipedia.org', value: 174, sublabel: '78' },
    { label: 'github.com', value: 142, sublabel: '71' },
  ];

  const fallbackQueries: QueryItem[] = [
    { id: 'q1', query: 'best enterprise AI platform', intent: 'Commercial', visibility: 78, delta: { direction: 'up', value: 6.2 }, topModel: 'GPT-4o', competitor: 'Cresta', status: 'strong' },
    { id: 'q2', query: 'AI visibility monitoring tool', intent: 'Commercial', visibility: 64, delta: { direction: 'up', value: 4.1 }, topModel: 'Claude 3.5', competitor: 'Profound', status: 'moderate' },
    { id: 'q3', query: 'how to track AI citations', intent: 'Informational', visibility: 52, delta: { direction: 'up', value: 2.8 }, topModel: 'GPT-4o', competitor: 'Lumigo', status: 'moderate' },
    { id: 'q4', query: 'LLM answer optimization', intent: 'Transactional', visibility: 38, delta: { direction: 'down', value: 1.4 }, topModel: 'Gemini 1.5', competitor: 'Proficient', status: 'weak' },
    { id: 'q5', query: 'generative engine optimization', intent: 'Informational', visibility: 71, delta: { direction: 'up', value: 9.3 }, topModel: 'Claude 3.5', competitor: 'GEO.ai', status: 'strong' },
  ];

  const queryRows: QueryItem[] = apiQueries?.map((q: any) => ({
    id: q.id || q.query,
    query: q.query || q.term,
    intent: q.intent || 'Commercial',
    visibility: q.visibilityScore ?? 65,
    delta: { direction: (q.change ?? 0) >= 0 ? 'up' : 'down', value: Math.abs(q.change ?? 3.5) },
    topModel: q.topModel || 'GPT-4o',
    competitor: q.leader || 'Lumigo',
    status: (q.visibilityScore ?? 65) > 70 ? 'strong' : (q.visibilityScore ?? 65) > 50 ? 'moderate' : 'weak',
  })) ?? fallbackQueries;

  const filteredQueries = queryRows.filter((q) =>
    !searchQuery || q.query.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const columns: Column<QueryItem>[] = [
    { key: 'query', header: 'Query', width: '40%', render: (r) => <span className="font-medium text-ink-900">{r.query}</span> },
    { key: 'intent', header: 'Intent', render: (r) => <span className="text-ink-600">{r.intent}</span> },
    {
      key: 'visibility',
      header: 'Visibility',
      align: 'right',
      render: (r) => (
        <div className="flex items-center justify-end gap-2">
          <div className="w-16">
            <ProgressBar value={r.visibility} color={r.visibility > 60 ? '#10B981' : r.visibility > 40 ? '#2E6A9C' : '#F59E0B'} />
          </div>
          <span className="font-medium text-ink-900 tnum w-10 text-right">{r.visibility}%</span>
        </div>
      ),
    },
    { key: 'delta', header: 'Δ', align: 'right', render: (r) => <TrendBadge trend={r.delta} /> },
    { key: 'topModel', header: 'Top Model', render: (r) => <span className="text-ink-600">{r.topModel}</span> },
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
            <button
              onClick={() => setIsUploadOpen(true)}
              className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors"
            >
              <UploadCloud className="w-4 h-4" /> Upload Keywords
            </button>
            <button className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">
              <Download className="w-4 h-4" /> Export
            </button>
          </Toolbar>
        }
      />

      {/* FOCAL: Visibility Overview */}
      <Panel padded={false} className="overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 divide-x divide-ink-200">
          {/* Big number + trend */}
          <div className="lg:col-span-2 p-6 flex flex-col justify-center gap-4">
            <span className="text-xs font-medium text-ink-500 uppercase tracking-wide">Overall Visibility Score</span>
            <div className="flex items-baseline gap-3">
              <span className="text-display text-ink-900 tnum">{visibilityScore}<span className="text-2xl text-ink-400">/100</span></span>
              <TrendBadge trend={{ direction: 'up', value: growthRate }} />
            </div>
            <p className="text-sm text-ink-500 leading-relaxed">
              Citation share improved across all monitored models. Claude 3.5 and GPT-4o driving the majority of gains. 12 high-intent queries remain under-served.
            </p>
            <div className="flex items-center gap-2 text-sm text-success font-medium">
              <TrendingUp className="w-4 h-4" /> +{growthRate}% quarter-over-quarter
            </div>
          </div>
          {/* Trend chart */}
          <div className="lg:col-span-3 p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-ink-900">Visibility Trend — 24 weeks</h3>
              <SegmentedControl options={[{ id: 'weekly', label: 'Weekly' }, { id: 'monthly', label: 'Monthly' }]} value="weekly" onChange={() => {}} />
            </div>
            <LineChart series={[{ data: visibilityTrendData, color: '#2E6A9C' }]} labels={Array.from({ length: visibilityTrendData.length }, (_, i) => `W${i + 1}`)} height={220} showArea />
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
          <HBarChart items={citationBars} color="#2E6A9C" />
        </Panel>
      </div>

      {/* TAB NAVIGATION */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <Tabs
            tabs={[
              { id: 'queries', label: 'Query Performance', count: filteredQueries.length },
              { id: 'models', label: 'Models Matrix' },
              { id: 'knowledge', label: 'Knowledge Graph' },
              { id: 'geo', label: 'GEO Heatmap' },
              { id: 'governance', label: 'Governance' },
            ]}
            active={activeTab}
            onChange={setActiveTab}
          />
          {activeTab === 'queries' && (
            <SearchField value={searchQuery} onChange={setSearchQuery} placeholder="Filter queries…" className="w-64" />
          )}
        </div>

        {activeTab === 'queries' && (
          <Panel padded={false} className="p-4">
            {isQueriesLoading ? (
              <PageLoader label="Loading Query Performance..." />
            ) : (
              <DataTable columns={columns} rows={filteredQueries} />
            )}
          </Panel>
        )}

        {activeTab === 'models' && <ModelGeoComparisonMatrix />}
        {activeTab === 'knowledge' && <KnowledgeGraphExplorer projectId={projectId} />}
        {activeTab === 'geo' && <GeoVisibilityHeatmap />}
        {activeTab === 'governance' && <GovernancePolicyManager orgId={orgId} />}
      </div>

      <UploadKeywordsModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} />
    </div>
  );
}
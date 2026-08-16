import React, { useState } from 'react';
import { Download, Plus, FileText, Calendar, CheckCircle2, Loader2, FileEdit } from 'lucide-react';
import { PageHeader, Panel, Toolbar, SearchField, SegmentedControl } from '@components/ui/Layout';
import { DataTable, type Column } from '@components/ui/DataTable';
import { StatusBadge } from '@components/ui/Badge';
import { DetailDrawer } from '@components/ui/Overlays';
import { EmptyState } from '@components/ui/Feedback';
import { useWorkspaceStore } from '@stores/workspaceStore';
import { useExecutiveDashboard } from '@hooks/useReports';
import { ReportGeneratorModal } from '@components/modals/ReportGeneratorModal';
import { cn } from '@lib/utils';
import type { ReportDoc } from '../../types/bolt';

const statusIcons: Record<string, typeof FileText> = {
  ready: CheckCircle2,
  generating: Loader2,
  scheduled: Calendar,
  draft: FileEdit,
};

export default function ReportsPage() {
  const { activeWorkspace } = useWorkspaceStore();
  const projectId = activeWorkspace?.id ?? '';

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState<ReportDoc | null>(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const { data: dashboard } = useExecutiveDashboard(projectId);

  const fallbackReports: ReportDoc[] = [
    { id: 'rep1', title: 'Q3 AI Visibility Intelligence Report', type: 'Executive Briefing', status: 'ready', scope: 'Global · 248 queries · 5 models', generatedAt: '2026-08-06 09:14', author: 'System (Automated)', summary: 'Overall visibility improved 14% QoQ driven by Claude 3.5 and GPT-4o citation growth.', pages: 42 },
    { id: 'rep2', title: 'Competitor Threat Assessment — GEO.ai', type: 'Competitor Intelligence', status: 'ready', scope: 'GEO.ai · Commercial Queries', generatedAt: '2026-08-05 14:22', author: 'C. Mendez', summary: 'GEO.ai momentum up 7.8% in core space. Recommended defensive content strategy.', pages: 18 },
    { id: 'rep3', title: 'Weekly Citation Share & Model Rank Scan', type: 'Model Audit', status: 'generating', scope: 'Weekly · 5 Models', generatedAt: '2026-08-08 04:00', author: 'System (Automated)', summary: 'Scanning citation share across GPT-4o, Claude 3.5, Gemini 1.5, Perplexity, and Llama 3.1.', pages: 12 },
    { id: 'rep4', title: 'Monthly Governance Policy Enforcement Audit', type: 'Governance & Risk', status: 'scheduled', scope: 'Monthly · Organization', generatedAt: '2026-08-01 00:00', author: 'Security Bot', summary: 'Audit of prompt safety, data protection, and model compliance rules.', pages: 24 },
    { id: 'rep5', title: 'Q4 Predictive Revenue & Citation Forecast', type: 'Predictive Analytics', status: 'draft', scope: 'Quarterly · Executive', generatedAt: '2026-07-28 11:30', author: 'C. Mendez', summary: 'Forecast model predicting $3.53M ARR by Q4 based on citation trajectory.', pages: 30 },
  ];

  const reportsList: ReportDoc[] = (dashboard as any)?.recentReports?.map((r: any) => ({
    id: r.id,
    title: r.title,
    type: r.type || 'Executive Briefing',
    status: r.status || 'ready',
    scope: r.scope || 'Organization Wide',
    generatedAt: r.generatedAt || new Date().toISOString().slice(0, 16).replace('T', ' '),
    author: r.author || 'System',
    summary: r.summary || 'Generated report audit',
    pages: r.pages || 15,
  })) ?? fallbackReports;

  const filtered = reportsList.filter((r) => {
    const matchSearch = !search || r.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || r.status === filter;
    return matchSearch && matchFilter;
  });

  const columns: Column<ReportDoc>[] = [
    {
      key: 'title',
      header: 'Report',
      width: '40%',
      render: (r) => (
        <div className="flex items-start gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded bg-ink-100 text-ink-500 shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-medium text-ink-900 truncate">{r.title}</span>
            <span className="text-xs text-ink-400">{r.type} · {r.pages} pages</span>
          </div>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      align: 'center',
      render: (r) => {
        const Icon = statusIcons[r.status] ?? FileText;
        return (
          <span className="inline-flex items-center gap-1.5">
            <Icon className={cn('w-3.5 h-3.5', r.status === 'generating' && 'animate-spin')} />
            <StatusBadge status={r.status} />
          </span>
        );
      },
    },
    { key: 'scope', header: 'Scope', render: (r) => <span className="text-ink-600 text-sm">{r.scope}</span> },
    { key: 'generatedAt', header: 'Generated', render: (r) => <span className="text-ink-500 text-sm tnum">{r.generatedAt}</span> },
    { key: 'author', header: 'Author', render: (r) => <span className="text-ink-600 text-sm">{r.author}</span> },
  ];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Reports"
        description="Intelligence artifacts — visibility assessments, competitor analyses, and executive briefings."
        actions={
          <Toolbar>
            <button className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">
              <Download className="w-4 h-4" /> Export All
            </button>
            <button
              onClick={() => setIsReportModalOpen(true)}
              className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors"
            >
              <Plus className="w-4 h-4" /> New Report
            </button>
          </Toolbar>
        }
      />

      <Panel padded={false} className="overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-x divide-ink-200">
          <div className="lg:col-span-2 p-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-medium text-ink-500 uppercase tracking-wide">Latest Report</span>
              <StatusBadge status="ready" />
            </div>
            <h2 className="text-title text-ink-900 mb-2">Q3 AI Visibility Intelligence Report</h2>
            <p className="text-sm text-ink-500 leading-relaxed mb-4 max-w-2xl">
              Overall visibility improved 14% quarter-over-quarter, driven by Claude 3.5 and GPT-4o citation growth. Gemini 1.5 share declined 2.3%. Twelve high-intent queries remain under-served, concentrated in the "AI analytics" semantic cluster.
            </p>
            <div className="flex items-center gap-4 text-sm text-ink-500">
              <span>Global · 248 queries · 5 models</span>
              <span className="text-ink-300">·</span>
              <span className="tnum">2026-08-06 09:14</span>
              <span className="text-ink-300">·</span>
              <span>42 pages</span>
            </div>
            <div className="flex items-center gap-2 mt-5">
              <button className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">
                <FileText className="w-4 h-4" /> Open Report
              </button>
              <button className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">
                <Download className="w-4 h-4" /> Download PDF
              </button>
            </div>
          </div>
          <div className="p-6 flex flex-col gap-3">
            <span className="text-xs font-medium text-ink-500 uppercase tracking-wide">Report Stats</span>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1 p-3 bg-ink-50 rounded-md">
                <span className="text-xl font-semibold text-ink-900 tnum">5</span>
                <span className="text-xs text-ink-500">Ready</span>
              </div>
              <div className="flex flex-col gap-1 p-3 bg-ink-50 rounded-md">
                <span className="text-xl font-semibold text-ink-900 tnum">1</span>
                <span className="text-xs text-ink-500">Generating</span>
              </div>
              <div className="flex flex-col gap-1 p-3 bg-ink-50 rounded-md">
                <span className="text-xl font-semibold text-ink-900 tnum">1</span>
                <span className="text-xs text-ink-500">Scheduled</span>
              </div>
              <div className="flex flex-col gap-1 p-3 bg-ink-50 rounded-md">
                <span className="text-xl font-semibold text-ink-900 tnum">1</span>
                <span className="text-xs text-ink-500">Draft</span>
              </div>
            </div>
          </div>
        </div>
      </Panel>

      <Panel padded={false}>
        <div className="px-6 pt-5 pb-3 flex items-center justify-between gap-4 flex-wrap">
          <h3 className="text-base font-semibold text-ink-900">All Reports</h3>
          <Toolbar>
            <SearchField value={search} onChange={setSearch} placeholder="Search reports…" className="w-56" />
            <SegmentedControl
              options={[{ id: 'all', label: 'All' }, { id: 'ready', label: 'Ready' }, { id: 'generating', label: 'Generating' }, { id: 'scheduled', label: 'Scheduled' }, { id: 'draft', label: 'Draft' }]}
              value={filter}
              onChange={setFilter}
            />
          </Toolbar>
        </div>
        <DataTable
          columns={columns}
          rows={filtered}
          onRowClick={setSelected}
          empty={<EmptyState title="No reports found" description="Try adjusting your filters." />}
        />
      </Panel>

      <DetailDrawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
        subtitle={selected?.scope}
        width={560}
        footer={
          <>
            <button className="px-3 py-1.5 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">Archive</button>
            <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">
              <Download className="w-3.5 h-3.5" /> Download
            </button>
          </>
        }
      >
        {selected && (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Type</span><span className="text-sm font-medium text-ink-900">{selected.type}</span></div>
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Status</span><StatusBadge status={selected.status} /></div>
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Generated</span><span className="text-sm text-ink-700 tnum">{selected.generatedAt}</span></div>
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Author</span><span className="text-sm text-ink-700">{selected.author}</span></div>
            </div>
            <div className="border-t border-ink-100 pt-4">
              <span className="text-xs text-ink-500 uppercase tracking-wide">Executive Summary</span>
              <p className="text-sm text-ink-700 mt-2 leading-relaxed">{selected.summary}</p>
            </div>
          </div>
        )}
      </DetailDrawer>

      <ReportGeneratorModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        projectId={projectId}
      />
    </div>
  );
}
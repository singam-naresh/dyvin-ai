import React, { useState } from 'react';
import { Plus, ShieldCheck, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { PageHeader, Panel, Toolbar, SearchField, SegmentedControl } from '@components/ui/Layout';
import { DataTable, type Column } from '@components/ui/DataTable';
import { StatusBadge } from '@components/ui/Badge';
import { DetailDrawer } from '@components/ui/Overlays';
import { EmptyState } from '@components/ui/Feedback';
import { Timeline } from '@components/ui/ActivityFeed';
import { useGovernancePolicies } from '@hooks/useGovernance';
import { cn } from '@lib/utils';
import type { PolicyRow } from '../../types/bolt';

export default function GovernancePage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState<PolicyRow | null>(null);

  const { data: apiPolicies } = useGovernancePolicies();

  const fallbackPolicies: PolicyRow[] = [
    { id: 'p1', name: 'PII & Sensitive Data Redaction', category: 'Data Safety', status: 'active', scope: 'Organization Wide', enforced: 12480, blocked: 14, lastUpdated: '2026-08-07' },
    { id: 'p2', name: 'Prompt Safety & Hallucination Guard', category: 'Model Safety', status: 'active', scope: 'All LLM Queries', enforced: 48200, blocked: 3, lastUpdated: '2026-08-06' },
    { id: 'p3', name: 'External API Call Allowlist', category: 'Network Safety', status: 'active', scope: 'Workflow Engine', enforced: 8400, blocked: 0, lastUpdated: '2026-08-04' },
    { id: 'p4', name: 'High-Risk Action Manual Approval', category: 'Access Control', status: 'active', scope: 'Automated Actions', enforced: 320, blocked: 2, lastUpdated: '2026-08-01' },
    { id: 'p5', name: 'AI Model Output Audit Logging', category: 'Compliance', status: 'active', scope: 'All Models', enforced: 64100, blocked: 0, lastUpdated: '2026-07-28' },
  ];

  const policiesList: PolicyRow[] = apiPolicies?.map((p: any) => ({
    id: p.id,
    name: p.name,
    category: p.category || 'Compliance',
    status: p.status || 'active',
    scope: p.scope || 'Organization Wide',
    enforced: p.enforcedCount ?? 1200,
    blocked: p.blockedCount ?? 0,
    lastUpdated: p.updatedAt ? new Date(p.updatedAt).toISOString().slice(0, 10) : '2026-08-08',
  })) ?? fallbackPolicies;

  const filtered = policiesList.filter((p) => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || p.status === filter;
    return matchSearch && matchFilter;
  });

  const activeCount = policiesList.filter((p) => p.status === 'active').length;
  const totalEnforced = policiesList.reduce((s, p) => s + p.enforced, 0);
  const totalBlocked = policiesList.reduce((s, p) => s + p.blocked, 0);

  const columns: Column<PolicyRow>[] = [
    {
      key: 'name',
      header: 'Policy',
      width: '30%',
      render: (p) => (
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-ink-400 mt-0.5 shrink-0" />
          <div className="flex flex-col min-w-0">
            <span className="font-medium text-ink-900 truncate">{p.name}</span>
            <span className="text-xs text-ink-400">{p.category}</span>
          </div>
        </div>
      ),
    },
    { key: 'status', header: 'Status', align: 'center', render: (p) => <StatusBadge status={p.status} /> },
    { key: 'scope', header: 'Scope', render: (p) => <span className="text-ink-600 text-sm">{p.scope}</span> },
    { key: 'enforced', header: 'Enforced', align: 'right', render: (p) => <span className="tnum text-ink-700">{p.enforced.toLocaleString()}</span> },
    { key: 'blocked', header: 'Blocked', align: 'right', render: (p) => <span className={cn('tnum', p.blocked > 0 ? 'text-danger font-medium' : 'text-ink-400')}>{p.blocked}</span> },
    { key: 'updated', header: 'Last Updated', render: (p) => <span className="text-ink-500 text-sm tnum">{p.lastUpdated}</span> },
  ];

  const auditTrail = [
    { id: 'a1', time: '2026-08-08 14:22', label: 'Policy "PII Redaction" blocked 1 request', description: 'Agent attempted to send unredacted data to external API', tone: 'danger' as const },
    { id: 'a2', time: '2026-08-08 09:02', label: 'Policy "External API Allowlist" enforced', description: '446 API calls validated against allowlist', tone: 'success' as const },
    { id: 'a3', time: '2026-08-07 16:30', label: 'Policy "High-Risk Action Approval" triggered', description: 'Approval requested for workflow execution', tone: 'warning' as const },
  ];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Governance"
        description="Policy state, approvals, risk, and auditability across your organization."
        actions={
          <Toolbar>
            <button className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">
              <Plus className="w-4 h-4" /> New Policy
            </button>
          </Toolbar>
        }
      />

      <Panel padded={false} className="overflow-hidden">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-ink-200">
          <div className="p-6 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-ink-500 uppercase tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5" /> Active Policies
            </div>
            <span className="text-display text-ink-900 tnum">{activeCount}</span>
          </div>
          <div className="p-6 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-ink-500 uppercase tracking-wide">
              <CheckCircle2 className="w-3.5 h-3.5 text-success" /> Total Enforced
            </div>
            <span className="text-display text-ink-900 tnum">{totalEnforced.toLocaleString()}</span>
          </div>
          <div className="p-6 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-ink-500 uppercase tracking-wide">
              <XCircle className="w-3.5 h-3.5 text-danger" /> Total Blocked
            </div>
            <span className="text-display text-danger tnum">{totalBlocked}</span>
          </div>
          <div className="p-6 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-ink-500 uppercase tracking-wide">
              <Clock className="w-3.5 h-3.5" /> Pending Approvals
            </div>
            <span className="text-display text-ink-900 tnum">3</span>
          </div>
        </div>
      </Panel>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Panel padded={false} className="lg:col-span-2">
          <div className="px-6 pt-5 pb-3 flex items-center justify-between gap-4 flex-wrap">
            <h3 className="text-base font-semibold text-ink-900">Policy Inventory</h3>
            <Toolbar>
              <SearchField value={search} onChange={setSearch} placeholder="Search policies…" className="w-48" />
              <SegmentedControl options={[{ id: 'all', label: 'All' }, { id: 'active', label: 'Active' }, { id: 'paused', label: 'Paused' }, { id: 'draft', label: 'Draft' }]} value={filter} onChange={setFilter} />
            </Toolbar>
          </div>
          <DataTable columns={columns} rows={filtered} onRowClick={setSelected} empty={<EmptyState title="No policies found" />} />
        </Panel>

        <Panel>
          <h3 className="text-base font-semibold text-ink-900 mb-4">Audit Trail</h3>
          <div className="max-h-[400px] overflow-y-auto scrollbar-thin">
            <Timeline items={auditTrail} />
          </div>
        </Panel>
      </div>

      <DetailDrawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name ?? ''}
        subtitle={selected?.category}
        footer={
          <>
            <button className="px-3 py-1.5 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">Pause</button>
            <button className="px-3 py-1.5 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">Edit Policy</button>
          </>
        }
      >
        {selected && (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Status</span><StatusBadge status={selected.status} /></div>
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Scope</span><span className="text-sm text-ink-700">{selected.scope}</span></div>
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Enforced</span><span className="text-sm font-medium text-ink-900 tnum">{selected.enforced.toLocaleString()}</span></div>
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Blocked</span><span className="text-sm font-medium text-danger tnum">{selected.blocked}</span></div>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
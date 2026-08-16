import { useState } from 'react';
import { Plus, ShieldCheck, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { PageHeader, Panel, Toolbar, SearchField, SegmentedControl } from '@/ui/Layout';
import { DataTable, type Column } from '@/ui/DataTable';
import { StatusBadge } from '@/ui/Badge';
import { DetailDrawer } from '@/ui/Overlays';
import { EmptyState } from '@/ui/Feedback';
import { Timeline } from '@/ui/ActivityFeed';
import { policies } from '@/data';
import type { PolicyRow } from '@/types';
import { cn } from '@/lib/format';

export function GovernancePage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState<PolicyRow | null>(null);

  const filtered = policies.filter((p) => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || p.status === filter;
    return matchSearch && matchFilter;
  });

  const activeCount = policies.filter((p) => p.status === 'active').length;
  const totalEnforced = policies.reduce((s, p) => s + p.enforced, 0);
  const totalBlocked = policies.reduce((s, p) => s + p.blocked, 0);

  const columns: Column<PolicyRow>[] = [
    { key: 'name', header: 'Policy', width: '30%', render: (p) => (
      <div className="flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 text-ink-400 mt-0.5 shrink-0" />
        <div className="flex flex-col min-w-0">
          <span className="font-medium text-ink-900 truncate">{p.name}</span>
          <span className="text-xs text-ink-400">{p.category}</span>
        </div>
      </div>
    ) },
    { key: 'status', header: 'Status', align: 'center', render: (p) => <StatusBadge status={p.status} /> },
    { key: 'scope', header: 'Scope', render: (p) => <span className="text-ink-600 text-sm">{p.scope}</span> },
    { key: 'enforced', header: 'Enforced', align: 'right', render: (p) => <span className="tnum text-ink-700">{p.enforced.toLocaleString()}</span> },
    { key: 'blocked', header: 'Blocked', align: 'right', render: (p) => <span className={cn('tnum', p.blocked > 0 ? 'text-danger-600 font-medium' : 'text-ink-400')}>{p.blocked}</span> },
    { key: 'updated', header: 'Last Updated', render: (p) => <span className="text-ink-500 text-sm tnum">{p.lastUpdated}</span> },
  ];

  const auditTrail = [
    { id: 'a1', time: '2026-08-08 14:22', label: 'Policy "PII Redaction" blocked 1 request', description: 'Agent Forge attempted to send unredacted data to external API', tone: 'danger' as const },
    { id: 'a2', time: '2026-08-08 09:02', label: 'Policy "External API Allowlist" enforced', description: '446 API calls validated against allowlist', tone: 'success' as const },
    { id: 'a3', time: '2026-08-07 16:30', label: 'Policy "High-Risk Action Approval" triggered', description: 'Approval requested for workflow W-204 execution', tone: 'warning' as const },
    { id: 'a4', time: '2026-08-07 12:00', label: 'Policy "AI Output Content Filter" updated', description: 'New filter rules deployed by C. Mendez', tone: 'default' as const },
    { id: 'a5', time: '2026-08-06 10:15', label: 'Policy "Model Output Audit Trail" logged', description: '2,104 model outputs recorded for audit', tone: 'success' as const },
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

      {/* FOCAL: Policy state overview */}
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
              <CheckCircle2 className="w-3.5 h-3.5 text-success-600" /> Total Enforced
            </div>
            <span className="text-display text-ink-900 tnum">{totalEnforced.toLocaleString()}</span>
          </div>
          <div className="p-6 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-ink-500 uppercase tracking-wide">
              <XCircle className="w-3.5 h-3.5 text-danger-600" /> Total Blocked
            </div>
            <span className="text-display text-danger-600 tnum">{totalBlocked}</span>
          </div>
          <div className="p-6 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-ink-500 uppercase tracking-wide">
              <Clock className="w-3.5 h-3.5" /> Pending Approvals
            </div>
            <span className="text-display text-ink-900 tnum">3</span>
          </div>
        </div>
      </Panel>

      {/* DETAIL: Policy table + audit trail */}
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

      {/* Detail drawer */}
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
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Blocked</span><span className="text-sm font-medium text-danger-600 tnum">{selected.blocked}</span></div>
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Last Updated</span><span className="text-sm text-ink-700 tnum">{selected.lastUpdated}</span></div>
            </div>
            <div className="border-t border-ink-100 pt-4">
              <span className="text-xs text-ink-500 uppercase tracking-wide">Description</span>
              <p className="text-sm text-ink-700 mt-2 leading-relaxed">This policy governs {selected.category.toLowerCase()} operations across {selected.scope.toLowerCase()}. It has enforced {selected.enforced.toLocaleString()} actions and blocked {selected.blocked} violations.</p>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}

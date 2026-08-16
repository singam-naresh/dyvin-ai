import { useState } from 'react';
import { Plus, Bot, Activity, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { PageHeader, Panel, Toolbar, SegmentedControl, SearchField } from '@/ui/Layout';
import { DataTable, type Column } from '@/ui/DataTable';
import { StatusBadge, TrendBadge } from '@/ui/Badge';
import { DetailDrawer } from '@/ui/Overlays';
import { EmptyState } from '@/ui/Feedback';
import { ActivityFeed } from '@/ui/ActivityFeed';
import { ProgressBar } from '@/ui/Charts';
import { agents, activityFeed } from '@/data';
import type { AgentRow } from '@/types';
import { cn } from '@/lib/format';

export function AIWorkforcePage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState<AgentRow | null>(null);

  const filtered = agents.filter((a) => {
    const matchSearch = !search || a.name.toLowerCase().includes(search.toLowerCase()) || a.role.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const activeCount = agents.filter((a) => a.status === 'active').length;
  const totalTasks = agents.reduce((s, a) => s + a.tasksToday, 0);
  const totalCompleted = agents.reduce((s, a) => s + a.completed, 0);
  const totalFailed = agents.reduce((s, a) => s + a.failed, 0);

  const columns: Column<AgentRow>[] = [
    { key: 'name', header: 'Agent', width: '20%', render: (a) => (
      <div className="flex items-center gap-2.5">
        <div className="flex items-center justify-center w-8 h-8 rounded bg-ink-100 text-ink-600 shrink-0">
          <Bot className="w-4 h-4" />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="font-medium text-ink-900 truncate">{a.name}</span>
          <span className="text-xs text-ink-400 truncate">{a.role}</span>
        </div>
      </div>
    ) },
    { key: 'status', header: 'Status', align: 'center', render: (a) => <StatusBadge status={a.status} /> },
    { key: 'tasks', header: 'Tasks Today', align: 'right', render: (a) => <span className="tnum font-medium text-ink-900">{a.tasksToday}</span> },
    { key: 'completed', header: 'Completed', align: 'right', render: (a) => <span className="tnum text-success-600">{a.completed}</span> },
    { key: 'failed', header: 'Failed', align: 'right', render: (a) => <span className={cn('tnum', a.failed > 0 ? 'text-danger-600' : 'text-ink-400')}>{a.failed}</span> },
    { key: 'successRate', header: 'Success Rate', align: 'right', render: (a) => (
      <div className="flex items-center justify-end gap-2">
        <div className="w-16"><ProgressBar value={a.successRate} color={a.successRate > 90 ? '#10B981' : a.successRate > 70 ? '#F59E0B' : '#EF4444'} /></div>
        <span className="tnum text-ink-700 w-12 text-right">{a.successRate.toFixed(1)}%</span>
      </div>
    ) },
    { key: 'lastActivity', header: 'Last Activity', render: (a) => <span className="text-ink-500 text-sm">{a.lastActivity}</span> },
  ];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="AI Workforce"
        description="Digital employees — operational status, task execution, and performance."
        actions={
          <Toolbar>
            <button className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">
              <Plus className="w-4 h-4" /> Deploy Agent
            </button>
          </Toolbar>
        }
      />

      {/* FOCAL: Workforce overview */}
      <Panel padded={false} className="overflow-hidden">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-ink-200">
          <div className="p-6 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-ink-500 uppercase tracking-wide">
              <Activity className="w-3.5 h-3.5" /> Active Agents
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-display text-ink-900 tnum">{activeCount}</span>
              <span className="text-sm text-ink-400">/ {agents.length}</span>
            </div>
          </div>
          <div className="p-6 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-ink-500 uppercase tracking-wide">
              <Clock className="w-3.5 h-3.5" /> Tasks Today
            </div>
            <span className="text-display text-ink-900 tnum">{totalTasks}</span>
          </div>
          <div className="p-6 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-ink-500 uppercase tracking-wide">
              <CheckCircle2 className="w-3.5 h-3.5 text-success-600" /> Completed
            </div>
            <span className="text-display text-success-600 tnum">{totalCompleted}</span>
          </div>
          <div className="p-6 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-ink-500 uppercase tracking-wide">
              <XCircle className="w-3.5 h-3.5 text-danger-600" /> Failed
            </div>
            <span className="text-display text-danger-600 tnum">{totalFailed}</span>
          </div>
        </div>
      </Panel>

      {/* DETAIL: Agent table + activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Panel padded={false} className="lg:col-span-2">
          <div className="px-6 pt-5 pb-3 flex items-center justify-between gap-4 flex-wrap">
            <h3 className="text-base font-semibold text-ink-900">Agent Registry</h3>
            <Toolbar>
              <SearchField value={search} onChange={setSearch} placeholder="Search agents…" className="w-48" />
              <SegmentedControl options={[{ id: 'all', label: 'All' }, { id: 'active', label: 'Active' }, { id: 'idle', label: 'Idle' }, { id: 'error', label: 'Error' }, { id: 'paused', label: 'Paused' }]} value={statusFilter} onChange={setStatusFilter} />
            </Toolbar>
          </div>
          <DataTable columns={columns} rows={filtered} onRowClick={setSelected} empty={<EmptyState title="No agents found" />} />
        </Panel>

        <Panel>
          <h3 className="text-base font-semibold text-ink-900 mb-3">Recent Activity</h3>
          <div className="max-h-[400px] overflow-y-auto scrollbar-thin -mx-1 px-1">
            <ActivityFeed items={activityFeed} />
          </div>
        </Panel>
      </div>

      {/* Detail drawer */}
      <DetailDrawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.name ?? ''}
        subtitle={selected?.role}
        footer={
          <>
            <button className="px-3 py-1.5 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">Pause</button>
            <button className="px-3 py-1.5 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">Configure</button>
          </>
        }
      >
        {selected && (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Status</span><StatusBadge status={selected.status} /></div>
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Tasks Today</span><span className="text-lg font-semibold text-ink-900 tnum">{selected.tasksToday}</span></div>
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Success Rate</span><span className="text-lg font-semibold text-ink-900 tnum">{selected.successRate.toFixed(1)}%</span></div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Completed</span><span className="text-sm font-medium text-success-600 tnum">{selected.completed}</span></div>
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Failed</span><span className="text-sm font-medium text-danger-600 tnum">{selected.failed}</span></div>
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Last Activity</span><span className="text-sm text-ink-700">{selected.lastActivity}</span></div>
            </div>
            <div className="border-t border-ink-100 pt-4">
              <span className="text-xs text-ink-500 uppercase tracking-wide">Assigned Workflows</span>
              <div className="flex flex-col gap-2 mt-2">
                <div className="flex items-center gap-2 text-sm text-ink-700"><span className="w-1.5 h-1.5 rounded-full bg-accent-500" /> Weekly Visibility Scan</div>
                <div className="flex items-center gap-2 text-sm text-ink-700"><span className="w-1.5 h-1.5 rounded-full bg-accent-500" /> Citation Authority Audit</div>
              </div>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}

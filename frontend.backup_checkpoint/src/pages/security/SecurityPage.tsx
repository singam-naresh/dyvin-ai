import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { PageHeader, Panel, Toolbar, SegmentedControl } from '@components/ui/Layout';
import { DataTable, type Column } from '@components/ui/DataTable';
import { StatusBadge, Badge } from '@components/ui/Badge';
import { DetailDrawer } from '@components/ui/Overlays';
import { ProgressRing, ProgressBar } from '@components/ui/Charts';
import { useSecurityAudit, useSecurityIncidents } from '@hooks/useSecurity';
import { cn } from '@lib/utils';
import type { SecurityEvent } from '../../types/bolt';

export default function SecurityPage() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState<SecurityEvent | null>(null);

  const { data: apiEvents } = useSecurityIncidents();
  const { data: auditLogs } = useSecurityAudit();

  const fallbackEvents: SecurityEvent[] = [
    { id: 'e1', severity: 'high', event: 'Unauthorized API key attempt', source: '192.168.1.45', target: '/api/v1/business/revenue', time: '2026-08-08 14:18', status: 'investigating' },
    { id: 'e2', severity: 'medium', event: 'Excessive prompt queries detected', source: 'user-id-882', target: '/api/v1/ai-search/prompts', time: '2026-08-08 13:40', status: 'open' },
    { id: 'e3', severity: 'low', event: 'Organization Settings Modified', source: 'admin-user', target: 'Org: Dyvin AI', time: '2026-08-08 11:15', status: 'resolved' },
    { id: 'e4', severity: 'info', event: 'MFA Verification Succeeded', source: 'user-id-104', target: 'Auth Module', time: '2026-08-08 09:30', status: 'resolved' },
    { id: 'e5', severity: 'critical', event: 'Failed Admin Authentication', source: '45.12.88.9', target: '/auth/login', time: '2026-08-07 23:14', status: 'resolved' },
  ];

  const eventsList: SecurityEvent[] = apiEvents?.map((e: any) => ({
    id: e.id,
    severity: e.severity || 'medium',
    event: e.event || e.action,
    source: e.source || e.ipAddress || 'Internal',
    target: e.target || e.resource || '/api/v1',
    time: e.timestamp ? new Date(e.timestamp).toISOString().slice(0, 16).replace('T', ' ') : '2026-08-08',
    status: e.status || 'open',
  })) ?? fallbackEvents;

  const filtered = eventsList.filter((e) => filter === 'all' || e.severity === filter);

  const columns: Column<SecurityEvent>[] = [
    {
      key: 'severity',
      header: 'Severity',
      align: 'center',
      render: (e) => (
        <Badge variant={e.severity === 'critical' || e.severity === 'high' ? 'danger' : e.severity === 'medium' ? 'warning' : 'secondary'} size="sm">
          {e.severity.toUpperCase()}
        </Badge>
      ),
    },
    { key: 'event', header: 'Event', width: '40%', render: (e) => <span className="font-medium text-ink-900">{e.event}</span> },
    { key: 'source', header: 'Source', render: (e) => <span className="text-ink-600 font-mono text-xs">{e.source}</span> },
    { key: 'target', header: 'Target', render: (e) => <span className="text-ink-600 text-sm">{e.target}</span> },
    { key: 'time', header: 'Time', render: (e) => <span className="text-ink-500 text-sm tnum">{e.time}</span> },
    { key: 'status', header: 'Status', align: 'center', render: (e) => <StatusBadge status={e.status} /> },
  ];

  const postureChecks = [
    { label: 'MFA Enforced', value: 100, status: 'pass' },
    { label: 'RLS Policies', value: 100, status: 'pass' },
    { label: 'API Key Rotation', value: 72, status: 'warn' },
    { label: 'Audit Logging', value: 100, status: 'pass' },
    { label: 'Encryption at Rest', value: 100, status: 'pass' },
    { label: 'Network Policies', value: 84, status: 'warn' },
  ];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Security"
        description="Security posture, active risks, incidents, and event response."
        actions={
          <Toolbar>
            <button className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">
              <Download className="w-4 h-4" /> Export Audit
            </button>
          </Toolbar>
        }
      />

      <Panel padded={false} className="overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 divide-x divide-ink-200">
          <div className="p-6 flex flex-col items-center justify-center gap-3">
            <ProgressRing value={94} size={140} thickness={10} color="#10B981" label="Posture" />
            <div className="flex flex-col items-center gap-1">
              <span className="text-sm font-semibold text-ink-900">STRONG</span>
              <span className="text-xs text-ink-500">Last audit: 2026-08-08</span>
            </div>
          </div>

          <div className="p-6 flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-ink-900">Incident Summary</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1 p-4 bg-danger/10 border border-danger/20 rounded-md">
                <span className="text-2xl font-semibold text-danger tnum">1</span>
                <span className="text-xs text-ink-500">Open Incidents</span>
              </div>
              <div className="flex flex-col gap-1 p-4 bg-danger/10 border border-danger/20 rounded-md">
                <span className="text-2xl font-semibold text-danger tnum">0</span>
                <span className="text-xs text-ink-500">Critical Alerts</span>
              </div>
              <div className="flex flex-col gap-1 p-4 bg-ink-50 border border-ink-200 rounded-md">
                <span className="text-2xl font-semibold text-ink-900 tnum">5</span>
                <span className="text-xs text-ink-500">Active Policies</span>
              </div>
              <div className="flex flex-col gap-1 p-4 bg-ink-50 border border-ink-200 rounded-md">
                <span className="text-2xl font-semibold text-ink-900 tnum">5</span>
                <span className="text-xs text-ink-500">Total Policies</span>
              </div>
            </div>
          </div>

          <div className="p-6 flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-ink-900">Posture Checks</h3>
            <div className="flex flex-col gap-2.5">
              {postureChecks.map((check) => (
                <div key={check.label} className="flex items-center gap-3">
                  <span className="text-sm text-ink-700 w-36 shrink-0">{check.label}</span>
                  <div className="flex-1"><ProgressBar value={check.value} color={check.status === 'pass' ? '#10B981' : '#F59E0B'} /></div>
                  <span className={cn('text-xs font-medium tnum w-8 text-right', check.status === 'pass' ? 'text-success' : 'text-warning')}>{check.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Panel>

      <Panel padded={false}>
        <div className="px-6 pt-5 pb-3 flex items-center justify-between gap-4 flex-wrap">
          <h3 className="text-base font-semibold text-ink-900">Security Events</h3>
          <SegmentedControl
            options={[{ id: 'all', label: 'All' }, { id: 'critical', label: 'Critical' }, { id: 'high', label: 'High' }, { id: 'medium', label: 'Medium' }, { id: 'low', label: 'Low' }, { id: 'info', label: 'Info' }]}
            value={filter}
            onChange={setFilter}
          />
        </div>
        <DataTable columns={columns} rows={filtered} onRowClick={setSelected} />
      </Panel>

      <DetailDrawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.event ?? ''}
        subtitle={selected?.source}
        footer={
          <>
            <button className="px-3 py-1.5 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">Mark Resolved</button>
            <button className="px-3 py-1.5 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">Investigate</button>
          </>
        }
      >
        {selected && (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Status</span><StatusBadge status={selected.status} /></div>
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Source</span><span className="text-sm text-ink-700 font-mono">{selected.source}</span></div>
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Target</span><span className="text-sm text-ink-700">{selected.target}</span></div>
              <div className="flex flex-col gap-1"><span className="text-xs text-ink-500">Time</span><span className="text-sm text-ink-700 tnum">{selected.time}</span></div>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
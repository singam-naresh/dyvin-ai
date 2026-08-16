import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Plus, Zap, GitBranch, CheckCircle2, XCircle, Circle, Loader2, Settings as SettingsIcon, Workflow as WorkflowIcon } from 'lucide-react';
import { PageHeader, Panel, Toolbar } from '@components/ui/Layout';
import { StatusBadge } from '@components/ui/Badge';
import { cn } from '@lib/utils';
import type { WorkflowNode } from '../../types/bolt';

const nodeIcons: Record<string, typeof Zap> = {
  trigger: Zap,
  action: Play,
  condition: GitBranch,
  output: CheckCircle2,
  ai: WorkflowIcon,
};

interface NodeColorSet {
  bg: string;
  border: string;
  text: string;
  icon: string;
}

const nodeColors: Record<string, NodeColorSet> = {
  idle: { bg: 'bg-white', border: 'border-ink-300', text: 'text-ink-600', icon: 'text-ink-400' },
  running: { bg: 'bg-accent-50', border: 'border-accent-500', text: 'text-accent-700', icon: 'text-accent-600' },
  success: { bg: 'bg-success/10', border: 'border-success/30', text: 'text-success', icon: 'text-success' },
  error: { bg: 'bg-danger/10', border: 'border-danger/30', text: 'text-danger', icon: 'text-danger' },
};

const defaultNodes: WorkflowNode[] = [
  { id: 'node-1', type: 'trigger', label: 'Weekly Scan', x: 40, y: 120, status: 'success' },
  { id: 'node-2', type: 'ai', label: 'Query Classification', x: 220, y: 120, status: 'success' },
  { id: 'node-3', type: 'action', label: 'Fetch Citations', x: 400, y: 120, status: 'success' },
  { id: 'node-4', type: 'condition', label: 'Visibility < 50%?', x: 580, y: 120, status: 'running' },
  { id: 'node-5', type: 'action', label: 'Rec Generator', x: 760, y: 40, status: 'idle' },
  { id: 'node-6', type: 'output', label: 'Slack Alert', x: 760, y: 180, status: 'idle' },
  { id: 'node-7', type: 'output', label: 'Update Report', x: 940, y: 110, status: 'idle' },
];

const defaultEdges = [
  { from: 'node-1', to: 'node-2' },
  { from: 'node-2', to: 'node-3' },
  { from: 'node-3', to: 'node-4' },
  { from: 'node-4', to: 'node-5' },
  { from: 'node-4', to: 'node-6' },
  { from: 'node-5', to: 'node-7' },
  { from: 'node-6', to: 'node-7' },
];

export default function WorkflowStudioPage() {
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(defaultNodes[3]);
  const [running, setRunning] = useState(true);

  return (
    <div className="flex flex-col gap-6 h-full">
      <PageHeader
        title="Workflow Studio"
        description="Design, execute, and monitor automated intelligence workflows."
        actions={
          <Toolbar>
            <button className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">
              <Plus className="w-4 h-4" /> Add Node
            </button>
            {running ? (
              <button onClick={() => setRunning(false)} className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">
                <Pause className="w-4 h-4" /> Pause
              </button>
            ) : (
              <button onClick={() => setRunning(true)} className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">
                <Play className="w-4 h-4" /> Run
              </button>
            )}
            <button className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </Toolbar>
        }
      />

      <div className="flex gap-6 flex-1 min-h-0">
        <Panel padded={false} className="flex-1 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-4 h-11 border-b border-ink-200 shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-ink-900">Weekly Visibility Workflow</span>
              <StatusBadge status={running ? 'active' : 'paused'} />
            </div>
            <div className="flex items-center gap-3 text-xs text-ink-400">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-success" /> 3 succeeded</span>
              <span className="flex items-center gap-1.5"><Loader2 className="w-3.5 h-3.5 text-accent-600 animate-spin" /> 1 running</span>
              <span className="flex items-center gap-1.5"><Circle className="w-3.5 h-3.5 text-ink-300" /> 3 pending</span>
            </div>
          </div>

          <div className="flex-1 relative overflow-auto scrollbar-thin bg-ink-50 min-h-[440px]">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'radial-gradient(circle, #DDE1E7 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
            <svg className="absolute inset-0" width="1100" height="500" style={{ minWidth: '100%', minHeight: '100%' }}>
              {defaultEdges.map((edge, i) => {
                const from = defaultNodes.find((n) => n.id === edge.from)!;
                const to = defaultNodes.find((n) => n.id === edge.to)!;
                const x1 = from.x + 140;
                const y1 = from.y + 32;
                const x2 = to.x;
                const y2 = to.y + 32;
                const midX = (x1 + x2) / 2;
                return (
                  <path
                    key={i}
                    d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                    fill="none"
                    stroke={from.status === 'success' ? '#10B981' : from.status === 'running' ? '#2E6A9C' : '#C2C8D2'}
                    strokeWidth={2}
                    strokeDasharray={from.status === 'running' ? '5 3' : undefined}
                  />
                );
              })}
            </svg>

            {defaultNodes.map((node) => {
              const Icon = nodeIcons[node.type] ?? Circle;
              const colors = nodeColors[node.status] ?? nodeColors.idle;
              const isSelected = selectedNode?.id === node.id;
              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={cn(
                    'absolute flex items-center gap-2.5 px-3 py-2 rounded-md border shadow-panel cursor-pointer transition-all w-[140px]',
                    colors.bg, colors.border, colors.text,
                    isSelected && 'ring-2 ring-accent-500 ring-offset-1'
                  )}
                  style={{ left: node.x, top: node.y }}
                >
                  <Icon className={cn('w-4 h-4 shrink-0', colors.icon, node.status === 'running' && 'animate-spin')} />
                  <span className="text-xs font-medium truncate flex-1">{node.label}</span>
                  {node.status === 'success' && <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" />}
                  {node.status === 'error' && <XCircle className="w-3.5 h-3.5 text-danger shrink-0" />}
                </div>
              );
            })}
          </div>
        </Panel>

        <div className="w-80 shrink-0 flex flex-col gap-4">
          <Panel>
            <div className="flex items-center gap-2 mb-4">
              <SettingsIcon className="w-4 h-4 text-ink-400" />
              <h3 className="text-sm font-semibold text-ink-900">Inspector</h3>
            </div>
            {selectedNode ? (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-ink-500">Node</span>
                  <span className="text-sm font-medium text-ink-900">{selectedNode.label}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-ink-500">Type</span>
                    <span className="text-sm text-ink-700 capitalize">{selectedNode.type}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-ink-500">Status</span>
                    <StatusBadge status={selectedNode.status} />
                  </div>
                </div>
                <div className="border-t border-ink-100 pt-3">
                  <span className="text-xs text-ink-500 uppercase tracking-wide">Execution Log</span>
                  <div className="flex flex-col gap-1.5 mt-2 text-xs text-ink-600 font-mono">
                    <div className="flex items-center gap-2"><span className="text-ink-400">14:22:01</span> Started</div>
                    <div className="flex items-center gap-2"><span className="text-ink-400">14:22:03</span> Processing 248 queries</div>
                    <div className="flex items-center gap-2"><span className="text-ink-400">14:22:14</span> Evaluated condition</div>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-ink-400">Select a node to inspect</p>
            )}
          </Panel>

          <Panel>
            <h3 className="text-sm font-semibold text-ink-900 mb-3">Execution Console</h3>
            <div className="flex flex-col gap-1.5 max-h-48 overflow-y-auto scrollbar-thin font-mono text-xs">
              <div className="text-ink-600"><span className="text-success">✓</span> <span className="text-ink-400">14:22:01</span> Trigger: Weekly Scan</div>
              <div className="text-ink-600"><span className="text-success">✓</span> <span className="text-ink-400">14:22:03</span> AI: Classification</div>
              <div className="text-ink-600"><span className="text-success">✓</span> <span className="text-ink-400">14:22:08</span> Action: Fetch Citations</div>
              <div className="text-accent-600">→ <span className="text-ink-400">14:22:14</span> Condition: Evaluating</div>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
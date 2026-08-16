import { useState } from 'react';
import { Play, Pause, RotateCcw, Plus, Zap, GitBranch, CheckCircle2, XCircle, Circle, Loader2, Settings as SettingsIcon, Workflow as WorkflowIcon } from 'lucide-react';
import { PageHeader, Panel, Toolbar } from '@/ui/Layout';
import { StatusBadge } from '@/ui/Badge';
import { cn } from '@/lib/format';
import { workflowNodes, workflowEdges } from '@/data';
import type { WorkflowNode } from '@/types';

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
  success: { bg: 'bg-success-50', border: 'border-success-500/40', text: 'text-success-700', icon: 'text-success-600' },
  error: { bg: 'bg-danger-50', border: 'border-danger-500/40', text: 'text-danger-700', icon: 'text-danger-600' },
};

export function WorkflowStudioPage() {
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(workflowNodes[3]);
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
        {/* Canvas */}
        <Panel padded={false} className="flex-1 flex flex-col overflow-hidden">
          {/* Canvas toolbar */}
          <div className="flex items-center justify-between px-4 h-11 border-b border-ink-200 shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-ink-900">Weekly Visibility Workflow</span>
              <StatusBadge status={running ? 'active' : 'paused'} />
            </div>
            <div className="flex items-center gap-3 text-xs text-ink-400">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-success-600" /> 3 succeeded</span>
              <span className="flex items-center gap-1.5"><Loader2 className="w-3.5 h-3.5 text-accent-600 animate-spin" /> 1 running</span>
              <span className="flex items-center gap-1.5"><Circle className="w-3.5 h-3.5 text-ink-300" /> 3 pending</span>
            </div>
          </div>

          {/* Canvas area */}
          <div className="flex-1 relative overflow-auto scrollbar-thin bg-ink-50">
            {/* Grid background */}
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle, #DDE1E7 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }} />
            <svg className="absolute inset-0" width="1100" height="500" style={{ minWidth: '100%', minHeight: '100%' }}>
              {/* Edges */}
              {workflowEdges.map((edge, i) => {
                const from = workflowNodes.find((n) => n.id === edge.from)!;
                const to = workflowNodes.find((n) => n.id === edge.to)!;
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
                    className={from.status === 'running' ? 'animate-pulse-soft' : ''}
                  />
                );
              })}
            </svg>

            {/* Nodes */}
            {workflowNodes.map((node) => {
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
                    isSelected && 'ring-2 ring-accent-500 ring-offset-1',
                  )}
                  style={{ left: node.x, top: node.y }}
                >
                  <Icon className={cn('w-4 h-4 shrink-0', colors.icon, node.status === 'running' && 'animate-spin')} />
                  <span className="text-xs font-medium truncate flex-1">{node.label}</span>
                  {node.status === 'success' && <CheckCircle2 className="w-3.5 h-3.5 text-success-600 shrink-0" />}
                  {node.status === 'error' && <XCircle className="w-3.5 h-3.5 text-danger-600 shrink-0" />}
                </div>
              );
            })}
          </div>
        </Panel>

        {/* Inspector */}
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
                  <span className="text-xs text-ink-500 uppercase tracking-wide">Configuration</span>
                  <div className="flex flex-col gap-2 mt-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-ink-500">Timeout</span>
                      <span className="text-ink-700 tnum">30s</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-ink-500">Retries</span>
                      <span className="text-ink-700 tnum">3</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-ink-500">Priority</span>
                      <span className="text-ink-700">High</span>
                    </div>
                  </div>
                </div>
                <div className="border-t border-ink-100 pt-3">
                  <span className="text-xs text-ink-500 uppercase tracking-wide">Execution Log</span>
                  <div className="flex flex-col gap-1.5 mt-2 text-xs text-ink-600 font-mono">
                    <div className="flex items-center gap-2"><span className="text-ink-400">14:22:01</span> Started</div>
                    <div className="flex items-center gap-2"><span className="text-ink-400">14:22:03</span> Processing 248 queries</div>
                    <div className="flex items-center gap-2"><span className="text-ink-400">14:22:14</span> Evaluated condition</div>
                    <div className="flex items-center gap-2 text-accent-600"><span className="text-ink-400">14:22:14</span> Branch: true → recommend</div>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-ink-400">Select a node to inspect</p>
            )}
          </Panel>

          {/* Execution console */}
          <Panel>
            <h3 className="text-sm font-semibold text-ink-900 mb-3">Execution Console</h3>
            <div className="flex flex-col gap-1.5 max-h-48 overflow-y-auto scrollbar-thin font-mono text-xs">
              <div className="text-ink-600"><span className="text-success-600">✓</span> <span className="text-ink-400">14:22:01</span> Trigger: Weekly Visibility Scan</div>
              <div className="text-ink-600"><span className="text-success-600">✓</span> <span className="text-ink-400">14:22:03</span> AI: Query Classification (248 queries)</div>
              <div className="text-ink-600"><span className="text-success-600">✓</span> <span className="text-ink-400">14:22:08</span> Action: Fetch Citations (1,170 found)</div>
              <div className="text-accent-600"><span className="animate-pulse-soft">→</span> <span className="text-ink-400">14:22:14</span> Condition: Visibility &lt; 50%? (evaluating)</div>
              <div className="text-ink-400">○ Pending: Generate Recommendation</div>
              <div className="text-ink-400">○ Pending: Notify Slack #intel</div>
              <div className="text-ink-400">○ Pending: Update Report</div>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

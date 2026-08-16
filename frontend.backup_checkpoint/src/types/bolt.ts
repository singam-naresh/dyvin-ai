// Dyvin AI — Domain types migrated from bolt-frontend

export type TrendDirection = 'up' | 'down' | 'flat';

export interface Trend {
  direction: TrendDirection;
  value: number; // percentage
}

export interface Kpi {
  id: string;
  label: string;
  value: string;
  rawValue: number;
  unit?: string;
  trend: Trend;
  period: string;
  spark?: number[];
}

export interface VisibilityModel {
  name: string;
  share: number;
  trend: Trend;
  citations: number;
}

export interface CitationSource {
  domain: string;
  authority: number;
  citations: number;
  trend: Trend;
}

export interface QueryRow {
  id: string;
  query: string;
  intent: string;
  visibility: number;
  delta: Trend;
  topModel: string;
  competitor: string;
  status: 'strong' | 'moderate' | 'weak' | 'emerging';
}

export interface CompetitorRow {
  id: string;
  name: string;
  domain: string;
  visibility: number;
  delta: Trend;
  share: number;
  threat: 'critical' | 'high' | 'medium' | 'low';
  momentum: number;
  topGap: string;
}

export interface RecommendationRow {
  id: string;
  title: string;
  rationale: string;
  impact: 'high' | 'medium' | 'low';
  urgency: 'now' | 'week' | 'month' | 'quarter';
  confidence: number;
  status: 'open' | 'in_progress' | 'done' | 'dismissed';
  evidence: string[];
}

export interface ReportDoc {
  id: string;
  title: string;
  type: string;
  status: 'ready' | 'generating' | 'scheduled' | 'draft';
  scope: string;
  generatedAt: string;
  author: string;
  summary: string;
  pages: number;
}

export interface WorkflowNode {
  id: string;
  type: 'trigger' | 'action' | 'condition' | 'output' | 'ai';
  label: string;
  x: number;
  y: number;
  status: 'idle' | 'running' | 'success' | 'error';
}

export interface WorkflowEdge {
  from: string;
  to: string;
}

export interface AgentRow {
  id: string;
  name: string;
  role: string;
  status: 'active' | 'idle' | 'error' | 'paused';
  tasksToday: number;
  completed: number;
  failed: number;
  successRate: number;
  lastActivity: string;
}

export interface PolicyRow {
  id: string;
  name: string;
  category: string;
  status: 'active' | 'paused' | 'draft';
  scope: string;
  enforced: number;
  blocked: number;
  lastUpdated: string;
}

export interface SecurityEvent {
  id: string;
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  event: string;
  source: string;
  target: string;
  time: string;
  status: 'open' | 'investigating' | 'resolved';
}

export interface ActivityItem {
  id: string;
  actor: string;
  action: string;
  target: string;
  time: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  badge?: string;
}

export interface NavGroup {
  id: string;
  label: string;
  items: NavItem[];
}

import type {
  Kpi,
  VisibilityModel,
  CitationSource,
  QueryRow,
  CompetitorRow,
  RecommendationRow,
  ReportDoc,
  WorkflowNode,
  WorkflowEdge,
  AgentRow,
  PolicyRow,
  SecurityEvent,
  ActivityItem,
} from '@/types';

// Revenue / ARR trajectory (28 weekly points)
export const revenueSeries = [
  1.82, 1.85, 1.83, 1.88, 1.92, 1.95, 1.98, 2.02, 2.05, 2.08, 2.12, 2.15,
  2.18, 2.22, 2.25, 2.28, 2.31, 2.35, 2.38, 2.42, 2.46, 2.49, 2.53, 2.57,
  2.61, 2.64, 2.68, 2.72,
];
export const forecastSeries = [
  2.72, 2.76, 2.79, 2.83, 2.87, 2.91, 2.95, 2.99, 3.03, 3.07, 3.11, 3.16,
  3.20, 3.25, 3.29, 3.34, 3.39, 3.43, 3.48, 3.53,
];
export const revenueLabels = [
  'W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12',
  'W13', 'W14', 'W15', 'W16', 'W17', 'W18', 'W19', 'W20', 'W21', 'W22', 'W23', 'W24',
  'W25', 'W26', 'W27', 'W28',
];

export const kpis: Kpi[] = [
  { id: 'arr', label: 'Annual Recurring Revenue', value: '$2.72M', rawValue: 2.72, unit: 'M', trend: { direction: 'up', value: 12.4 }, period: 'vs last quarter', spark: revenueSeries.slice(-12) },
  { id: 'netrev', label: 'Net Revenue Retention', value: '118%', rawValue: 118, unit: '%', trend: { direction: 'up', value: 3.2 }, period: 'vs last quarter', spark: [108, 110, 109, 112, 114, 113, 115, 116, 117, 118] },
  { id: 'churn', label: 'Logo Churn', value: '1.8%', rawValue: 1.8, unit: '%', trend: { direction: 'down', value: 0.4 }, period: 'vs last quarter', spark: [3.2, 2.9, 2.7, 2.5, 2.3, 2.1, 2.0, 1.9, 1.8] },
  { id: 'burn', label: 'Net Burn', value: '$184K', rawValue: 184, unit: 'K', trend: { direction: 'down', value: 8.1 }, period: 'vs last quarter', spark: [320, 290, 270, 250, 240, 220, 210, 195, 184] },
];

export const visibilityModels: VisibilityModel[] = [
  { name: 'GPT-4o', share: 34, trend: { direction: 'up', value: 4.2 }, citations: 1284 },
  { name: 'Claude 3.5', share: 28, trend: { direction: 'up', value: 6.1 }, citations: 1056 },
  { name: 'Gemini 1.5', share: 18, trend: { direction: 'down', value: 2.3 }, citations: 672 },
  { name: 'Perplexity', share: 12, trend: { direction: 'up', value: 1.8 }, citations: 448 },
  { name: 'Llama 3.1', share: 8, trend: { direction: 'flat', value: 0.2 }, citations: 296 },
];

export const visibilityTrend = [
  42, 44, 43, 46, 48, 47, 50, 52, 54, 53, 56, 58, 60, 62, 61, 64, 66, 68, 67, 70, 72, 74, 73, 76,
];

export const citationSources: CitationSource[] = [
  { domain: 'gartner.com', authority: 94, citations: 312, trend: { direction: 'up', value: 8.2 } },
  { domain: 'forrester.com', authority: 89, citations: 248, trend: { direction: 'up', value: 5.1 } },
  { domain: 'techcrunch.com', authority: 82, citations: 196, trend: { direction: 'down', value: 3.4 } },
  { domain: 'wikipedia.org', authority: 78, citations: 174, trend: { direction: 'up', value: 2.1 } },
  { domain: 'github.com', authority: 71, citations: 142, trend: { direction: 'up', value: 6.8 } },
  { domain: 'reddit.com', authority: 64, citations: 98, trend: { direction: 'flat', value: 0.5 } },
];

export const queryRows: QueryRow[] = [
  { id: 'q1', query: 'best enterprise AI platform', intent: 'Commercial', visibility: 78, delta: { direction: 'up', value: 6.2 }, topModel: 'GPT-4o', competitor: 'Cresta', status: 'strong' },
  { id: 'q2', query: 'AI visibility monitoring tool', intent: 'Commercial', visibility: 64, delta: { direction: 'up', value: 4.1 }, topModel: 'Claude 3.5', competitor: 'Profound', status: 'moderate' },
  { id: 'q3', query: 'how to track AI citations', intent: 'Informational', visibility: 52, delta: { direction: 'up', value: 2.8 }, topModel: 'GPT-4o', competitor: 'Lumigo', status: 'moderate' },
  { id: 'q4', query: 'LLM answer optimization', intent: 'Transactional', visibility: 38, delta: { direction: 'down', value: 1.4 }, topModel: 'Gemini 1.5', competitor: 'Proficient', status: 'weak' },
  { id: 'q5', query: 'generative engine optimization', intent: 'Informational', visibility: 71, delta: { direction: 'up', value: 9.3 }, topModel: 'Claude 3.5', competitor: 'GEO.ai', status: 'strong' },
  { id: 'q6', query: 'AI search analytics software', intent: 'Commercial', visibility: 29, delta: { direction: 'down', value: 3.2 }, topModel: 'Perplexity', competitor: 'Lumigo', status: 'weak' },
  { id: 'q7', query: 'monitor brand in ChatGPT', intent: 'Informational', visibility: 45, delta: { direction: 'up', value: 1.1 }, topModel: 'GPT-4o', competitor: 'Cresta', status: 'emerging' },
  { id: 'q8', query: 'enterprise LLM visibility', intent: 'Commercial', visibility: 61, delta: { direction: 'up', value: 3.7 }, topModel: 'Claude 3.5', competitor: 'Proficient', status: 'moderate' },
];

export const competitorRows: CompetitorRow[] = [
  { id: 'c1', name: 'Proficient', domain: 'proficient.ai', visibility: 72, delta: { direction: 'up', value: 5.2 }, share: 28, threat: 'high', momentum: 68, topGap: 'Query coverage breadth' },
  { id: 'c2', name: 'Lumigo', domain: 'lumigo.ai', visibility: 64, delta: { direction: 'up', value: 3.1 }, share: 22, threat: 'medium', momentum: 54, topGap: 'Citation authority' },
  { id: 'c3', name: 'Cresta', domain: 'cresta.ai', visibility: 58, delta: { direction: 'flat', value: 0.4 }, share: 18, threat: 'medium', momentum: 41, topGap: 'Model diversity' },
  { id: 'c4', name: 'Profund', domain: 'profound.com', visibility: 51, delta: { direction: 'down', value: 2.1 }, share: 14, threat: 'low', momentum: 32, topGap: 'Forecast accuracy' },
  { id: 'c5', name: 'GEO.ai', domain: 'geo.ai', visibility: 44, delta: { direction: 'up', value: 7.8 }, share: 10, threat: 'high', momentum: 78, topGap: 'Enterprise integrations' },
  { id: 'c6', name: 'AnswerX', domain: 'answerx.io', visibility: 31, delta: { direction: 'down', value: 1.6 }, share: 8, threat: 'low', momentum: 22, topGap: 'Market presence' },
];

export const recommendations: RecommendationRow[] = [
  { id: 'r1', title: 'Expand query coverage for "AI search analytics" cluster', rationale: 'Visibility dropped 3.2% while competitors gained. High-intent commercial queries are under-served.', impact: 'high', urgency: 'now', confidence: 92, status: 'open', evidence: ['Query visibility down 3.2%', 'Competitor Lumigo up 3.1%', '12 related queries weak'] },
  { id: 'r2', title: 'Strengthen citation authority on Gartner and Forrester', rationale: 'Authority citations drive 38% of model visibility. Current share below competitor average.', impact: 'high', urgency: 'week', confidence: 87, status: 'open', evidence: ['Authority citations = 312', 'Competitor avg = 380', 'Gap of 68 citations'] },
  { id: 'r3', title: 'Optimize content for Gemini 1.5 formatting', rationale: 'Gemini share declining but still 18% of citations. Formatting mismatch detected.', impact: 'medium', urgency: 'week', confidence: 74, status: 'in_progress', evidence: ['Gemini share down 2.3%', 'Format mismatch on 8 pages', 'Structured data missing'] },
  { id: 'r4', title: 'Address GEO.ai momentum in "generative engine optimization"', rationale: 'GEO.ai visibility up 7.8% in your core query space. Defensive content needed.', impact: 'high', urgency: 'now', confidence: 81, status: 'open', evidence: ['GEO.ai +7.8%', 'Core query overlap 64%', 'Momentum index 78'] },
  { id: 'r5', title: 'Publish structured data for 14 under-cited pages', rationale: 'Structured data increases citation probability by 2.4x per internal study.', impact: 'medium', urgency: 'month', confidence: 68, status: 'open', evidence: ['14 pages without schema', '2.4x citation lift', 'Low implementation cost'] },
  { id: 'r6', title: 'Schedule weekly Claude 3.5 visibility audit', rationale: 'Claude share growing fastest at 6.1%. Monitoring cadence too slow to catch shifts.', impact: 'low', urgency: 'quarter', confidence: 63, status: 'dismissed', evidence: ['Claude +6.1%', 'Current cadence monthly', 'Manual audit feasible'] },
];

export const reports: ReportDoc[] = [
  { id: 'rep1', title: 'Q3 AI Visibility Intelligence Report', type: 'Visibility', status: 'ready', scope: 'Global · 248 queries · 5 models', generatedAt: '2026-08-06 09:14', author: 'Dyvin Intelligence', summary: 'Overall visibility improved 14% quarter-over-quarter, driven by Claude 3.5 and GPT-4o citation growth. Gemini 1.5 share declined 2.3%. Twelve high-intent queries remain under-served, concentrated in the "AI analytics" semantic cluster.', pages: 42 },
  { id: 'rep2', title: 'Competitor Threat Assessment — Proficient', type: 'Competitor', status: 'ready', scope: 'Proficient · 64 queries', generatedAt: '2026-08-05 16:30', author: 'Dyvin Intelligence', summary: 'Proficient leads in 28% of monitored queries. Strongest advantage in query coverage breadth. Momentum index 68 indicates sustained growth. Recommend defensive content in overlapping commercial clusters.', pages: 18 },
  { id: 'rep3', title: 'Weekly Citation Authority Digest', type: 'Citations', status: 'generating', scope: '6 sources · 1,170 citations', generatedAt: '2026-08-08 — in progress', author: 'Dyvin Intelligence', summary: 'Generating citation authority analysis across six high-authority domains. Preliminary data shows Gartner citations up 8.2%.', pages: 12 },
  { id: 'rep4', title: 'Executive Briefing — Board Preparation', type: 'Executive', status: 'scheduled', scope: 'Q3 2026 · Board', generatedAt: 'Scheduled for 2026-08-12', author: 'C. Mendez', summary: 'Scheduled executive briefing covering ARR trajectory, visibility gains, competitive positioning, and strategic recommendations for board review.', pages: 24 },
  { id: 'rep5', title: 'Model Performance Comparison — August', type: 'Model', status: 'draft', scope: '5 models · 30 days', generatedAt: 'Draft — last edit 2026-08-07', author: 'Dyvin Intelligence', summary: 'Draft comparison of citation performance across five major models. Claude 3.5 shows strongest growth. Llama 3.1 stable but low share.', pages: 8 },
];

export const workflowNodes: WorkflowNode[] = [
  { id: 'n1', type: 'trigger', label: 'Weekly Visibility Scan', x: 80, y: 200, status: 'success' },
  { id: 'n2', type: 'ai', label: 'Query Classification', x: 280, y: 120, status: 'success' },
  { id: 'n3', type: 'action', label: 'Fetch Citations', x: 280, y: 280, status: 'success' },
  { id: 'n4', type: 'condition', label: 'Visibility < 50%?', x: 480, y: 200, status: 'running' },
  { id: 'n5', type: 'ai', label: 'Generate Recommendation', x: 680, y: 120, status: 'idle' },
  { id: 'n6', type: 'output', label: 'Notify Slack #intel', x: 680, y: 280, status: 'idle' },
  { id: 'n7', type: 'output', label: 'Update Report', x: 880, y: 200, status: 'idle' },
];

export const workflowEdges: WorkflowEdge[] = [
  { from: 'n1', to: 'n2' },
  { from: 'n1', to: 'n3' },
  { from: 'n2', to: 'n4' },
  { from: 'n3', to: 'n4' },
  { from: 'n4', to: 'n5' },
  { from: 'n4', to: 'n6' },
  { from: 'n5', to: 'n7' },
  { from: 'n6', to: 'n7' },
];

export const agents: AgentRow[] = [
  { id: 'a1', name: 'Atlas', role: 'Visibility Analyst', status: 'active', tasksToday: 24, completed: 22, failed: 1, successRate: 95.8, lastActivity: '2 min ago' },
  { id: 'a2', name: 'Cipher', role: 'Citation Scout', status: 'active', tasksToday: 18, completed: 17, failed: 0, successRate: 100, lastActivity: '5 min ago' },
  { id: 'a3', name: 'Quill', role: 'Report Writer', status: 'idle', tasksToday: 6, completed: 6, failed: 0, successRate: 100, lastActivity: '1 hr ago' },
  { id: 'a4', name: 'Sentinel', role: 'Competitor Monitor', status: 'active', tasksToday: 31, completed: 28, failed: 2, successRate: 93.3, lastActivity: 'just now' },
  { id: 'a5', name: 'Forge', role: 'Content Optimizer', status: 'error', tasksToday: 12, completed: 8, failed: 4, successRate: 66.7, lastActivity: '14 min ago' },
  { id: 'a6', name: 'Beacon', role: 'Query Tracker', status: 'paused', tasksToday: 0, completed: 0, failed: 0, successRate: 0, lastActivity: '3 hr ago' },
];

export const policies: PolicyRow[] = [
  { id: 'p1', name: 'AI Output Content Filter', category: 'Content Safety', status: 'active', scope: 'All workspaces', enforced: 1248, blocked: 34, lastUpdated: '2026-08-04' },
  { id: 'p2', name: 'PII Redaction Policy', category: 'Data Privacy', status: 'active', scope: 'Production workspaces', enforced: 892, blocked: 12, lastUpdated: '2026-08-06' },
  { id: 'p3', name: 'External API Allowlist', category: 'Integration', status: 'active', scope: 'EU workspaces', enforced: 446, blocked: 8, lastUpdated: '2026-08-02' },
  { id: 'p4', name: 'High-Risk Action Approval', category: 'Approval', status: 'active', scope: 'All workspaces', enforced: 128, blocked: 6, lastUpdated: '2026-08-07' },
  { id: 'p5', name: 'Model Output Audit Trail', category: 'Auditability', status: 'active', scope: 'All workspaces', enforced: 2104, blocked: 0, lastUpdated: '2026-08-01' },
  { id: 'p6', name: 'Rate Limit — Per Agent', category: 'Runtime', status: 'paused', scope: 'Dev workspaces', enforced: 0, blocked: 0, lastUpdated: '2026-07-28' },
  { id: 'p7', name: 'Source Citation Minimum', category: 'Content Quality', status: 'draft', scope: 'Production workspaces', enforced: 0, blocked: 0, lastUpdated: '2026-08-08' },
];

export const securityEvents: SecurityEvent[] = [
  { id: 's1', severity: 'critical', event: 'Unusual API key usage from new geolocation', source: 'IP 203.0.113.42', target: 'Production API', time: '2026-08-08 14:22', status: 'investigating' },
  { id: 's2', severity: 'high', event: 'Policy bypass attempt — PII Redaction', source: 'Agent Forge', target: 'Customer Intelligence', time: '2026-08-08 13:48', status: 'open' },
  { id: 's3', severity: 'medium', event: 'Rate limit exceeded on external fetch', source: 'Workflow W-204', target: 'forrester.com', time: '2026-08-08 12:15', status: 'resolved' },
  { id: 's4', severity: 'low', event: 'New device sign-in', source: 'c.mendez@dyvin.ai', target: 'Dyvin Console', time: '2026-08-08 09:02', status: 'resolved' },
  { id: 's5', severity: 'info', event: 'Scheduled security scan completed', source: 'Sentinel', target: 'All workspaces', time: '2026-08-08 06:00', status: 'resolved' },
  { id: 's6', severity: 'high', event: 'Failed MFA challenge — 3 attempts', source: 'IP 198.51.100.7', target: 'Admin account', time: '2026-08-07 22:34', status: 'investigating' },
];

export const activityFeed: ActivityItem[] = [
  { id: 'act1', actor: 'Atlas', action: 'completed visibility scan for', target: '248 queries', time: '2 min ago', type: 'success' },
  { id: 'act2', actor: 'Cipher', action: 'discovered 14 new citations from', target: 'gartner.com', time: '5 min ago', type: 'info' },
  { id: 'act3', actor: 'Sentinel', action: 'flagged competitor movement by', target: 'GEO.ai (+7.8%)', time: '8 min ago', type: 'warning' },
  { id: 'act4', actor: 'Forge', action: 'failed content optimization on', target: '8 pages', time: '14 min ago', type: 'error' },
  { id: 'act5', actor: 'Quill', action: 'generated report', target: 'Q3 Visibility Intelligence', time: '1 hr ago', type: 'success' },
  { id: 'act6', actor: 'System', action: 'applied policy', target: 'PII Redaction (12 blocked)', time: '2 hr ago', type: 'info' },
];

export const securityPosture = {
  score: 78,
  status: 'Elevated Risk',
  openIncidents: 2,
  criticalAlerts: 1,
  policiesEnforced: 7,
  policiesActive: 6,
  lastAudit: '2026-08-07',
};

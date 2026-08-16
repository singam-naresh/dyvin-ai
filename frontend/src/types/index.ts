/**
 * Dyvin AI — Formal Domain Model Types
 * Single source of truth for all domain entities, relationships, and API contracts.
 */

// Stable Entity Identifiers
export type WorkspaceId = string;
export type BrandId = string;
export type PromptId = string;
export type ModelId = "chatgpt" | "claude" | "gemini" | "perplexity" | "copilot" | "grok";
export type CompetitorId = string;
export type SourceId = string;
export type InsightId = string;
export type DecisionId = string;
export type ActionPlanId = string;
export type AgentTaskId = string;
export type ScanId = string;
export type ReportId = string;
export type NotificationId = string;

// Workspace & Tenancy
export interface Workspace {
  id: WorkspaceId;
  name: string;
  domain: string;
  brandName: string;
  industry: string;
  createdAt: string;
  updatedAt: string;
  plan: "starter" | "growth" | "enterprise";
  status: "active" | "trial" | "suspended";
  latestScanId?: ScanId | undefined;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: "owner" | "admin" | "analyst" | "viewer";
  avatarUrl?: string | undefined;
}

export interface WorkspaceMembership {
  userId: string;
  workspaceId: WorkspaceId;
  role: User["role"];
  permissions: string[];
}

// Brand
export interface Brand {
  id: BrandId;
  name: string;
  isOwn?: boolean | undefined;
}

// Visibility & Time Series
export interface VisibilityPoint {
  date: string;
  dyvin: number;
  atlas: number;
  signalflow: number;
  position: number;
  sentiment: number;
}

export interface OverviewSummary {
  visibility: number;
  change: number;
  trackedPrompts: number;
  models: number;
  competitors: number;
  shareOfVoice?: number | undefined;
  avgPosition?: number | undefined;
  mentions?: number | undefined;
  sentiment?: number | undefined;
  lastUpdatedAt?: string | undefined;
  scanId?: ScanId | undefined;
}

// AI Models
export interface AIModel {
  id: ModelId;
  name: string;
  provider: string;
  status: "active" | "degraded" | "inactive";
}

export interface ModelPerformance {
  id: ModelId;
  name: string;
  visibility: number;
  change: number;
  avgPosition: number;
  mentions: number;
  sentiment: number;
  provider?: string | undefined;
  strongestArea?: string | undefined;
  weakestArea?: string | undefined;
}

export interface ModelGapAnalysis {
  name: string;
  vis: string;
  rank: string;
  trend: string;
  weakness: string;
  strat: string;
}

// Prompts & Clusters
export interface PromptPerformance {
  id: PromptId;
  prompt: string;
  category: "Commercial" | "Informational" | "Comparison" | "Brand" | string;
  visibility: number;
  position: number;
  mentioned: boolean;
  sentiment: "positive" | "neutral" | "negative";
  change: number;
  priority?: "P0" | "P1" | "P2" | "P3" | undefined;
  opportunity?: string | undefined;
  answerSnapshot?: string | undefined;
  influencingSources?: string[] | undefined;
  competitorsPresent?: string[] | undefined;
  clusterId?: string | undefined;
  importance?: "Strategic" | "High" | "Medium" | "Low" | undefined;
}

export interface PromptCluster {
  id: string;
  name: string;
  promptCount: number;
  visibility: number;
  leadingCompetitor: string;
  weakestModel: string;
  citationGap: string;
  trend: number;
  recommendation: string;
}

export interface PromptAnswer {
  promptId: PromptId;
  modelId: ModelId;
  scanId: ScanId;
  answerText: string;
  brandPresence: boolean;
  brandPosition?: number | undefined;
  competitorMentions: string[];
  citations: string[];
  sentiment: "positive" | "neutral" | "negative";
  timestamp: string;
}

// Competitors
export interface CompetitorRow {
  id: CompetitorId;
  brand: string;
  isOwn?: boolean | undefined;
  visibility: number;
  shareOfVoice: number;
  avgPosition: number;
  mentions: number;
  change: number;
  overlapPrompts?: string[] | undefined;
  citationGaps?: { domain: string; authority: number; status: string }[] | undefined;
  vulnerabilities?: string[] | undefined;
}

// Citation Sources
export interface CitationSource {
  id: SourceId;
  domain: string;
  category?: "Editorial" | "Community" | "Review" | "Research" | "Industry" | "Corporate" | undefined;
  citations: number;
  share: number;
  authority: number;
  change: number;
  opportunityStatus?: "High opportunity" | "Competitor-dominated" | "Missing citation" | "Growing source" | "Top source" | undefined;
  topCompetitor?: string | undefined;
  influencedCategories?: { category: string; percentage: number }[] | undefined;
  recommendedMove?: string | undefined;
}

// Insights
export interface Insight {
  id: InsightId;
  category: "winning" | "losing" | "opportunity" | "competitive" | "source" | "prompt";
  title: string;
  why: string;
  action: string;
  impact?: string | undefined;
  confidence?: "High" | "Medium" | "Low" | undefined;
  status?: "new" | "investigating" | "action_created" | "monitoring" | "resolved" | "expired" | "dismissed" | undefined;
  createdAt?: string | undefined;
  evidenceIds?: string[] | undefined;
}

// Decisions
export interface DecisionItem {
  id: DecisionId;
  rank: number;
  title: string;
  situation: string;
  impactCategory: "Strategic" | "High" | "Medium" | "Low";
  priorityScore: number;
  whyScore: string;
  evidenceChain: {
    affectedPromptsCount: number;
    modelsAnalyzedCount: number;
    citationGapsCount: number;
    leadingCompetitor: string;
    gapPts: number;
  };
  recommendedMove: string;
  expectedMetric: string;
  baselineValue: string;
  targetValue: string;
  gapValue: string;
  confidence: "High" | "Medium" | "Low";
  evidenceRoute: string;
  actionPlanId?: ActionPlanId | undefined;
  createdAt?: string | undefined;
  updatedAt?: string | undefined;
}

// Action Plans
export interface ActionPlanItem {
  id: ActionPlanId;
  workspaceId?: WorkspaceId | undefined;
  title: string;
  goal: string;
  evidence: string;
  priority: "P0" | "P1" | "P2" | "P3";
  impact: "High" | "Medium" | "Low";
  effort: "Low" | "Medium" | "High";
  targetMetric: string;
  baseline?: string | undefined;
  target?: string | undefined;
  gap?: string | undefined;
  status: "Not started" | "In progress" | "Complete";
  outcomeStatus?: "Effective" | "Neutral" | "Negative" | "Inconclusive" | "Measurement pending" | undefined;
  owner?: string | undefined;
  createdAt?: string | undefined;
  updatedAt?: string | undefined;
  completedAt?: string | undefined;
}

// Recommendation Outcomes (Learning Loop)
export interface RecommendationOutcome {
  id: string;
  recommendation: string;
  completedDate: string;
  result: string;
  outcomeStatus: "Effective" | "Neutral" | "Negative" | "Inconclusive" | "Measurement pending";
  targetMetric: string;
}

// Autonomous Agents
export interface AgentTask {
  id: AgentTaskId;
  agent: string;
  subject: string;
  progress: number;
  status: "running" | "complete" | "completed_with_warnings" | "failed";
  reason?: string | undefined;
  currentStage?: string | undefined;
  results: string[];
  outputs?: string[] | undefined;
  lastRunAt?: string | undefined;
}

// Scans
export interface ScanStatus {
  id: ScanId;
  workspaceId: WorkspaceId;
  status: "queued" | "running" | "completed" | "completed_with_warnings" | "failed" | "cancelled";
  promptCount: number;
  modelCoverage: number;
  startedAt: string;
  completedAt?: string | undefined;
  freshnessPercentage: number;
  lastScannedMinutesAgo: number;
  error?: string | undefined;
}

// Reports
export interface ReportSummary {
  id: ReportId;
  workspaceId?: WorkspaceId | undefined;
  title: string;
  date: string;
  slides: number;
  author: string;
  summary: string;
  highlights: string[];
  sourceRoute: string;
  generatedAt?: string | undefined;
  sourceScanId?: ScanId | undefined;
  status?: "ready" | "generating" | "outdated" | "failed" | undefined;
}

// Notifications
export interface NotificationItem {
  id: NotificationId;
  workspaceId?: WorkspaceId | undefined;
  title: string;
  body: string;
  time: string;
  priority: "Critical" | "Important" | "Informational";
  actionLabel: string;
  actionRoute: string;
  deduplicationKey?: string | undefined;
  read?: boolean | undefined;
  createdAt?: string | undefined;
}

// Normalized Application Error Model
export interface AppError {
  code:
    | "UNAUTHORIZED"
    | "FORBIDDEN"
    | "NOT_FOUND"
    | "VALIDATION_ERROR"
    | "RATE_LIMITED"
    | "PROVIDER_ERROR"
    | "SCAN_FAILED"
    | "NETWORK_ERROR"
    | "INTERNAL_ERROR";
  message: string;
  status?: number | undefined;
  retryable?: boolean | undefined;
  details?: Record<string, unknown> | undefined;
}

// Pagination & Filtering
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasNextPage: boolean;
}

export interface FilterParams {
  dateRange?: "7d" | "30d" | "90d" | "12mo" | string | undefined;
  modelIds?: ModelId[] | undefined;
  categories?: string[] | undefined;
  competitors?: string[] | undefined;
  status?: string | undefined;
  search?: string | undefined;
  limit?: number | undefined;
}

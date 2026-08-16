import type {
  ActionPlanId,
  ActionPlanItem,
  AgentTask,
  CitationSource,
  CompetitorRow,
  DecisionItem,
  FilterParams,
  Insight,
  ModelPerformance,
  NotificationItem,
  OverviewSummary,
  PaginatedResponse,
  PromptCluster,
  PromptPerformance,
  RecommendationOutcome,
  ReportSummary,
  ScanStatus,
  User,
  VisibilityPoint,
  Workspace,
} from "@/types";

export interface IAnalyticsProvider {
  getSummary(): Promise<OverviewSummary>;
  getVisibilitySeries(period?: string): Promise<VisibilityPoint[]>;
  getModelPerformance(): Promise<ModelPerformance[]>;
  getScanStatus(): Promise<ScanStatus>;
  triggerScan(): Promise<ScanStatus>;
}

export interface IPromptsProvider {
  list(filter?: FilterParams): Promise<PromptPerformance[]>;
  get(id: string): Promise<PromptPerformance | undefined>;
  getClusters(): Promise<PromptCluster[]>;
}

export interface ICompetitorsProvider {
  list(): Promise<CompetitorRow[]>;
  get(id: string): Promise<CompetitorRow | undefined>;
}

export interface ISourcesProvider {
  list(filter?: FilterParams): Promise<CitationSource[]>;
  get(id: string): Promise<CitationSource | undefined>;
}

export interface IInsightsProvider {
  list(): Promise<Insight[]>;
  get(id: string): Promise<Insight | undefined>;
  updateStatus(id: string, status: Insight["status"]): Promise<Insight | undefined>;
}

export interface IDecisionsProvider {
  list(): Promise<DecisionItem[]>;
  get(id: string): Promise<DecisionItem | undefined>;
  getOutcomes(): Promise<RecommendationOutcome[]>;
}

export interface IActionPlansProvider {
  list(): Promise<ActionPlanItem[]>;
  get(id: ActionPlanId): Promise<ActionPlanItem | undefined>;
  create(plan: Omit<ActionPlanItem, "id" | "createdAt" | "updatedAt">): Promise<ActionPlanItem>;
  updateStatus(id: ActionPlanId, status: ActionPlanItem["status"]): Promise<ActionPlanItem | undefined>;
  delete(id: ActionPlanId): Promise<boolean>;
}

export interface IAgentsProvider {
  list(): Promise<AgentTask[]>;
  get(id: string): Promise<AgentTask | undefined>;
  triggerRun(agentId: string): Promise<AgentTask>;
  retryTask(taskId: string): Promise<AgentTask>;
}

export interface IReportsProvider {
  list(): Promise<ReportSummary[]>;
  get(id: string): Promise<ReportSummary | undefined>;
  refreshReports(): Promise<ReportSummary[]>;
  exportPdf(id: string): Promise<{ downloadUrl: string; filename: string }>;
}

export interface INotificationsProvider {
  list(): Promise<NotificationItem[]>;
  markAsRead(id?: string): Promise<boolean>;
}

export interface IWorkspaceProvider {
  getWorkspace(): Promise<Workspace>;
  updateWorkspace(data: Partial<Workspace>): Promise<Workspace>;
  getTeamMembers(): Promise<User[]>;
}

export interface IAuthProvider {
  getCurrentUser(): Promise<User | null>;
  login(email: string): Promise<User>;
  logout(): Promise<void>;
  getSessionToken(): string | null;
}

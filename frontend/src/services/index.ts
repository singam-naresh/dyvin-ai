import {
  actionPlansProvider,
  agentsProvider,
  analyticsProvider,
  authProvider,
  competitorsProvider,
  decisionsProvider,
  insightsProvider,
  notificationsProvider,
  promptsProvider,
  reportsProvider,
  sourcesProvider,
  workspaceProvider,
} from "./providers";
import {
  agentTasks,
  competitors,
  insights,
  modelPerformance,
  prompts,
  sources,
  summary,
  visibilitySeries,
} from "@/data/mock";
import { activeDecisions, previousRecommendations } from "@/lib/decisionEngine";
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
  PromptCluster,
  PromptPerformance,
  RecommendationOutcome,
  ReportSummary,
  ScanStatus,
  User,
  VisibilityPoint,
  Workspace,
} from "@/types";

export * from "./apiClient";
export * from "./providers";

/**
 * Domain Service Layer
 * Cleanly separates UI from data providers (MockProvider / ApiProvider).
 */

export const analyticsService = {
  // Sync fallbacks for instant initial render
  getSummary(): OverviewSummary {
    return summary;
  },
  getVisibilitySeries(period: string = "30d"): VisibilityPoint[] {
    return visibilitySeries[period] ?? visibilitySeries["30d"]!;
  },
  getModelPerformance(): ModelPerformance[] {
    return modelPerformance;
  },

  // Async provider methods for backend API integration
  async fetchSummary(): Promise<OverviewSummary> {
    return analyticsProvider.getSummary();
  },
  async fetchVisibilitySeries(period?: string): Promise<VisibilityPoint[]> {
    return analyticsProvider.getVisibilitySeries(period);
  },
  async fetchModelPerformance(): Promise<ModelPerformance[]> {
    return analyticsProvider.getModelPerformance();
  },
  async getScanStatus(): Promise<ScanStatus> {
    return analyticsProvider.getScanStatus();
  },
  async triggerScan(): Promise<ScanStatus> {
    return analyticsProvider.triggerScan();
  },
};

export const competitorsService = {
  list(): CompetitorRow[] {
    return competitors;
  },
  async fetchList(): Promise<CompetitorRow[]> {
    return competitorsProvider.list();
  },
  async get(id: string): Promise<CompetitorRow | undefined> {
    return competitorsProvider.get(id);
  },
};

export const promptsService = {
  list(filter?: FilterParams): PromptPerformance[] {
    let result = prompts;
    if (filter?.categories && filter.categories.length > 0 && !filter.categories.includes("All")) {
      result = result.filter((p) => filter.categories!.includes(p.category));
    }
    if (filter?.search) {
      const q = filter.search.toLowerCase();
      result = result.filter((p) => p.prompt.toLowerCase().includes(q));
    }
    return result;
  },
  get(id: string): PromptPerformance | undefined {
    return prompts.find((p) => p.id === id);
  },
  async fetchList(filter?: FilterParams): Promise<PromptPerformance[]> {
    return promptsProvider.list(filter);
  },
  async fetchClusters(): Promise<PromptCluster[]> {
    return promptsProvider.getClusters();
  },
};

export const sourcesService = {
  list(filter?: FilterParams): CitationSource[] {
    let result = sources;
    if (filter?.categories && filter.categories.length > 0 && !filter.categories.includes("All")) {
      result = result.filter((s) => filter.categories!.includes(s.category || ""));
    }
    if (filter?.search) {
      const q = filter.search.toLowerCase();
      result = result.filter((s) => s.domain.toLowerCase().includes(q));
    }
    return result;
  },
  get(id: string): CitationSource | undefined {
    return sources.find((s) => s.id === id);
  },
  async fetchList(filter?: FilterParams): Promise<CitationSource[]> {
    return sourcesProvider.list(filter);
  },
};

export const insightsService = {
  list(): Insight[] {
    return insights;
  },
  async fetchList(): Promise<Insight[]> {
    return insightsProvider.list();
  },
  async updateStatus(id: string, status: Insight["status"]): Promise<Insight | undefined> {
    return insightsProvider.updateStatus(id, status);
  },
};

export const decisionsService = {
  list(): DecisionItem[] {
    return activeDecisions;
  },
  getOutcomes(): RecommendationOutcome[] {
    return previousRecommendations as RecommendationOutcome[];
  },
  async fetchList(): Promise<DecisionItem[]> {
    return decisionsProvider.list();
  },
  async fetchOutcomes(): Promise<RecommendationOutcome[]> {
    return decisionsProvider.getOutcomes();
  },
};

export const actionPlansService = {
  async list(): Promise<ActionPlanItem[]> {
    return actionPlansProvider.list();
  },
  async get(id: ActionPlanId): Promise<ActionPlanItem | undefined> {
    return actionPlansProvider.get(id);
  },
  async create(plan: Omit<ActionPlanItem, "id" | "createdAt" | "updatedAt">): Promise<ActionPlanItem> {
    return actionPlansProvider.create(plan);
  },
  async updateStatus(id: ActionPlanId, status: ActionPlanItem["status"]): Promise<ActionPlanItem | undefined> {
    return actionPlansProvider.updateStatus(id, status);
  },
  async delete(id: ActionPlanId): Promise<boolean> {
    return actionPlansProvider.delete(id);
  },
};

export const agentsService = {
  list(): AgentTask[] {
    return agentTasks;
  },
  async fetchList(): Promise<AgentTask[]> {
    return agentsProvider.list();
  },
  async triggerRun(agentId: string): Promise<AgentTask> {
    return agentsProvider.triggerRun(agentId);
  },
  async retryTask(taskId: string): Promise<AgentTask> {
    return agentsProvider.retryTask(taskId);
  },
};

export const reportsService = {
  async list(): Promise<ReportSummary[]> {
    return reportsProvider.list();
  },
  async refreshReports(): Promise<ReportSummary[]> {
    return reportsProvider.refreshReports();
  },
  async exportPdf(id: string): Promise<{ downloadUrl: string; filename: string }> {
    return reportsProvider.exportPdf(id);
  },
};

export const notificationsService = {
  async list(): Promise<NotificationItem[]> {
    return notificationsProvider.list();
  },
  async markAsRead(id?: string): Promise<boolean> {
    return notificationsProvider.markAsRead(id);
  },
};

export const workspaceService = {
  async getWorkspace(): Promise<Workspace> {
    return workspaceProvider.getWorkspace();
  },
  async updateWorkspace(data: Partial<Workspace>): Promise<Workspace> {
    return workspaceProvider.updateWorkspace(data);
  },
  async getTeamMembers(): Promise<User[]> {
    return workspaceProvider.getTeamMembers();
  },
};

export const authService = {
  async getCurrentUser(): Promise<User | null> {
    return authProvider.getCurrentUser();
  },
  async login(email: string): Promise<User> {
    return authProvider.login(email);
  },
  async logout(): Promise<void> {
    return authProvider.logout();
  },
  getSessionToken(): string | null {
    return authProvider.getSessionToken();
  },
};

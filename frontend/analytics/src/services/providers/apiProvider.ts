import { apiClient } from "../apiClient";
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
import type {
  IActionPlansProvider,
  IAgentsProvider,
  IAnalyticsProvider,
  IAuthProvider,
  ICompetitorsProvider,
  IDecisionsProvider,
  IInsightsProvider,
  INotificationsProvider,
  IPromptsProvider,
  IReportsProvider,
  ISourcesProvider,
  IWorkspaceProvider,
} from "./interfaces";

export class ApiAnalyticsProvider implements IAnalyticsProvider {
  getSummary(): Promise<OverviewSummary> {
    return apiClient.get<OverviewSummary>("/overview/summary");
  }
  getVisibilitySeries(period: string = "30d"): Promise<VisibilityPoint[]> {
    return apiClient.get<VisibilityPoint[]>("/visibility/series", { params: { period } });
  }
  getModelPerformance(): Promise<ModelPerformance[]> {
    return apiClient.get<ModelPerformance[]>("/visibility/models");
  }
  getScanStatus(): Promise<ScanStatus> {
    return apiClient.get<ScanStatus>("/scans/latest");
  }
  triggerScan(): Promise<ScanStatus> {
    return apiClient.post<ScanStatus>("/scans");
  }
}

export class ApiPromptsProvider implements IPromptsProvider {
  list(filter?: FilterParams): Promise<PromptPerformance[]> {
    return apiClient.get<PromptPerformance[]>("/prompts", {
      params: {
        categories: filter?.categories?.join(","),
        search: filter?.search,
        limit: filter?.limit,
      },
    });
  }
  get(id: string): Promise<PromptPerformance | undefined> {
    return apiClient.get<PromptPerformance>(`/prompts/${id}`);
  }
  getClusters(): Promise<PromptCluster[]> {
    return apiClient.get<PromptCluster[]>("/prompts/clusters");
  }
}

export class ApiCompetitorsProvider implements ICompetitorsProvider {
  list(): Promise<CompetitorRow[]> {
    return apiClient.get<CompetitorRow[]>("/competitors");
  }
  get(id: string): Promise<CompetitorRow | undefined> {
    return apiClient.get<CompetitorRow>(`/competitors/${id}`);
  }
}

export class ApiSourcesProvider implements ISourcesProvider {
  list(filter?: FilterParams): Promise<CitationSource[]> {
    return apiClient.get<CitationSource[]>("/sources", {
      params: {
        categories: filter?.categories?.join(","),
        search: filter?.search,
        limit: filter?.limit,
      },
    });
  }
  get(id: string): Promise<CitationSource | undefined> {
    return apiClient.get<CitationSource>(`/sources/${id}`);
  }
}

export class ApiInsightsProvider implements IInsightsProvider {
  list(): Promise<Insight[]> {
    return apiClient.get<Insight[]>("/insights");
  }
  get(id: string): Promise<Insight | undefined> {
    return apiClient.get<Insight>(`/insights/${id}`);
  }
  updateStatus(id: string, status: Insight["status"]): Promise<Insight | undefined> {
    return apiClient.patch<Insight>(`/insights/${id}`, { status });
  }
}

export class ApiDecisionsProvider implements IDecisionsProvider {
  list(): Promise<DecisionItem[]> {
    return apiClient.get<DecisionItem[]>("/decisions");
  }
  get(id: string): Promise<DecisionItem | undefined> {
    return apiClient.get<DecisionItem>(`/decisions/${id}`);
  }
  getOutcomes(): Promise<RecommendationOutcome[]> {
    return apiClient.get<RecommendationOutcome[]>("/decisions/outcomes");
  }
}

export class ApiActionPlansProvider implements IActionPlansProvider {
  list(): Promise<ActionPlanItem[]> {
    return apiClient.get<ActionPlanItem[]>("/action-plans");
  }
  get(id: ActionPlanId): Promise<ActionPlanItem | undefined> {
    return apiClient.get<ActionPlanItem>(`/action-plans/${id}`);
  }
  create(plan: Omit<ActionPlanItem, "id" | "createdAt" | "updatedAt">): Promise<ActionPlanItem> {
    return apiClient.post<ActionPlanItem>("/action-plans", plan);
  }
  updateStatus(id: ActionPlanId, status: ActionPlanItem["status"]): Promise<ActionPlanItem | undefined> {
    return apiClient.patch<ActionPlanItem>(`/action-plans/${id}`, { status });
  }
  delete(id: ActionPlanId): Promise<boolean> {
    return apiClient.delete<boolean>(`/action-plans/${id}`);
  }
}

export class ApiAgentsProvider implements IAgentsProvider {
  list(): Promise<AgentTask[]> {
    return apiClient.get<AgentTask[]>("/agents");
  }
  get(id: string): Promise<AgentTask | undefined> {
    return apiClient.get<AgentTask>(`/agents/${id}`);
  }
  triggerRun(agentId: string): Promise<AgentTask> {
    return apiClient.post<AgentTask>(`/agents/${agentId}/runs`);
  }
  retryTask(taskId: string): Promise<AgentTask> {
    return apiClient.post<AgentTask>(`/agents/tasks/${taskId}/retry`);
  }
}

export class ApiReportsProvider implements IReportsProvider {
  list(): Promise<ReportSummary[]> {
    return apiClient.get<ReportSummary[]>("/reports");
  }
  get(id: string): Promise<ReportSummary | undefined> {
    return apiClient.get<ReportSummary>(`/reports/${id}`);
  }
  refreshReports(): Promise<ReportSummary[]> {
    return apiClient.post<ReportSummary[]>("/reports/refresh");
  }
  exportPdf(id: string): Promise<{ downloadUrl: string; filename: string }> {
    return apiClient.post<{ downloadUrl: string; filename: string }>(`/reports/${id}/export-pdf`);
  }
}

export class ApiNotificationsProvider implements INotificationsProvider {
  list(): Promise<NotificationItem[]> {
    return apiClient.get<NotificationItem[]>("/notifications");
  }
  markAsRead(id?: string): Promise<boolean> {
    return apiClient.patch<boolean>("/notifications/read", { id });
  }
}

export class ApiWorkspaceProvider implements IWorkspaceProvider {
  getWorkspace(): Promise<Workspace> {
    return apiClient.get<Workspace>("/workspace");
  }
  updateWorkspace(data: Partial<Workspace>): Promise<Workspace> {
    return apiClient.patch<Workspace>("/workspace", data);
  }
  getTeamMembers(): Promise<User[]> {
    return apiClient.get<User[]>("/workspace/members");
  }
}

export class ApiAuthProvider implements IAuthProvider {
  getCurrentUser(): Promise<User | null> {
    return apiClient.get<User>("/auth/me");
  }
  login(email: string): Promise<User> {
    return apiClient.post<User>("/auth/login", { email });
  }
  async logout(): Promise<void> {
    await apiClient.post<void>("/auth/logout");
    localStorage.removeItem("dyvin_auth_token");
  }
  getSessionToken(): string | null {
    return localStorage.getItem("dyvin_auth_token");
  }
}

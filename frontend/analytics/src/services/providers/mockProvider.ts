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

// In-memory state for MockProvider to simulate real persistence during session
const state = {
  actionPlans: [
    {
      id: "ap-overview-1",
      workspaceId: "ws_demo_northwind",
      title: "Counter Atlas AI Commercial Prompt Gain",
      goal: "Reclaim #1 spot on commercial queries by updating Gartner citation coverage.",
      evidence: "Atlas AI gained +9.2 pts on commercial comparison prompts across 4 new citations.",
      priority: "P0",
      impact: "High",
      effort: "Low",
      targetMetric: "Commercial Prompt Visibility (61.2% → 68.0%)",
      baseline: "61.2%",
      target: "68.0%",
      gap: "+6.8 pts",
      status: "In progress",
      outcomeStatus: "Measurement pending",
      owner: "Alex Mercer",
      createdAt: "2026-08-01T10:00:00Z",
      updatedAt: "2026-08-10T12:00:00Z",
    },
  ] as ActionPlanItem[],

  decisions: [...activeDecisions] as DecisionItem[],
  insights: [...insights] as Insight[],
  agentTasks: [...agentTasks] as AgentTask[],
  workspace: {
    id: "ws_demo_northwind",
    name: "Northwind Labs",
    domain: "northwind.ai",
    brandName: "Dyvin AI",
    industry: "Enterprise AI & Software",
    createdAt: "2026-06-01T00:00:00Z",
    updatedAt: "2026-08-10T12:00:00Z",
    plan: "enterprise",
    status: "active",
    latestScanId: "scan_20260810_001",
  } as Workspace,

  scanStatus: {
    id: "scan_20260810_001",
    workspaceId: "ws_demo_northwind",
    status: "completed",
    promptCount: 248,
    modelCoverage: 6,
    startedAt: "2026-08-10T11:48:00Z",
    completedAt: "2026-08-10T11:52:00Z",
    freshnessPercentage: 99.4,
    lastScannedMinutesAgo: 12,
  } as ScanStatus,

  notifications: [
    {
      id: "n-1",
      workspaceId: "ws_demo_northwind",
      title: "AI Visibility Surge (+8.7 pts)",
      body: "ChatGPT and Gemini commercial prompt rankings improved following G2 citation updates.",
      time: "2h ago",
      priority: "Important",
      actionLabel: "View Drivers →",
      actionRoute: "/visibility",
      read: false,
      createdAt: "2026-08-10T10:00:00Z",
    },
    {
      id: "n-2",
      workspaceId: "ws_demo_northwind",
      title: "Competitor Citation Opportunity",
      body: "Atlas AI acquired 4 new citations on gartner.com where Dyvin AI is currently unmentioned.",
      time: "5h ago",
      priority: "Critical",
      actionLabel: "Review Sources →",
      actionRoute: "/sources",
      read: false,
      createdAt: "2026-08-10T07:00:00Z",
    },
    {
      id: "n-3",
      workspaceId: "ws_demo_northwind",
      title: "Autonomous Agent Task Completed",
      body: "Source Scout completed 30-day citation gap analysis across 148 tracked domains.",
      time: "1d ago",
      priority: "Informational",
      actionLabel: "Open Agent Work →",
      actionRoute: "/agents",
      read: true,
      createdAt: "2026-08-09T12:00:00Z",
    },
  ] as NotificationItem[],

  reports: [
    {
      id: "rep-1",
      workspaceId: "ws_demo_northwind",
      title: "Monthly AI Visibility & Share of Voice Audit",
      date: "August 2026",
      slides: 6,
      author: "Dyvin AI Intelligence Engine",
      summary: "Comprehensive executive breakdown covering ChatGPT, Claude, Gemini, and Perplexity performance.",
      highlights: [
        "Overall visibility: 68.4% (+8.7 pts)",
        "Share of voice: 24.1%",
        "148 citation domains analyzed",
        "Top commercial prompt win rate: 82.4%",
      ],
      sourceRoute: "/overview",
      generatedAt: "14 min ago",
      sourceScanId: "scan_20260810_001",
      status: "ready",
    },
    {
      id: "rep-2",
      workspaceId: "ws_demo_northwind",
      title: "Competitive Landscape & Gap Analysis",
      date: "Q3 2026",
      slides: 4,
      author: "Competitive Intelligence Agent",
      summary: "Head-to-head comparison against Atlas AI, SignalFlow, and Vector Labs across 248 tracked commercial prompts.",
      highlights: [
        "Closed gap with Atlas AI to 2.8 pts",
        "Lead in commercial category prompts (82.4%)",
        "3 key competitor weak points identified on Gartner & TechCrunch",
      ],
      sourceRoute: "/competitors",
      generatedAt: "2h ago",
      sourceScanId: "scan_20260810_001",
      status: "ready",
    },
  ] as ReportSummary[],

  promptClusters: [
    {
      id: "cluster-1",
      name: "Enterprise AI Visibility",
      promptCount: 42,
      visibility: 82.4,
      leadingCompetitor: "Dyvin AI (#1)",
      weakestModel: "Copilot",
      citationGap: "g2.com",
      trend: 12.4,
      recommendation: "Maintain G2 review volume to preserve #1 spot on ChatGPT and Gemini.",
    },
    {
      id: "cluster-2",
      name: "AI Search Analytics",
      promptCount: 31,
      visibility: 74.1,
      leadingCompetitor: "Dyvin AI (#2)",
      weakestModel: "Grok",
      citationGap: "reddit.com",
      trend: 6.9,
      recommendation: "Publish updated tutorial to capture top position from manual API auditing blogs.",
    },
    {
      id: "cluster-3",
      name: "Competitor Comparison",
      promptCount: 27,
      visibility: 61.8,
      leadingCompetitor: "Atlas AI (#1)",
      weakestModel: "Perplexity",
      citationGap: "gartner.com",
      trend: -2.1,
      recommendation: "Publish comparison whitepaper to capture Gartner citation advantage.",
    },
    {
      id: "cluster-4",
      name: "Enterprise Reporting",
      promptCount: 19,
      visibility: 19.4,
      leadingCompetitor: "Atlas AI (#1)",
      weakestModel: "Claude",
      citationGap: "forbes.com",
      trend: -7.3,
      recommendation: "P0 Priority: Dyvin AI currently unmentioned due to missing Gartner research coverage.",
    },
  ] as PromptCluster[],
};

export class MockAnalyticsProvider implements IAnalyticsProvider {
  async getSummary(): Promise<OverviewSummary> {
    return {
      ...summary,
      lastUpdatedAt: state.scanStatus.completedAt,
      scanId: state.scanStatus.id,
    };
  }
  async getVisibilitySeries(period: string = "30d"): Promise<VisibilityPoint[]> {
    return visibilitySeries[period] ?? visibilitySeries["30d"]!;
  }
  async getModelPerformance(): Promise<ModelPerformance[]> {
    return modelPerformance;
  }
  async getScanStatus(): Promise<ScanStatus> {
    return state.scanStatus;
  }
  async triggerScan(): Promise<ScanStatus> {
    state.scanStatus = {
      ...state.scanStatus,
      startedAt: new Date().toISOString(),
      completedAt: new Date().toISOString(),
      lastScannedMinutesAgo: 0,
      freshnessPercentage: 100,
    };
    return state.scanStatus;
  }
}

export class MockPromptsProvider implements IPromptsProvider {
  async list(filter?: FilterParams): Promise<PromptPerformance[]> {
    let result = prompts;
    if (filter?.categories && filter.categories.length > 0 && !filter.categories.includes("All")) {
      result = result.filter((p) => filter.categories!.includes(p.category));
    }
    if (filter?.search) {
      const q = filter.search.toLowerCase();
      result = result.filter((p) => p.prompt.toLowerCase().includes(q));
    }
    return result;
  }
  async get(id: string): Promise<PromptPerformance | undefined> {
    return prompts.find((p) => p.id === id);
  }
  async getClusters(): Promise<PromptCluster[]> {
    return state.promptClusters;
  }
}

export class MockCompetitorsProvider implements ICompetitorsProvider {
  async list(): Promise<CompetitorRow[]> {
    return competitors;
  }
  async get(id: string): Promise<CompetitorRow | undefined> {
    return competitors.find((c) => c.id === id);
  }
}

export class MockSourcesProvider implements ISourcesProvider {
  async list(filter?: FilterParams): Promise<CitationSource[]> {
    let result = sources;
    if (filter?.categories && filter.categories.length > 0 && !filter.categories.includes("All")) {
      result = result.filter((s) => filter.categories!.includes(s.category || ""));
    }
    if (filter?.search) {
      const q = filter.search.toLowerCase();
      result = result.filter((s) => s.domain.toLowerCase().includes(q));
    }
    return result;
  }
  async get(id: string): Promise<CitationSource | undefined> {
    return sources.find((s) => s.id === id);
  }
}

export class MockInsightsProvider implements IInsightsProvider {
  async list(): Promise<Insight[]> {
    return state.insights;
  }
  async get(id: string): Promise<Insight | undefined> {
    return state.insights.find((i) => i.id === id);
  }
  async updateStatus(id: string, status: Insight["status"]): Promise<Insight | undefined> {
    const item = state.insights.find((i) => i.id === id);
    if (item) {
      item.status = status;
    }
    return item;
  }
}

export class MockDecisionsProvider implements IDecisionsProvider {
  async list(): Promise<DecisionItem[]> {
    return state.decisions;
  }
  async get(id: string): Promise<DecisionItem | undefined> {
    return state.decisions.find((d) => d.id === id);
  }
  async getOutcomes(): Promise<RecommendationOutcome[]> {
    return previousRecommendations as RecommendationOutcome[];
  }
}

export class MockActionPlansProvider implements IActionPlansProvider {
  async list(): Promise<ActionPlanItem[]> {
    return state.actionPlans;
  }
  async get(id: ActionPlanId): Promise<ActionPlanItem | undefined> {
    return state.actionPlans.find((p) => p.id === id);
  }
  async create(plan: Omit<ActionPlanItem, "id" | "createdAt" | "updatedAt">): Promise<ActionPlanItem> {
    const existing = state.actionPlans.find((p) => p.title === plan.title);
    if (existing) {
      return existing;
    }
    const newPlan: ActionPlanItem = {
      ...plan,
      id: `ap-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    state.actionPlans.push(newPlan);
    return newPlan;
  }
  async updateStatus(id: ActionPlanId, status: ActionPlanItem["status"]): Promise<ActionPlanItem | undefined> {
    const item = state.actionPlans.find((p) => p.id === id);
    if (item) {
      item.status = status;
      item.updatedAt = new Date().toISOString();
      if (status === "Complete") {
        item.completedAt = new Date().toISOString();
        item.outcomeStatus = "Measurement pending";
      }
    }
    return item;
  }
  async delete(id: ActionPlanId): Promise<boolean> {
    const idx = state.actionPlans.findIndex((p) => p.id === id);
    if (idx !== -1) {
      state.actionPlans.splice(idx, 1);
      return true;
    }
    return false;
  }
}

export class MockAgentsProvider implements IAgentsProvider {
  async list(): Promise<AgentTask[]> {
    return state.agentTasks;
  }
  async get(id: string): Promise<AgentTask | undefined> {
    return state.agentTasks.find((t) => t.id === id);
  }
  async triggerRun(agentId: string): Promise<AgentTask> {
    const newTask: AgentTask = {
      id: `task-${Date.now()}`,
      agent: agentId,
      subject: "Real-time query and citation audit",
      progress: 10,
      status: "running",
      currentStage: "Initiating LLM prompt verification pipeline",
      results: ["Query dataset initialized"],
      outputs: ["Queued in scanner"],
      lastRunAt: new Date().toISOString(),
    };
    state.agentTasks.unshift(newTask);
    return newTask;
  }
  async retryTask(taskId: string): Promise<AgentTask> {
    const task = state.agentTasks.find((t) => t.id === taskId);
    if (task) {
      task.status = "running";
      task.progress = 25;
      delete task.reason;
      task.currentStage = "Retrying live model connection stream";
    }
    return task || state.agentTasks[0]!;
  }
}

export class MockReportsProvider implements IReportsProvider {
  async list(): Promise<ReportSummary[]> {
    return state.reports;
  }
  async get(id: string): Promise<ReportSummary | undefined> {
    return state.reports.find((r) => r.id === id);
  }
  async refreshReports(): Promise<ReportSummary[]> {
    state.reports.forEach((r) => {
      r.generatedAt = "Just now";
    });
    return state.reports;
  }
  async exportPdf(id: string): Promise<{ downloadUrl: string; filename: string }> {
    return {
      downloadUrl: `/exports/dyvin-ai-report-${id}.pdf`,
      filename: `dyvin-ai-executive-report-${id}.pdf`,
    };
  }
}

export class MockNotificationsProvider implements INotificationsProvider {
  async list(): Promise<NotificationItem[]> {
    return state.notifications;
  }
  async markAsRead(id?: string): Promise<boolean> {
    if (id) {
      const item = state.notifications.find((n) => n.id === id);
      if (item) item.read = true;
    } else {
      state.notifications.forEach((n) => {
        n.read = true;
      });
    }
    return true;
  }
}

export class MockWorkspaceProvider implements IWorkspaceProvider {
  async getWorkspace(): Promise<Workspace> {
    return state.workspace;
  }
  async updateWorkspace(data: Partial<Workspace>): Promise<Workspace> {
    state.workspace = { ...state.workspace, ...data, updatedAt: new Date().toISOString() };
    return state.workspace;
  }
  async getTeamMembers(): Promise<User[]> {
    return [
      { id: "u-1", name: "Alex Mercer", email: "alex@northwind.ai", role: "owner" },
      { id: "u-2", name: "Sarah Chen", email: "sarah@northwind.ai", role: "admin" },
      { id: "u-3", name: "Demo User", email: "demo@dyvin.ai", role: "analyst" },
    ];
  }
}

export class MockAuthProvider implements IAuthProvider {
  async getCurrentUser(): Promise<User | null> {
    return { id: "u-1", name: "Alex Mercer", email: "alex@northwind.ai", role: "owner" };
  }
  async login(email: string): Promise<User> {
    return { id: "u-1", name: email.split("@")[0] || "User", email, role: "owner" };
  }
  async logout(): Promise<void> {
    localStorage.removeItem("dyvin_auth_token");
  }
  getSessionToken(): string | null {
    return localStorage.getItem("dyvin_auth_token") || "demo_token_authenticated";
  }
}

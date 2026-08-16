import {
  ApiActionPlansProvider,
  ApiAgentsProvider,
  ApiAnalyticsProvider,
  ApiAuthProvider,
  ApiCompetitorsProvider,
  ApiDecisionsProvider,
  ApiInsightsProvider,
  ApiNotificationsProvider,
  ApiPromptsProvider,
  ApiReportsProvider,
  ApiSourcesProvider,
  ApiWorkspaceProvider,
} from "./apiProvider";
import {
  MockActionPlansProvider,
  MockAgentsProvider,
  MockAnalyticsProvider,
  MockAuthProvider,
  MockCompetitorsProvider,
  MockDecisionsProvider,
  MockInsightsProvider,
  MockNotificationsProvider,
  MockPromptsProvider,
  MockReportsProvider,
  MockSourcesProvider,
  MockWorkspaceProvider,
} from "./mockProvider";

const dataMode = (import.meta.env["VITE_DATA_MODE"] as string) || "mock";
const isApi = dataMode === "api";

export const analyticsProvider = isApi ? new ApiAnalyticsProvider() : new MockAnalyticsProvider();
export const promptsProvider = isApi ? new ApiPromptsProvider() : new MockPromptsProvider();
export const competitorsProvider = isApi ? new ApiCompetitorsProvider() : new MockCompetitorsProvider();
export const sourcesProvider = isApi ? new ApiSourcesProvider() : new MockSourcesProvider();
export const insightsProvider = isApi ? new ApiInsightsProvider() : new MockInsightsProvider();
export const decisionsProvider = isApi ? new ApiDecisionsProvider() : new MockDecisionsProvider();
export const actionPlansProvider = isApi ? new ApiActionPlansProvider() : new MockActionPlansProvider();
export const agentsProvider = isApi ? new ApiAgentsProvider() : new MockAgentsProvider();
export const reportsProvider = isApi ? new ApiReportsProvider() : new MockReportsProvider();
export const notificationsProvider = isApi ? new ApiNotificationsProvider() : new MockNotificationsProvider();
export const workspaceProvider = isApi ? new ApiWorkspaceProvider() : new MockWorkspaceProvider();
export const authProvider = isApi ? new ApiAuthProvider() : new MockAuthProvider();

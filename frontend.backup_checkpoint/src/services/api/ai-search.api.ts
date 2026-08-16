import { apiClient } from './client';
import type {
  AiSearchOverview,
  AiSearchVisibilityTrend,
  AiSearchPromptItem,
  CitationOverview,
  RetrievalAnalytics,
  ModelGeoComparison,
  CompetitorBenchmark,
  DomainAnalyticsItem,
  UrlAnalyticsItem,
  KeywordGeoItem,
  GeoRecommendationItem,
} from '@app-types/ai-search.types';

export const aiSearchApi = {
  getDashboard: async (): Promise<AiSearchOverview> => {
    const { data } = await apiClient.get<AiSearchOverview>('/ai-search/dashboard');
    return data;
  },

  getVisibility: async (orgId?: string): Promise<AiSearchVisibilityTrend[]> => {
    const { data } = await apiClient.get<AiSearchVisibilityTrend[]>('/ai-search/visibility', {
      params: { orgId },
    });
    return data;
  },

  getPrompts: async (orgId?: string): Promise<AiSearchPromptItem[]> => {
    const { data } = await apiClient.get<AiSearchPromptItem[]>('/ai-search/prompts', {
      params: { orgId },
    });
    return data;
  },

  trackPrompt: async (payload: { organizationId: string; promptText: string; modelName?: string }): Promise<AiSearchPromptItem> => {
    const { data } = await apiClient.post<AiSearchPromptItem>('/ai-search/prompts', payload);
    return data;
  },

  getCitations: async (): Promise<CitationOverview> => {
    const { data } = await apiClient.get<CitationOverview>('/ai-search/citations');
    return data;
  },

  getRetrieval: async (): Promise<RetrievalAnalytics> => {
    const { data } = await apiClient.get<RetrievalAnalytics>('/ai-search/retrieval');
    return data;
  },

  getModels: async (): Promise<ModelGeoComparison[]> => {
    const { data } = await apiClient.get<ModelGeoComparison[]>('/ai-search/models');
    return data;
  },

  getCompetitors: async (): Promise<CompetitorBenchmark[]> => {
    const { data } = await apiClient.get<CompetitorBenchmark[]>('/ai-search/competitors');
    return data;
  },

  getDomains: async (): Promise<DomainAnalyticsItem[]> => {
    const { data } = await apiClient.get<DomainAnalyticsItem[]>('/ai-search/domains');
    return data;
  },

  getUrls: async (): Promise<UrlAnalyticsItem[]> => {
    const { data } = await apiClient.get<UrlAnalyticsItem[]>('/ai-search/urls');
    return data;
  },

  getKeywords: async (): Promise<KeywordGeoItem[]> => {
    const { data } = await apiClient.get<KeywordGeoItem[]>('/ai-search/keywords');
    return data;
  },

  uploadKeywords: async (payload: { fileName: string; keywordsCount?: number }) => {
    const { data } = await apiClient.post('/ai-search/keywords/upload', payload);
    return data;
  },

  getRecommendations: async (): Promise<GeoRecommendationItem[]> => {
    const { data } = await apiClient.get<GeoRecommendationItem[]>('/ai-search/recommendations');
    return data;
  },

  executeAction: async (actionType: string) => {
    const { data } = await apiClient.post('/ai-search/actions', { actionType });
    return data;
  },
};

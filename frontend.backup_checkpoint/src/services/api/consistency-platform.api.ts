import { apiClient } from './client';
import type {
  ModelConsistencyMetric,
  CompetitorConsistencyItem,
  ResearchThreatItem,
} from '@app-types/consistency-platform.types';

export const consistencyPlatformApi = {
  getModels: async (): Promise<ModelConsistencyMetric[]> => {
    const { data } = await apiClient.get<ModelConsistencyMetric[]>('/ai-search/models');
    return data;
  },

  getCompetitors: async (): Promise<CompetitorConsistencyItem[]> => {
    const { data } = await apiClient.get<CompetitorConsistencyItem[]>('/ai-search/competitors');
    return data;
  },

  getThreats: async (): Promise<ResearchThreatItem[]> => {
    const { data } = await apiClient.get<ResearchThreatItem[]>('/research/threats');
    return data;
  },

  getStatistics: async () => {
    const { data } = await apiClient.get('/ai-search/statistics');
    return data;
  },
};

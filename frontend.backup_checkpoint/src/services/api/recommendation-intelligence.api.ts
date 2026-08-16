import { apiClient } from './client';
import type {
  RecommendationItem,
  RecommendationEvidence,
  RecommendationDependency,
} from '@app-types/recommendation-intelligence.types';

export const recommendationApi = {
  getRecommendations: async (analysisId?: string): Promise<RecommendationItem[]> => {
    const { data } = await apiClient.get<RecommendationItem[]>('/recommendations', {
      params: { analysisId },
    });
    return data;
  },

  getRecommendationDetails: async (id: string): Promise<RecommendationItem> => {
    const { data } = await apiClient.get<RecommendationItem>(`/recommendations/${id}`);
    return data;
  },

  getEvidence: async (id: string): Promise<RecommendationEvidence[]> => {
    const { data } = await apiClient.get<RecommendationEvidence[]>(`/recommendations/${id}/evidence`);
    return data;
  },

  getDependencies: async (id: string): Promise<RecommendationDependency[]> => {
    const { data } = await apiClient.get<RecommendationDependency[]>(`/recommendations/${id}/dependencies`);
    return data;
  },

  generateRecommendations: async (analysisId: string) => {
    const { data } = await apiClient.post(`/analysis/${analysisId}/recommendations`);
    return data;
  },
};

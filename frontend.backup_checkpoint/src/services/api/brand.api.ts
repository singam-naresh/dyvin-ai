import { apiClient } from './client';
import type {
  VisibilityProfile,
  CitationItem,
  CitationTimeline,
  CitationTrend,
  TopCitingDomain,
  VisibilityForecast,
} from '@app-types/brand.types';

export const brandApi = {
  getOverview: async (organizationId: string): Promise<VisibilityProfile> => {
    const { data } = await apiClient.get<VisibilityProfile>('/visibility', {
      params: { organizationId },
    });
    return data;
  },

  getScore: async (organizationId: string): Promise<VisibilityProfile> => {
    const { data } = await apiClient.get<VisibilityProfile>('/visibility/score', {
      params: { organizationId },
    });
    return data;
  },

  getHistory: async (profileId: string, days?: number): Promise<CitationTimeline[]> => {
    const { data } = await apiClient.get<CitationTimeline[]>('/visibility/history', {
      params: { profileId, days },
    });
    return data;
  },

  getTrends: async (profileId: string): Promise<CitationTrend> => {
    const { data } = await apiClient.get<CitationTrend>('/visibility/trends', {
      params: { profileId },
    });
    return data;
  },

  getForecast: async (profileId: string, days?: number): Promise<VisibilityForecast> => {
    const { data } = await apiClient.get<VisibilityForecast>('/visibility/forecast', {
      params: { profileId, days },
    });
    return data;
  },

  getCitations: async (aiSearchProjectId?: string): Promise<CitationItem[]> => {
    const { data } = await apiClient.get<CitationItem[]>('/citations', {
      params: { aiSearchProjectId },
    });
    return data;
  },

  getCitationTimeline: async (aiSearchProjectId?: string, days?: number): Promise<CitationTimeline[]> => {
    const { data } = await apiClient.get<CitationTimeline[]>('/citations/timeline', {
      params: { aiSearchProjectId, days },
    });
    return data;
  },

  getTopDomains: async (): Promise<TopCitingDomain[]> => {
    const { data } = await apiClient.get<TopCitingDomain[]>('/citations/domains');
    return data;
  },
};

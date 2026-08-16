import { apiClient } from './client';
import type {
  AttributionMetricSummary,
  RevenueImpactItem,
  PipelineStageVelocity,
} from '@app-types/attribution-platform.types';

export const attributionPlatformApi = {
  getOverview: async (orgId?: string): Promise<AttributionMetricSummary> => {
    const { data } = await apiClient.get<AttributionMetricSummary>('/execution/dashboard', {
      params: { orgId },
    });
    return data;
  },

  getRevenueImpact: async (): Promise<RevenueImpactItem[]> => {
    const { data } = await apiClient.get<RevenueImpactItem[]>('/execution/opportunities');
    return data;
  },

  getPipelineVelocity: async (): Promise<PipelineStageVelocity[]> => {
    const { data } = await apiClient.get<PipelineStageVelocity[]>('/execution/strategies');
    return data;
  },

  getStatistics: async () => {
    const { data } = await apiClient.get('/execution/statistics');
    return data;
  },
};

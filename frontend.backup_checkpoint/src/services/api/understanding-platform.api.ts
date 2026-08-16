import { apiClient } from './client';
import type {
  AiResponseLedgerItem,
  AiCitationLedgerItem,
  CrossModelStats,
  WarehouseStats,
} from '@app-types/understanding-platform.types';

export const understandingPlatformApi = {
  getHistory: async (take?: number): Promise<AiResponseLedgerItem[]> => {
    const { data } = await apiClient.get<AiResponseLedgerItem[]>('/intelligence/history', {
      params: { take },
    });
    return data;
  },

  getResponses: async (organizationId?: string): Promise<AiResponseLedgerItem[]> => {
    const { data } = await apiClient.get<AiResponseLedgerItem[]>('/intelligence/responses', {
      params: { organizationId },
    });
    return data;
  },

  getCitations: async (organizationId?: string): Promise<AiCitationLedgerItem[]> => {
    const { data } = await apiClient.get<AiCitationLedgerItem[]>('/intelligence/citations', {
      params: { organizationId },
    });
    return data;
  },

  getModels: async (): Promise<CrossModelStats> => {
    const { data } = await apiClient.get<CrossModelStats>('/intelligence/models');
    return data;
  },

  getWarehouseStats: async (): Promise<WarehouseStats> => {
    const { data } = await apiClient.get<WarehouseStats>('/intelligence/warehouse');
    return data;
  },

  replayResponse: async (responseId: string) => {
    const { data } = await apiClient.get('/intelligence/replay', {
      params: { responseId },
    });
    return data;
  },
};

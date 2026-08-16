import { apiClient } from './client';
import type {
  SloMetricItem,
  AlertItem,
  IncidentLog,
  DependencyHealthItem,
} from '@app-types/observability-platform.types';

export const observabilityPlatformApi = {
  getHealth: async () => {
    const { data } = await apiClient.get('/ops/health');
    return data;
  },

  getStatus: async () => {
    const { data } = await apiClient.get('/ops/status');
    return data;
  },

  getSlo: async (): Promise<SloMetricItem[]> => {
    const { data } = await apiClient.get<SloMetricItem[]>('/ops/slo');
    return data;
  },

  getSla: async () => {
    const { data } = await apiClient.get('/ops/sla');
    return data;
  },

  getAlerts: async (): Promise<AlertItem[]> => {
    const { data } = await apiClient.get<AlertItem[]>('/ops/alerts');
    return data;
  },

  getIncidents: async (): Promise<IncidentLog[]> => {
    const { data } = await apiClient.get<IncidentLog[]>('/ops/incidents');
    return data;
  },

  getCapacity: async () => {
    const { data } = await apiClient.get('/ops/capacity');
    return data;
  },

  getCosts: async () => {
    const { data } = await apiClient.get('/ops/costs');
    return data;
  },

  getPerformance: async () => {
    const { data } = await apiClient.get('/ops/performance');
    return data;
  },

  getDependencies: async (): Promise<DependencyHealthItem[]> => {
    const { data } = await apiClient.get<DependencyHealthItem[]>('/ops/dependencies');
    return data;
  },

  getPrometheusMetricsText: async (): Promise<string> => {
    const { data } = await apiClient.get<string>('/metrics', {
      headers: { Accept: 'text/plain' },
    });
    return data;
  },
};

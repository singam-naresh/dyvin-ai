import { get, post } from './client';
import type { ConnectedIntegration, IntegrationProvider, IntegrationStatus } from '@app-types/integration.types';

export async function getIntegrations(organizationId?: string): Promise<ConnectedIntegration[]> {
  return get<ConnectedIntegration[]>('/integrations', { params: { organizationId } });
}

export async function getProviders(): Promise<IntegrationProvider[]> {
  return get<IntegrationProvider[]>('/integrations/providers');
}

export async function getIntegrationStatus(organizationId?: string): Promise<IntegrationStatus> {
  return get<IntegrationStatus>('/integrations/status', { params: { organizationId } });
}

export async function connectIntegration(data: { providerId: string; authData: Record<string, any> }): Promise<ConnectedIntegration> {
  return post<ConnectedIntegration>('/integrations/connect', data);
}

export async function disconnectIntegration(integrationId: string): Promise<{ success: boolean }> {
  return post<{ success: boolean }>('/integrations/disconnect', { integrationId });
}

export async function syncIntegration(integrationId: string, direction?: string) {
  return post('/integrations/sync', { integrationId, direction });
}

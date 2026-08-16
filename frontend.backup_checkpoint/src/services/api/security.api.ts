import { client } from './client';
import type {
  SecurityDashboardData,
  ThreatItem,
  SecurityIncident,
  RiskOverview,
  BlockedSummary,
  SessionSecuritySummary,
  DeviceStats,
  IpReputationStats,
  SecurityAuditItem,
  SecurityStats,
} from '@app-types/security.types';

export async function getDashboard(): Promise<SecurityDashboardData> {
  const res = await client.get<SecurityDashboardData>('/security/dashboard');
  return res.data;
}

export async function getThreats(): Promise<ThreatItem[]> {
  const res = await client.get<ThreatItem[]>('/security/threats');
  return res.data;
}

export async function getIncidents(): Promise<SecurityIncident[]> {
  const res = await client.get<SecurityIncident[]>('/security/incidents');
  return res.data;
}

export async function getRisk(): Promise<RiskOverview> {
  const res = await client.get<RiskOverview>('/security/risk');
  return res.data;
}

export async function getBlockedSummary(): Promise<BlockedSummary> {
  const res = await client.get<BlockedSummary>('/security/blocked');
  return res.data;
}

export async function getSessionsSummary(): Promise<SessionSecuritySummary> {
  const res = await client.get<SessionSecuritySummary>('/security/sessions');
  return res.data;
}

export async function getDevicesStats(): Promise<DeviceStats> {
  const res = await client.get<DeviceStats>('/security/devices');
  return res.data;
}

export async function getIpReputation(): Promise<IpReputationStats> {
  const res = await client.get<IpReputationStats>('/security/ip-reputation');
  return res.data;
}

export async function getSecurityAudit(): Promise<SecurityAuditItem[]> {
  const res = await client.get<SecurityAuditItem[]>('/security/audit');
  return res.data;
}

export async function getSecurityStatistics(): Promise<SecurityStats> {
  const res = await client.get<SecurityStats>('/security/statistics');
  return res.data;
}

export async function revokeSession(sessionId: string): Promise<{ success: boolean }> {
  const res = await client.post<{ success: boolean }>('/security/revoke-session', {
    sessionId,
  });
  return res.data;
}

export async function unlockAccount(email: string): Promise<{ success: boolean }> {
  const res = await client.post<{ success: boolean }>('/security/unlock-account', {
    email,
  });
  return res.data;
}

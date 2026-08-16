import { get, post } from './client';
import type { AIActionItem, ActionPlaybookItem, ActionExecutionRecord } from '@app-types/action-engine.types';

export async function getActions(organizationId?: string): Promise<AIActionItem[]> {
  return get<AIActionItem[]>('/actions', { params: { organizationId } });
}

export async function getActionById(id: string): Promise<AIActionItem> {
  return get<AIActionItem>(`/actions/${id}`);
}

export async function createAction(data: { name: string; actionType: string; payload: Record<string, any> }): Promise<AIActionItem> {
  return post<AIActionItem>('/actions', data);
}

export async function runAction(id: string): Promise<AIActionItem> {
  return post<AIActionItem>(`/actions/${id}/run`);
}

export async function getPlaybooks(): Promise<ActionPlaybookItem[]> {
  return get<ActionPlaybookItem[]>('/playbooks');
}

export async function getActionExecutions(actionId?: string): Promise<ActionExecutionRecord[]> {
  return get<ActionExecutionRecord[]>('/executions', { params: { actionId } });
}

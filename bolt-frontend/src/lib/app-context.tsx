import { createContext, useContext, useState, type ReactNode } from 'react';

export interface Workspace {
  id: string;
  name: string;
  org: string;
  plan: string;
}

const workspaces: Workspace[] = [
  { id: 'ws-dyvin', name: 'Production', org: 'Dyvin AI', plan: 'Enterprise' },
  { id: 'ws-staging', name: 'Staging', org: 'Dyvin AI', plan: 'Enterprise' },
  { id: 'ws-acme', name: 'Acme Corp', org: 'Acme', plan: 'Growth' },
];

interface AppContextValue {
  workspace: Workspace;
  workspaces: Workspace[];
  setWorkspace: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [workspaceId, setWorkspaceId] = useState('ws-dyvin');
  const workspace = workspaces.find((w) => w.id === workspaceId) ?? workspaces[0];
  return (
    <AppContext.Provider value={{ workspace, workspaces, setWorkspace: setWorkspaceId }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

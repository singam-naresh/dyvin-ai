export interface UserSession {
  email: string;
  name: string;
  avatarUrl?: string;
  authenticated: boolean;
  isDemo?: boolean;
  loginTime: number;
}

export interface WorkspaceSession {
  brandDomain: string;
  brandName: string;
  industry: string;
  competitors: string[];
  trackedModels: string[];
}

const AUTH_KEY = 'dyvin_auth_session';
const TOKEN_KEY = 'dyvin_auth_token';
const REFRESH_TOKEN_KEY = 'dyvin_refresh_token';
const WORKSPACE_KEY = 'dyvin_workspace_session';

export const DEMO_CREDENTIALS = {
  email: 'demo@dyvin.ai',
  password: 'demo123',
};

const DEFAULT_WORKSPACE: WorkspaceSession = {
  brandDomain: 'dyvin.ai',
  brandName: 'DYVIN AI',
  industry: 'AI Search Intelligence',
  competitors: ['Atlas AI', 'Vector Systems', 'Cognitive Corp'],
  trackedModels: ['ChatGPT 4o', 'Claude 3.5 Sonnet', 'Gemini 1.5 Pro', 'Perplexity Pro'],
};

export const authService = {
  isDemoModeEnabled(): boolean {
    return import.meta.env.VITE_DEMO_MODE !== 'false';
  },

  getSession(): UserSession | null {
    try {
      const data = localStorage.getItem(AUTH_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  },

  getWorkspace(): WorkspaceSession {
    try {
      const data = localStorage.getItem(WORKSPACE_KEY);
      return data ? JSON.parse(data) : DEFAULT_WORKSPACE;
    } catch {
      return DEFAULT_WORKSPACE;
    }
  },

  loginAsDemo(): UserSession {
    const session: UserSession = {
      email: DEMO_CREDENTIALS.email,
      name: 'Demo User (Dev)',
      authenticated: true,
      isDemo: true,
      loginTime: Date.now(),
    };
    localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    localStorage.setItem(TOKEN_KEY, 'demo_jwt_access_token_dyvin_ai');
    localStorage.setItem(WORKSPACE_KEY, JSON.stringify(DEFAULT_WORKSPACE));
    return session;
  },

  async signUp(email: string, password?: string, brandDomain?: string): Promise<UserSession> {
    const rawName = (email || '').split('@')[0] || 'user';
    const parts = rawName.split(/[._-]/);
    const firstName = (parts[0] || 'Dyvin').replace(/\b\w/g, l => l.toUpperCase());
    const lastName = (parts[1] || 'User').replace(/\b\w/g, l => l.toUpperCase());
    const pwd = password || 'DyvinSecurePass2026!';

    try {
      const res = await fetch('/api/v1/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password: pwd,
          firstName,
          lastName,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.tokens?.accessToken) {
          localStorage.setItem(TOKEN_KEY, data.tokens.accessToken);
        }
        if (data.tokens?.refreshToken) {
          localStorage.setItem(REFRESH_TOKEN_KEY, data.tokens.refreshToken);
        }
      }
    } catch (e) {
      console.warn('Backend register request failed, saving local session:', e);
    }

    const session: UserSession = {
      email,
      name: `${firstName} ${lastName}`.trim(),
      authenticated: true,
      loginTime: Date.now(),
    };
    localStorage.setItem(AUTH_KEY, JSON.stringify(session));

    if (brandDomain) {
      const cleanedDomain = brandDomain.toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
      const rawBrand = cleanedDomain.split('.')[0] || 'brand';
      const brandName = rawBrand.replace(/\b\w/g, l => l.toUpperCase());
      const ws: WorkspaceSession = {
        ...DEFAULT_WORKSPACE,
        brandDomain: cleanedDomain,
        brandName: brandName || 'My Brand',
      };
      localStorage.setItem(WORKSPACE_KEY, JSON.stringify(ws));
    }
    return session;
  },

  async login(email: string, password?: string): Promise<UserSession> {
    if (email.toLowerCase() === DEMO_CREDENTIALS.email.toLowerCase()) {
      return this.loginAsDemo();
    }
    const pwd = password || 'DyvinSecurePass2026!';

    try {
      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pwd }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.tokens?.accessToken) {
          localStorage.setItem(TOKEN_KEY, data.tokens.accessToken);
        }
        if (data.tokens?.refreshToken) {
          localStorage.setItem(REFRESH_TOKEN_KEY, data.tokens.refreshToken);
        }
      }
    } catch (e) {
      console.warn('Backend login request error:', e);
    }

    const rawName = (email || '').split('@')[0] || 'user';
    const name = rawName.replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    const session: UserSession = {
      email,
      name: name || 'Dyvin User',
      authenticated: true,
      loginTime: Date.now(),
    };
    localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    return session;
  },

  updateWorkspace(updates: Partial<WorkspaceSession>): WorkspaceSession {
    const current = this.getWorkspace();
    const updated = { ...current, ...updates };
    localStorage.setItem(WORKSPACE_KEY, JSON.stringify(updated));
    return updated;
  },

  logout(): void {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  },

  isAuthenticated(): boolean {
    const session = this.getSession();
    return !!session?.authenticated;
  }
};

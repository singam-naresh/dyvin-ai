import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, Command, Bell, HelpCircle, ChevronRight, Sun, Moon } from 'lucide-react';
import { useOrgStore } from '@stores/orgStore';
import { useWorkspaceStore } from '@stores/workspaceStore';
import { useThemeStore } from '@stores/themeStore';
import { useNotificationStore } from '@stores/notificationStore';
import { cn } from '@lib/utils';

const ROUTE_LABELS: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/ai-search': 'AI Search',
  '/customer-intelligence': 'Competitors',
  '/recommendations': 'Recommendations',
  '/reports': 'Reports',
  '/workflow-studio': 'Workflow Studio',
  '/ai-workforce': 'AI Workforce',
  '/business-execution': 'Business Exec',
  '/governance': 'Governance',
  '/security': 'Security',
  '/settings': 'Settings',
};

export function TopNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { activeOrg } = useOrgStore();
  const { activeWorkspace } = useWorkspaceStore();
  const { theme, setTheme } = useThemeStore();
  const { unreadCount } = useNotificationStore();
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const activePath = '/' + location.pathname.split('/')[1];
  const activeLabel = ROUTE_LABELS[activePath] || 'Overview';
  const orgName = activeOrg?.name || 'Dyvin AI';
  const workspaceName = activeWorkspace?.name || 'Production Workspace';

  return (
    <>
      <header className="h-14 shrink-0 bg-white border-b border-ink-200 flex items-center gap-4 px-6 sticky top-0 z-sticky">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-sm">
          <span className="text-ink-400">{orgName}</span>
          <ChevronRight className="w-3.5 h-3.5 text-ink-300" />
          <span className="text-ink-400">{workspaceName}</span>
          <ChevronRight className="w-3.5 h-3.5 text-ink-300" />
          <span className="font-medium text-ink-900">{activeLabel}</span>
        </div>

        {/* Command search */}
        <button
          onClick={() => setPaletteOpen(true)}
          className="flex items-center gap-2 ml-auto h-9 px-3 bg-ink-50 border border-ink-200 rounded-md text-sm text-ink-400 hover:bg-ink-100 hover:border-ink-300 transition-colors w-64"
        >
          <Search className="w-4 h-4" />
          <span className="flex-1 text-left">Search or run command…</span>
          <kbd className="flex items-center gap-0.5 text-[10px] font-medium text-ink-400 bg-white border border-ink-200 rounded px-1 py-0.5">
            <Command className="w-2.5 h-2.5" />K
          </kbd>
        </button>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-md text-ink-500 hover:bg-ink-100 hover:text-ink-700 transition-colors"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button className="relative p-2 rounded-md text-ink-500 hover:bg-ink-100 hover:text-ink-700 transition-colors" aria-label="Notifications">
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full" />}
          </button>
          <button className="p-2 rounded-md text-ink-500 hover:bg-ink-100 hover:text-ink-700 transition-colors" aria-label="Help">
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </header>

      {paletteOpen && (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          onNavigate={(path) => {
            navigate(path);
            setPaletteOpen(false);
          }}
        />
      )}
    </>
  );
}

function CommandPalette({ onClose, onNavigate }: { onClose: () => void; onNavigate: (path: string) => void }) {
  const [query, setQuery] = useState('');

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', group: 'Overview' },
    { label: 'AI Search', path: '/ai-search', group: 'Intelligence' },
    { label: 'Competitors', path: '/customer-intelligence', group: 'Intelligence' },
    { label: 'Recommendations', path: '/recommendations', group: 'Intelligence' },
    { label: 'Reports', path: '/reports', group: 'Intelligence' },
    { label: 'Workflow Studio', path: '/workflow-studio', group: 'Automation' },
    { label: 'AI Workforce', path: '/ai-workforce', group: 'Automation' },
    { label: 'Business Exec', path: '/business-execution', group: 'Automation' },
    { label: 'Governance', path: '/governance', group: 'Governance & Risk' },
    { label: 'Security', path: '/security', group: 'Governance & Risk' },
    { label: 'Settings', path: '/settings', group: 'Governance & Risk' },
  ];

  const filtered = query
    ? navItems.filter((i) => i.label.toLowerCase().includes(query.toLowerCase()))
    : navItems;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] animate-fade-in">
      <div className="absolute inset-0 bg-ink-950/20" onClick={onClose} />
      <div className="relative w-full max-w-xl mx-4 bg-white border border-ink-200 rounded-lg shadow-overlay animate-rise-in overflow-hidden">
        <div className="flex items-center gap-2.5 px-4 h-12 border-b border-ink-200">
          <Search className="w-4 h-4 text-ink-400" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages or run a command…"
            className="flex-1 text-sm text-ink-900 placeholder:text-ink-400 bg-transparent outline-none"
          />
          <kbd className="text-[10px] font-medium text-ink-400 bg-ink-100 border border-ink-200 rounded px-1 py-0.5">ESC</kbd>
        </div>
        <div className="max-h-80 overflow-y-auto scrollbar-thin py-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-ink-400">No results for "{query}"</div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.path}
                onClick={() => onNavigate(item.path)}
                className="flex items-center gap-3 w-full px-3 py-2 text-left hover:bg-ink-50 transition-colors"
              >
                <Search className="w-4 h-4 text-ink-400 shrink-0" />
                <span className="text-sm font-medium text-ink-900">{item.label}</span>
                <span className="text-xs text-ink-400 ml-auto">{item.group}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Search,
  Users,
  BarChart3,
  Workflow,
  Bot,
  Zap,
  FileText,
  Building2,
  Shield,
  Settings,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { cn } from '@lib/utils';
import { useUiStore } from '@stores/uiStore';
import { useAuth } from '@hooks/useAuth';
import { OrganizationSwitcher } from '@components/organization/OrganizationSwitcher';

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
}

interface NavGroup {
  id: string;
  label: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    id: 'overview',
    label: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    id: 'intelligence',
    label: 'Intelligence',
    items: [
      { id: 'ai-search', label: 'AI Search', href: '/ai-search', icon: Search, badge: 'Live' },
      { id: 'competitors', label: 'Competitors', href: '/customer-intelligence', icon: Users },
      { id: 'recommendations', label: 'Recommendations', href: '/recommendations', icon: FileText, badge: '4' },
      { id: 'reports', label: 'Reports', href: '/reports', icon: BarChart3 },
    ],
  },
  {
    id: 'automation',
    label: 'Automation',
    items: [
      { id: 'workflow-studio', label: 'Workflow Studio', href: '/workflow-studio', icon: Workflow },
      { id: 'ai-workforce', label: 'AI Workforce', href: '/ai-workforce', icon: Bot },
      { id: 'business-exec', label: 'Business Exec', href: '/business-execution', icon: Zap },
    ],
  },
  {
    id: 'governance',
    label: 'Governance & Risk',
    items: [
      { id: 'governance', label: 'Governance', href: '/governance', icon: Building2 },
      { id: 'security', label: 'Security', href: '/security', icon: Shield },
      { id: 'settings', label: 'Settings', href: '/settings', icon: Settings },
    ],
  },
];

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useUiStore();
  const location = useLocation();
  const { user } = useAuth();

  const userInitials = user?.firstName && user?.lastName
    ? `${user.firstName[0]}${user.lastName[0]}`.toUpperCase()
    : 'CM';

  const userName = user?.firstName && user?.lastName
    ? `${user.firstName} ${user.lastName}`
    : 'C. Mendez';

  return (
    <aside
      className={cn(
        'shrink-0 h-full bg-white border-r border-ink-200 flex flex-col transition-all duration-200',
        sidebarCollapsed ? 'w-16' : 'w-60'
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-14 border-b border-ink-200 shrink-0">
        <div className="flex items-center justify-center w-7 h-7 rounded bg-ink-900 shrink-0">
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <path d="M4 4 L12 20 L20 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        {!sidebarCollapsed && (
          <div className="flex flex-col leading-none">
            <span className="text-sm font-bold text-ink-900 tracking-tight">Dyvin AI</span>
            <span className="text-[10px] text-ink-400 uppercase tracking-wider mt-0.5">Intelligence OS</span>
          </div>
        )}
      </div>

      {/* Workspace switcher */}
      <div className="px-3 py-3 border-b border-ink-200">
        <OrganizationSwitcher collapsed={sidebarCollapsed} />
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin px-2 py-3">
        {navGroups.map((group) => (
          <div key={group.id} className="mb-5">
            {!sidebarCollapsed && (
              <div className="px-2.5 mb-1.5 text-[10px] font-semibold text-ink-400 uppercase tracking-wider">
                {group.label}
              </div>
            )}
            <div className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const isActive = location.pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.id}
                    to={item.href}
                    title={sidebarCollapsed ? item.label : undefined}
                    className={cn(
                      'flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm font-medium transition-colors group',
                      isActive
                        ? 'bg-ink-900 text-white'
                        : 'text-ink-600 hover:bg-ink-100 hover:text-ink-900'
                    )}
                  >
                    <Icon className={cn('w-4 h-4 shrink-0', isActive ? 'text-white' : 'text-ink-400 group-hover:text-ink-600')} strokeWidth={2} />
                    {!sidebarCollapsed && (
                      <>
                        <span className="flex-1 text-left truncate">{item.label}</span>
                        {item.badge && (
                          <span
                            className={cn(
                              'text-[10px] font-semibold tnum px-1.5 py-0.5 rounded',
                              isActive ? 'bg-white/20 text-white' : 'bg-accent-50 text-accent-600'
                            )}
                          >
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Collapse & User Footer */}
      <div className="px-3 py-3 border-t border-ink-200 shrink-0 space-y-2">
        <button
          onClick={toggleSidebar}
          className="w-full flex items-center justify-between px-2 py-1 text-xs text-ink-400 hover:text-ink-700 transition-colors"
        >
          {!sidebarCollapsed && <span>Collapse Sidebar</span>}
          {sidebarCollapsed ? <ChevronRight className="w-4 h-4 mx-auto" /> : <ChevronLeft className="w-4 h-4" />}
        </button>

        <div className="flex items-center gap-2.5 px-1 pt-1">
          <div className="flex items-center justify-center w-7 h-7 rounded bg-accent-100 text-accent-700 text-xs font-semibold shrink-0">
            {userInitials}
          </div>
          {!sidebarCollapsed && (
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-ink-900 truncate leading-tight">{userName}</div>
              <div className="text-xs text-ink-400 truncate leading-tight">Admin · Dyvin AI</div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

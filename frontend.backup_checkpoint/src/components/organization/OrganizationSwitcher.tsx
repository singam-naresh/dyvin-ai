import React, { useState, useRef, useEffect } from 'react';
import { Building2, Check, ChevronsUpDown, Plus } from 'lucide-react';
import { useOrgStore } from '@stores/orgStore';
import { useWorkspaceStore } from '@stores/workspaceStore';
import { useWorkspaces } from '@hooks/useWorkspaces';
import { cn } from '@lib/utils';

interface OrganizationSwitcherProps {
  collapsed?: boolean;
  onOpenCreateOrg?: () => void;
  onOpenCreateWorkspace?: () => void;
}

export function OrganizationSwitcher({
  collapsed,
  onOpenCreateOrg,
  onOpenCreateWorkspace,
}: OrganizationSwitcherProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { organizations, activeOrg, setActiveOrg } = useOrgStore();
  const { workspaces, activeWorkspace, setActiveWorkspace } = useWorkspaceStore();

  useWorkspaces();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const safeOrgs = Array.isArray(organizations) ? organizations : [];
  const safeWorkspaces = Array.isArray(workspaces) ? workspaces : [];

  const orgName = activeOrg?.name || 'Dyvin AI';
  const workspaceName = activeWorkspace?.name || 'Production Workspace';

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'flex items-center gap-2 w-full px-2.5 py-2 rounded-md border border-ink-200 bg-white hover:bg-ink-50 transition-colors text-left',
          collapsed && 'justify-center px-1'
        )}
        aria-label="Switch workspace"
      >
        <div className="flex items-center justify-center w-7 h-7 rounded bg-ink-900 text-white shrink-0">
          <Building2 className="w-4 h-4" />
        </div>
        {!collapsed && (
          <>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-ink-900 truncate leading-tight">{orgName}</div>
              <div className="text-xs text-ink-500 truncate leading-tight">{workspaceName} · Enterprise</div>
            </div>
            <ChevronsUpDown className="w-4 h-4 text-ink-400 shrink-0" />
          </>
        )}
      </button>

      {open && (
        <div className="absolute top-full left-0 right-0 mt-1 z-40 bg-white border border-ink-200 rounded-md shadow-overlay animate-rise-in overflow-hidden min-w-[220px]">
          <div className="px-2.5 py-1.5 text-[10px] font-semibold text-ink-400 uppercase tracking-wide border-b border-ink-100 flex items-center justify-between">
            <span>Organizations</span>
            {onOpenCreateOrg && (
              <button
                type="button"
                onClick={() => { setOpen(false); onOpenCreateOrg(); }}
                className="text-[10px] text-accent-600 font-medium hover:underline flex items-center gap-0.5"
              >
                <Plus className="w-2.5 h-2.5" /> New
              </button>
            )}
          </div>
          {safeOrgs.map((org) => {
            const isSelected = org.id === activeOrg?.id;
            return (
              <button
                key={org.id}
                type="button"
                onClick={() => { setActiveOrg(org); setOpen(false); }}
                className={cn(
                  'flex items-center gap-2.5 w-full px-2.5 py-2 text-left hover:bg-ink-50 transition-colors',
                  isSelected && 'bg-accent-50'
                )}
              >
                <div className={cn('flex items-center justify-center w-7 h-7 rounded text-xs font-semibold shrink-0', isSelected ? 'bg-accent-600 text-white' : 'bg-ink-100 text-ink-600')}>
                  {org.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-ink-900 truncate">{org.name}</div>
                  <div className="text-xs text-ink-500 truncate">{org.slug}</div>
                </div>
                {isSelected && <Check className="w-4 h-4 text-accent-600 shrink-0" />}
              </button>
            );
          })}

          {safeWorkspaces.length > 0 && (
            <>
              <div className="px-2.5 py-1.5 text-[10px] font-semibold text-ink-400 uppercase tracking-wide border-t border-b border-ink-100 flex items-center justify-between mt-1">
                <span>Workspaces</span>
                {onOpenCreateWorkspace && (
                  <button
                    type="button"
                    onClick={() => { setOpen(false); onOpenCreateWorkspace(); }}
                    className="text-[10px] text-accent-600 font-medium hover:underline flex items-center gap-0.5"
                  >
                    <Plus className="w-2.5 h-2.5" /> New
                  </button>
                )}
              </div>
              {safeWorkspaces.map((ws) => {
                const isSelected = ws.id === activeWorkspace?.id;
                return (
                  <button
                    key={ws.id}
                    type="button"
                    onClick={() => { setActiveWorkspace(ws); setOpen(false); }}
                    className={cn(
                      'flex items-center gap-2.5 w-full px-2.5 py-2 text-left hover:bg-ink-50 transition-colors',
                      isSelected && 'bg-accent-50'
                    )}
                  >
                    <div className="flex-1 min-w-0 pl-2">
                      <div className="text-xs font-medium text-ink-900 truncate">{ws.name}</div>
                    </div>
                    {isSelected && <Check className="w-3.5 h-3.5 text-accent-600 shrink-0" />}
                  </button>
                );
              })}
            </>
          )}
        </div>
      )}
    </div>
  );
}

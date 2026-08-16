import { useState } from 'react';
import { Check, ChevronsUpDown, Building2 } from 'lucide-react';
import { useApp } from '@/lib/app-context';
import { cn } from '@/lib/format';

export function WorkspaceSwitcher() {
  const { workspace, workspaces, setWorkspace } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 w-full px-2.5 py-2 rounded-md border border-ink-200 bg-white hover:bg-ink-50 transition-colors text-left"
        aria-label="Switch workspace"
      >
        <div className="flex items-center justify-center w-7 h-7 rounded bg-ink-900 text-white shrink-0">
          <Building2 className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-ink-900 truncate leading-tight">{workspace.org}</div>
          <div className="text-xs text-ink-500 truncate leading-tight">{workspace.name} · {workspace.plan}</div>
        </div>
        <ChevronsUpDown className="w-4 h-4 text-ink-400 shrink-0" />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div className="absolute top-full left-0 right-0 mt-1 z-40 bg-white border border-ink-200 rounded-md shadow-overlay animate-rise-in">
            <div className="px-2.5 py-1.5 text-xs font-semibold text-ink-400 uppercase tracking-wide border-b border-ink-100">
              Workspaces
            </div>
            {workspaces.map((ws) => (
              <button
                key={ws.id}
                onClick={() => { setWorkspace(ws.id); setOpen(false); }}
                className={cn(
                  'flex items-center gap-2.5 w-full px-2.5 py-2 text-left hover:bg-ink-50 transition-colors',
                  ws.id === workspace.id && 'bg-accent-50',
                )}
              >
                <div className={cn('flex items-center justify-center w-7 h-7 rounded text-xs font-semibold shrink-0', ws.id === workspace.id ? 'bg-accent-600 text-white' : 'bg-ink-100 text-ink-600')}>
                  {ws.org.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-ink-900 truncate">{ws.org}</div>
                  <div className="text-xs text-ink-500 truncate">{ws.name} · {ws.plan}</div>
                </div>
                {ws.id === workspace.id && <Check className="w-4 h-4 text-accent-600 shrink-0" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

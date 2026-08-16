import { navGroups, iconMap } from '@/lib/navigation';
import { cn } from '@/lib/format';
import { WorkspaceSwitcher } from '@/shell/WorkspaceSwitcher';

export function Sidebar({ activeRoute, onNavigate }: { activeRoute: string; onNavigate: (route: string) => void }) {
  return (
    <aside className="w-60 shrink-0 h-full bg-white border-r border-ink-200 flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-14 border-b border-ink-200 shrink-0">
        <div className="flex items-center justify-center w-7 h-7 rounded bg-ink-900">
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <path d="M4 4 L12 20 L20 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="flex flex-col leading-none">
          <span className="text-sm font-bold text-ink-900 tracking-tight">Dyvin AI</span>
          <span className="text-[10px] text-ink-400 uppercase tracking-wider mt-0.5">Intelligence OS</span>
        </div>
      </div>

      {/* Workspace switcher */}
      <div className="px-3 py-3 border-b border-ink-200">
        <WorkspaceSwitcher />
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin px-2 py-3">
        {navGroups.map((group) => (
          <div key={group.id} className="mb-5">
            <div className="px-2.5 mb-1.5 text-[10px] font-semibold text-ink-400 uppercase tracking-wider">
              {group.label}
            </div>
            <div className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const Icon = iconMap[item.icon];
                const active = activeRoute === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={cn(
                      'flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-sm font-medium transition-colors group',
                      active
                        ? 'bg-ink-900 text-white'
                        : 'text-ink-600 hover:bg-ink-100 hover:text-ink-900',
                    )}
                  >
                    <Icon className={cn('w-4 h-4 shrink-0', active ? 'text-white' : 'text-ink-400 group-hover:text-ink-600')} strokeWidth={2} />
                    <span className="flex-1 text-left truncate">{item.label}</span>
                    {item.badge && (
                      <span className={cn(
                        'text-[10px] font-semibold tnum px-1.5 py-0.5 rounded',
                        active ? 'bg-white/20 text-white' : 'bg-danger-50 text-danger-600',
                      )}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-3 py-3 border-t border-ink-200 shrink-0">
        <div className="flex items-center gap-2.5 px-1">
          <div className="flex items-center justify-center w-7 h-7 rounded bg-accent-100 text-accent-700 text-xs font-semibold">
            CM
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-ink-900 truncate leading-tight">C. Mendez</div>
            <div className="text-xs text-ink-400 truncate leading-tight">Admin · Dyvin AI</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

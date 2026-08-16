import { useEffect, useState } from 'react';
import { Search, Command, Bell, HelpCircle, ChevronRight } from 'lucide-react';
import { useApp } from '@/lib/app-context';
import { navGroups, iconMap } from '@/lib/navigation';
import { cn } from '@/lib/format';

export function TopBar({ onNavigate, activeRoute }: { onNavigate: (r: string) => void; activeRoute: string }) {
  const { workspace } = useApp();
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

  // Find active nav label for breadcrumb
  let activeLabel = '';
  for (const g of navGroups) {
    const found = g.items.find((i) => i.id === activeRoute);
    if (found) { activeLabel = found.label; break; }
  }

  return (
    <>
      <header className="h-14 shrink-0 bg-white border-b border-ink-200 flex items-center gap-4 px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-sm">
          <span className="text-ink-400">{workspace.org}</span>
          <ChevronRight className="w-3.5 h-3.5 text-ink-300" />
          <span className="text-ink-400">{workspace.name}</span>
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
          <button className="p-2 rounded-md text-ink-500 hover:bg-ink-100 hover:text-ink-700 transition-colors" aria-label="Notifications">
            <Bell className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-md text-ink-500 hover:bg-ink-100 hover:text-ink-700 transition-colors" aria-label="Help">
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </header>

      {paletteOpen && <CommandPalette onClose={() => setPaletteOpen(false)} onNavigate={onNavigate} />}
    </>
  );
}

function CommandPalette({ onClose, onNavigate }: { onClose: () => void; onNavigate: (r: string) => void }) {
  const [query, setQuery] = useState('');

  const allItems = navGroups.flatMap((g) => g.items.map((i) => ({ ...i, group: g.label })));
  const filtered = query
    ? allItems.filter((i) => i.label.toLowerCase().includes(query.toLowerCase()))
    : allItems;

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
            filtered.map((item) => {
              const Icon = iconMap[item.icon];
              return (
                <button
                  key={item.id}
                  onClick={() => { onNavigate(item.id); onClose(); }}
                  className={cn('flex items-center gap-3 w-full px-3 py-2 text-left hover:bg-ink-50 transition-colors')}
                >
                  <Icon className="w-4 h-4 text-ink-400 shrink-0" />
                  <span className="text-sm font-medium text-ink-900">{item.label}</span>
                  <span className="text-xs text-ink-400 ml-auto">{item.group}</span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

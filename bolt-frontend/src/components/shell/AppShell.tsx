import { useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import { Sidebar } from '@/shell/Sidebar';
import { TopBar } from '@/shell/TopBar';

export function AppShell({ activeRoute, onNavigate, children }: { activeRoute: string; onNavigate: (r: string) => void; children: ReactNode }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="h-screen flex bg-ink-50 overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar activeRoute={activeRoute} onNavigate={onNavigate} />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileNavOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex animate-fade-in">
          <div className="absolute inset-0 bg-ink-950/30" onClick={() => setMobileNavOpen(false)} />
          <div className="relative animate-slide-in">
            <button onClick={() => setMobileNavOpen(false)} className="absolute -right-10 top-2 p-2 text-white" aria-label="Close menu">
              <X className="w-5 h-5" />
            </button>
            <Sidebar activeRoute={activeRoute} onNavigate={(r) => { onNavigate(r); setMobileNavOpen(false); }} />
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="lg:hidden flex items-center h-14 px-4 border-b border-ink-200 bg-white shrink-0">
          <button onClick={() => setMobileNavOpen(true)} className="p-2 -ml-2 rounded-md text-ink-600 hover:bg-ink-100" aria-label="Open menu">
            <Menu className="w-5 h-5" />
          </button>
          <span className="ml-2 text-sm font-semibold text-ink-900">Dyvin AI</span>
        </div>
        <TopBar onNavigate={onNavigate} activeRoute={activeRoute} />
        <main className="flex-1 overflow-y-auto scrollbar-thin">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

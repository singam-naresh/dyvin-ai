import { type ReactNode } from 'react';
import { cn } from '@/lib/format';

export function PageHeader({ title, description, actions, breadcrumbs }: { title: string; description?: string; actions?: ReactNode; breadcrumbs?: { label: string; href?: string }[] }) {
  return (
    <div className="flex flex-col gap-2 mb-8 animate-fade-in">
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav className="flex items-center gap-1.5 text-xs text-ink-400">
          {breadcrumbs.map((bc, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {i > 0 && <span className="text-ink-300">/</span>}
              <span className={cn(i === breadcrumbs.length - 1 ? 'text-ink-600' : '')}>{bc.label}</span>
            </span>
          ))}
        </nav>
      )}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex flex-col gap-1">
          <h1 className="text-title text-ink-900">{title}</h1>
          {description && <p className="text-sm text-ink-500 max-w-2xl leading-relaxed">{description}</p>}
        </div>
        {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
      </div>
    </div>
  );
}

export function Section({ title, description, action, children, className, noPadding }: { title?: string; description?: string; action?: ReactNode; children: ReactNode; className?: string; noPadding?: boolean }) {
  return (
    <section className={cn('animate-fade-in', className)}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex flex-col gap-0.5">
            {title && <h2 className="text-base font-semibold text-ink-900">{title}</h2>}
            {description && <p className="text-sm text-ink-500">{description}</p>}
          </div>
          {action && <div className="flex items-center gap-2 shrink-0">{action}</div>}
        </div>
      )}
      {!noPadding && children}
      {noPadding && children}
    </section>
  );
}

export function Panel({ children, className, padded = true }: { children: ReactNode; className?: string; padded?: boolean }) {
  return (
    <div className={cn('bg-white border border-ink-200 rounded-md', padded && 'p-6', className)}>
      {children}
    </div>
  );
}

export function Toolbar({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('flex items-center gap-3 flex-wrap', className)}>{children}</div>;
}

export function SearchField({ value, onChange, placeholder = 'Search…', className }: { value: string; onChange: (v: string) => void; placeholder?: string; className?: string }) {
  return (
    <div className={cn('relative', className)}>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-9 pl-9 pr-3 text-sm bg-white border border-ink-200 rounded-md text-ink-900 placeholder:text-ink-400 transition-colors hover:border-ink-300 focus:border-accent-500"
      />
      <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <circle cx={11} cy={11} r={7} />
        <path d="m21 21-4.3-4.3" />
      </svg>
    </div>
  );
}

export function Tabs({ tabs, active, onChange }: { tabs: { id: string; label: string; count?: number }[]; active: string; onChange: (id: string) => void }) {
  return (
    <div className="flex items-center gap-1 border-b border-ink-200">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={cn(
            'flex items-center gap-2 px-3 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors',
            active === tab.id ? 'text-ink-900 border-accent-500' : 'text-ink-500 border-transparent hover:text-ink-700 hover:border-ink-300',
          )}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className={cn('text-xs tnum px-1.5 py-0.5 rounded', active === tab.id ? 'bg-accent-50 text-accent-600' : 'bg-ink-100 text-ink-500')}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

export function SegmentedControl({ options, value, onChange }: { options: { id: string; label: string }[]; value: string; onChange: (id: string) => void }) {
  return (
    <div className="inline-flex items-center bg-ink-100 rounded-md p-0.5">
      {options.map((opt) => (
        <button
          key={opt.id}
          onClick={() => onChange(opt.id)}
          className={cn(
            'px-3 py-1.5 text-xs font-medium rounded transition-colors',
            value === opt.id ? 'bg-white text-ink-900 shadow-panel' : 'text-ink-500 hover:text-ink-700',
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

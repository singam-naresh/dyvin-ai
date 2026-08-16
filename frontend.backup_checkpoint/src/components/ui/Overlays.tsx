import React, { type ReactNode, useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '@lib/utils';

export function DetailDrawer({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  width = 480,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  width?: number;
}) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end animate-fade-in" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-ink-950/20" onClick={onClose} />
      <div
        className={cn('relative h-full bg-white border-l border-ink-200 shadow-overlay flex flex-col animate-slide-in')}
        style={{ width: `min(${width}px, 100vw)` }}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-ink-200">
          <div className="flex flex-col gap-0.5 min-w-0">
            <h2 className="text-base font-semibold text-ink-900 truncate">{title}</h2>
            {subtitle && <p className="text-sm text-ink-500 truncate">{subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            className="shrink-0 p-1.5 rounded-md text-ink-400 hover:text-ink-700 hover:bg-ink-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin px-6 py-4">{children}</div>
        {footer && <div className="px-6 py-4 border-t border-ink-200 flex items-center justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}

export function ConfirmationDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  destructive = false,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  destructive?: boolean;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-ink-950/20" onClick={onClose} />
      <div className="relative bg-white border border-ink-200 rounded-lg shadow-overlay max-w-sm w-full mx-4 animate-rise-in">
        <div className="px-6 py-5">
          <h2 className="text-base font-semibold text-ink-900 mb-2">{title}</h2>
          <p className="text-sm text-ink-500 leading-relaxed">{message}</p>
        </div>
        <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-ink-200">
          <button
            onClick={onClose}
            className="px-3 py-1.5 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={cn(
              'px-3 py-1.5 text-sm font-medium rounded-md transition-colors',
              destructive ? 'bg-danger text-white hover:bg-danger/90' : 'bg-ink-900 text-white hover:bg-ink-800'
            )}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

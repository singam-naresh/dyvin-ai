import { useState, useEffect } from "react";
import { notificationsService } from "@/services";
import type { NotificationItem } from "@/types";

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationCenter({ isOpen, onClose }: NotificationCenterProps) {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  useEffect(() => {
    if (isOpen) {
      notificationsService.list().then(setNotifications);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleMarkAllRead = async () => {
    await notificationsService.markAsRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200">
      <div className="relative w-full max-w-sm bg-surface border-l border-border h-full overflow-y-auto p-5 flex flex-col justify-between shadow-2xl">
        <div className="space-y-5">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div>
              <h3 className="font-semibold text-sm text-foreground">Notifications</h3>
              <p className="text-[11px] text-muted-foreground">Dyvin AI Presence Intelligence Alerts</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded border border-border p-1 text-xs text-muted-foreground hover:text-foreground hover:bg-surface-subtle cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* List */}
          <div className="space-y-3">
            {notifications.map((n) => (
              <div key={n.id} className="rounded-lg border border-border bg-surface-subtle p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-medium uppercase px-2 py-0.5 rounded bg-surface-subtle border border-border text-muted-foreground">
                    {n.priority}
                  </span>
                  <span className="text-[10px] font-mono text-muted-foreground">{n.time}</span>
                </div>
                <h4 className="font-semibold text-xs text-foreground leading-snug">{n.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{n.body}</p>
                <div className="pt-2 flex items-center justify-end">
                  <a
                    href={n.actionRoute}
                    onClick={onClose}
                    className="text-xs font-medium text-foreground hover:underline cursor-pointer"
                  >
                    {n.actionLabel}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-border flex items-center justify-between">
          <button
            type="button"
            onClick={handleMarkAllRead}
            className="text-xs text-muted-foreground hover:text-foreground cursor-pointer"
          >
            Mark all read
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded bg-foreground text-background px-3 py-1.5 text-xs font-medium hover:bg-foreground/90 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

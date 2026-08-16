import { Link, useRouterState } from "@tanstack/react-router";
import { icons } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const primary = [
  { label: "Overview", to: "/overview", icon: icons.overview },
  { label: "AI Visibility", to: "/visibility", icon: icons.visibility },
  { label: "Prompts", to: "/prompts", icon: icons.prompts },
  { label: "Competitors", to: "/competitors", icon: icons.competitors },
  { label: "Sources", to: "/sources", icon: icons.sources },
  { label: "Insights", to: "/insights", icon: icons.insights },
  { label: "Agents", to: "/agents", icon: icons.agents },
] as const;

const secondary = [
  { label: "Reports", to: "/reports", icon: icons.reports },
  { label: "Settings", to: "/settings", icon: icons.settings },
] as const;

function NavItem({
  to,
  label,
  Icon,
  collapsed,
  active,
}: {
  to: string;
  label: string;
  Icon: typeof icons.overview;
  collapsed: boolean;
  active: boolean;
}) {
  const link = (
    <Link
      to={to}
      className={cn(
        "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors duration-150",
        collapsed && "justify-center px-0",
        active
          ? "bg-surface font-semibold text-foreground shadow-[inset_0_0_0_1px_var(--border)]"
          : "font-medium text-muted-foreground hover:bg-surface/70 hover:text-foreground",
      )}
      aria-current={active ? "page" : undefined}
    >
      <Icon className="size-4 shrink-0" aria-hidden />
      {!collapsed && <span className="truncate">{label}</span>}
      {collapsed && <span className="sr-only">{label}</span>}
    </Link>
  );

  if (!collapsed) return link;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{link}</TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  );
}

export function AppSidebar({ collapsed }: { collapsed: boolean }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav
      aria-label="Primary"
      className={cn(
        "flex h-full flex-col border-r border-border bg-sidebar",
        collapsed ? "w-16 px-2" : "w-[240px] px-3",
      )}
    >
      <div
        className={cn(
          "flex h-14 items-center",
          collapsed ? "justify-center" : "gap-2 px-1",
        )}
      >
        <div className="relative size-7 shrink-0 flex items-center justify-center">
          <img
            src="/dyvin-logo-black.png"
            alt="Dyvin AI"
            className="size-7 shrink-0 object-contain dark:hidden"
          />
          <img
            src="/dyvin-logo-white.png"
            alt="Dyvin AI"
            className="hidden size-7 shrink-0 object-contain dark:block"
          />
        </div>
        {!collapsed && (
          <span className="text-[15px] font-semibold tracking-tight">Dyvin AI</span>
        )}
      </div>

      {!collapsed && (
        <button
          type="button"
          className="mb-4 mt-1 flex w-full items-center justify-between rounded-md border border-border bg-surface px-2.5 py-2 text-left transition-colors hover:border-border-strong"
        >
          <span className="min-w-0">
            <span className="block truncate text-[13px] font-medium">Northwind Labs</span>
            <span className="block truncate text-[11px] text-muted-foreground">
              Enterprise workspace
            </span>
          </span>
          <icons.workspaceSwitch className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          <span className="sr-only">Switch workspace</span>
        </button>
      )}

      <ul className="flex flex-col gap-0.5">
        {primary.map((item) => (
          <li key={item.to}>
            <NavItem
              to={item.to}
              label={item.label}
              Icon={item.icon}
              collapsed={collapsed}
              active={pathname.startsWith(item.to)}
            />
          </li>
        ))}
      </ul>

      <div className="mt-auto pb-4">
        {!collapsed && (
          <p className="px-2.5 pb-1.5 pt-6 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
            Workspace
          </p>
        )}
        <ul className="flex flex-col gap-0.5">
          {secondary.map((item) => (
            <li key={item.to}>
              <NavItem
                to={item.to}
                label={item.label}
                Icon={item.icon}
                collapsed={collapsed}
                active={pathname.startsWith(item.to)}
              />
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

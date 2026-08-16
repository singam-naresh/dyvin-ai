import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";

export const Route = createFileRoute("/_shell")({
  component: ShellLayout,
});

const titles: Record<string, string> = {
  "/overview": "Overview",
  "/visibility": "AI Visibility",
  "/prompts": "Prompts",
  "/competitors": "Competitors",
  "/sources": "Sources",
  "/insights": "Insights",
  "/agents": "Agents",
  "/reports": "Reports",
  "/settings": "Settings",
};

function ShellLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const key = Object.keys(titles).find((k) => pathname.startsWith(k));

  return (
    <AppShell title={key ? titles[key]! : "Dyvin"}>
      <Outlet />
    </AppShell>
  );
}

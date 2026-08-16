import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Panel, SectionHeading } from "@/components/analytics/Panel";
import { workspaceService, analyticsService } from "@/services";
import type { User, Workspace, ScanStatus } from "@/types";

export const Route = createFileRoute("/_shell/settings")({
  head: () => ({
    meta: [
      { title: "Dyvin AI | Settings" },
      { name: "description", content: "Workspace, tracking and team settings for your Dyvin AI search intelligence workspace." },
      { property: "og:title", content: "Dyvin AI | Settings" },
      { property: "og:description", content: "Workspace, tracking and team settings for your Dyvin AI search intelligence workspace." },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [workspaceName, setWorkspaceName] = useState("Northwind Labs");
  const [domain, setDomain] = useState("northwind.ai");
  const [industry, setIndustry] = useState("Enterprise AI & Software");
  const [teamMembers, setTeamMembers] = useState<User[]>([]);
  const [scanStatus, setScanStatus] = useState<ScanStatus | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    workspaceService.getWorkspace().then((ws) => {
      setWorkspace(ws);
      setWorkspaceName(ws.name);
      setDomain(ws.domain);
      setIndustry(ws.industry);
    });
    workspaceService.getTeamMembers().then(setTeamMembers);
    analyticsService.getScanStatus().then(setScanStatus);
  }, []);

  const healthMetrics = [
    { label: "Tracking Status", value: scanStatus?.status === "completed" ? "Active" : "Processing", note: "Continuous auditing" },
    { label: "Last Scan", value: `${scanStatus?.lastScannedMinutesAgo ?? 12} min ago`, note: "Auto refresh" },
    { label: "Data Freshness", value: `${scanStatus?.freshnessPercentage ?? 99.4}%`, note: "Optimal API sync" },
    { label: "Model Coverage", value: `${scanStatus?.modelCoverage ?? 6} / 6 LLMs`, note: "All major models" },
  ];

  const trackedModels = [
    { name: "ChatGPT (GPT-4o)", provider: "OpenAI", status: "Active tracking" },
    { name: "Claude (3.5 Sonnet)", provider: "Anthropic", status: "Active tracking" },
    { name: "Gemini (1.5 Pro)", provider: "Google", status: "Active tracking" },
    { name: "Perplexity AI", provider: "Perplexity", status: "Active tracking" },
    { name: "Copilot", provider: "Microsoft", status: "Active tracking" },
    { name: "Grok 2", provider: "xAI", status: "Active tracking" },
  ];

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await workspaceService.updateWorkspace({
        name: workspaceName,
        domain,
        industry,
      });
      alert("Settings saved successfully!");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Workspace Operational Health */}
      <Panel>
        <SectionHeading
          eyebrow="System Health"
          title="Workspace Health & Scanning Engine"
          question="Real-time operational status of LLM audit engines, data freshness, and model coverage."
        />
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {healthMetrics.map((h) => (
            <div key={h.label} className="rounded-lg border border-border bg-surface-subtle p-3.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">{h.label}</span>
              <p className="font-mono text-lg font-semibold text-foreground mt-1">{h.value}</p>
              <span className="text-[11px] text-muted-foreground mt-1 block">{h.note}</span>
            </div>
          ))}
        </div>
      </Panel>

      {/* Workspace Configuration */}
      <Panel>
        <SectionHeading
          eyebrow="Workspace Settings"
          title="Brand & Workspace Profile"
          question="Configure brand name, domain, and industry context for AI presence monitoring."
        />
        <div className="mt-6 max-w-xl space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1">
              Workspace Name
            </label>
            <input
              type="text"
              value={workspaceName}
              onChange={(e) => setWorkspaceName(e.target.value)}
              className="w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-foreground focus:outline-none focus:border-border-strong"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1">
              Primary Brand Domain
            </label>
            <input
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              className="w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-foreground focus:outline-none focus:border-border-strong"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1">
              Industry Category
            </label>
            <input
              type="text"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full rounded-md border border-border bg-surface px-3 py-2 text-sm text-foreground focus:outline-none focus:border-border-strong"
            />
          </div>
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="inline-flex items-center rounded-md bg-foreground text-background px-4 py-2 text-xs font-medium hover:bg-foreground/90 transition-colors cursor-pointer disabled:opacity-50"
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </Panel>

      {/* Tracked AI Models */}
      <Panel>
        <SectionHeading
          eyebrow="Tracking Engine"
          title="Monitored AI Answer Engines"
          question="Select which LLMs and AI search engines are continuously audited."
        />
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {trackedModels.map((m) => (
            <div key={m.name} className="flex items-center justify-between rounded-lg border border-border bg-surface-subtle p-3.5">
              <div>
                <h4 className="font-semibold text-xs text-foreground">{m.name}</h4>
                <p className="text-[11px] text-muted-foreground">{m.provider}</p>
              </div>
              <span className="rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-2 py-0.5 text-[10px] font-mono font-medium">
                {m.status}
              </span>
            </div>
          ))}
        </div>
      </Panel>

      {/* Team Access */}
      <Panel>
        <SectionHeading
          eyebrow="Team Management"
          title="Workspace Members"
          question="Manage team members and permission levels for Dyvin AI analytics."
        />
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground font-mono uppercase tracking-wider text-[11px]">
                <th className="pb-3 font-medium">Name</th>
                <th className="pb-3 font-medium">Email</th>
                <th className="pb-3 font-medium">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {teamMembers.map((t) => (
                <tr key={t.email}>
                  <td className="py-3 font-medium text-foreground">{t.name}</td>
                  <td className="py-3 font-mono text-muted-foreground">{t.email}</td>
                  <td className="py-3 font-mono">
                    <span className="rounded bg-surface-subtle border border-border px-2 py-0.5 text-[11px] capitalize">
                      {t.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

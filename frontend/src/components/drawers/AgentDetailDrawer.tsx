import type { AgentTask } from "@/types";

interface AgentDetailDrawerProps {
  task: AgentTask | null;
  isOpen: boolean;
  onClose: () => void;
}

export function AgentDetailDrawer({ task, isOpen, onClose }: AgentDetailDrawerProps) {
  if (!isOpen || !task) return null;

  const steps = [
    { name: "Scraping LLM response sets across 6 models", status: "Complete" },
    { name: "Extracting brand mention frequency & sentiment", status: "Complete" },
    { name: "Analyzing citation domain authority (Gartner, G2, TechCrunch)", status: task.progress > 60 ? "Complete" : "In Progress" },
    { name: "Generating actionable optimization plan & insights", status: task.progress === 100 ? "Complete" : task.status === "failed" ? "Failed" : "Pending" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-surface border-l border-border h-full overflow-y-auto p-6 flex flex-col justify-between shadow-2xl">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded bg-surface-subtle px-2 py-0.5 font-mono text-[11px] border border-border text-muted-foreground">
                  Autonomous Agent Work
                </span>
                <span
                  className={`rounded font-mono text-[10px] font-semibold px-2 py-0.5 border ${
                    task.status === "complete"
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                      : task.status === "running"
                      ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                      : task.status === "completed_with_warnings"
                      ? "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20"
                      : "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20"
                  }`}
                >
                  {task.status.toUpperCase().replace(/_/g, " ")}
                </span>
              </div>
              <h2 className="mt-2 text-xl font-semibold text-foreground">{task.agent}</h2>
              <p className="mt-1 text-xs text-muted-foreground">Scope: {task.subject}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-border p-1.5 text-muted-foreground hover:text-foreground hover:bg-surface-subtle transition-colors cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* Warning / Error Box */}
          {task.reason && (
            <div
              className={`rounded-lg border p-3.5 text-xs space-y-1 ${
                task.status === "failed"
                  ? "border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400"
                  : "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400"
              }`}
            >
              <span className="font-mono font-semibold uppercase text-[10px] block">
                {task.status === "failed" ? "Task Failure Details" : "Execution Warning"}
              </span>
              <p className="leading-relaxed">{task.reason}</p>
              {task.status === "failed" && (
                <button
                  type="button"
                  onClick={() => alert(`Retrying task pipeline for ${task.agent}...`)}
                  className="mt-2 text-xs font-semibold underline cursor-pointer"
                >
                  Retry Agent Task Now →
                </button>
              )}
            </div>
          )}

          {/* Progress Bar */}
          <div className="rounded-lg border border-border bg-surface-subtle p-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono uppercase text-muted-foreground">Pipeline Stage</span>
              <span className="font-mono font-semibold text-foreground">{task.progress}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-border overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  task.status === "failed" ? "bg-rose-500" : "bg-foreground"
                }`}
                style={{ width: `${task.progress}%` }}
              />
            </div>
            <p className="text-[11px] font-mono text-muted-foreground pt-1">{task.currentStage || "Analyzing LLM response sets..."}</p>
          </div>

          {/* Investigation Pipeline */}
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Execution Steps</span>
            <div className="space-y-2">
              {steps.map((s, idx) => (
                <div key={s.name} className="flex items-center justify-between rounded-lg border border-border bg-surface-subtle p-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-muted-foreground">{idx + 1}.</span>
                    <span className="font-medium text-foreground">{s.name}</span>
                  </div>
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded ${
                      s.status === "Complete"
                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        : s.status === "In Progress"
                        ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                        : s.status === "Failed"
                        ? "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                        : "text-muted-foreground"
                    }`}
                  >
                    {s.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Discovered Evidence */}
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Discovered Evidence</span>
            <div className="space-y-2">
              {task.results.map((r) => (
                <div key={r} className="rounded-lg border border-border bg-surface-subtle p-3 text-xs text-foreground font-medium flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  {r}
                </div>
              ))}
            </div>
          </div>

          {/* Generated Artifact Outputs */}
          {task.outputs && (
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Generated Product Artifacts</span>
              <div className="space-y-2">
                {task.outputs.map((o) => (
                  <div key={o} className="rounded-lg border border-border bg-surface-subtle p-3 text-xs text-foreground font-semibold flex items-center justify-between">
                    <span>{o}</span>
                    <a href="/overview" className="text-[11px] text-muted-foreground hover:text-foreground underline">
                      View →
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-border flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Task ID: {task.id}</span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-border bg-surface-subtle px-4 py-2 text-xs font-medium text-foreground hover:bg-surface transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

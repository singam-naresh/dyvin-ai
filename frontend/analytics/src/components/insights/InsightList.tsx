import type { Insight } from "@/types";
import { icons } from "@/lib/icons";
import { cn } from "@/lib/utils";

const meta: Record<
  Insight["category"],
  { label: string; className: string; Icon: typeof icons.success }
> = {
  winning: { label: "Winning", className: "bg-success-bg text-success", Icon: icons.success },
  losing: { label: "Losing", className: "bg-danger-bg text-danger", Icon: icons.danger },
  opportunity: {
    label: "Opportunity",
    className: "bg-warning-bg text-warning",
    Icon: icons.warning,
  },
  competitive: { label: "Competitive", className: "bg-info-bg text-info", Icon: icons.competitors },
  source: { label: "Source", className: "bg-info-bg text-info", Icon: icons.sources },
  prompt: { label: "Prompt", className: "bg-surface-subtle text-muted-foreground", Icon: icons.prompts },
};

export function InsightList({ insights }: { insights: Insight[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {insights.map((insight) => {
        const m = meta[insight.category];
        return (
          <li
            key={insight.id}
            className="flex flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-border-strong"
          >
            <div className="flex items-center justify-between">
              <span
                className={cn(
                  "inline-flex w-fit items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.08em]",
                  m.className,
                )}
              >
                <m.Icon className="size-3.5" aria-hidden />
                {m.label}
              </span>
              <span className="text-[10px] font-mono text-muted-foreground">
                High impact · High confidence · 2h ago
              </span>
            </div>
            <p className="mt-3 text-sm font-medium leading-snug">{insight.title}</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground/80">Why: </span>
              {insight.why}
            </p>
            {insight.impact ? (
              <p className="mt-2 font-mono text-xs tnum text-brand">{insight.impact}</p>
            ) : null}
            <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between">
              <button
                type="button"
                className="inline-flex items-center gap-1 text-[13px] font-medium text-brand transition-opacity hover:opacity-80 cursor-pointer"
              >
                {insight.action}
                <icons.drillDown className="size-3.5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => alert(`Created action plan from insight: ${insight.title}`)}
                className="text-xs font-medium text-foreground hover:underline cursor-pointer"
              >
                Turn into Action Plan →
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

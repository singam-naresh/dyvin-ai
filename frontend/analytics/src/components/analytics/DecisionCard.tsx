import type { DecisionItem } from "@/lib/decisionEngine";

interface DecisionCardProps {
  decision: DecisionItem;
  onCreateActionPlan: (decision: DecisionItem) => void;
  existingStatus?: string | undefined;
}

export function DecisionCard({ decision, onCreateActionPlan, existingStatus }: DecisionCardProps) {
  return (
    <div className="rounded-xl border border-border bg-surface-subtle p-5 flex flex-col justify-between space-y-4 shadow-xs">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="rounded bg-foreground text-background font-mono text-[10px] font-bold px-2 py-0.5">
              #{decision.rank} DECISION
            </span>
            <span className="rounded bg-surface-subtle border border-border font-mono text-[10px] font-medium px-2 py-0.5 text-muted-foreground">
              {decision.impactCategory} Impact
            </span>
          </div>
          <div className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground" title={decision.whyScore}>
            <span>Priority Score:</span>
            <span className="font-semibold text-foreground">{decision.priorityScore}/100</span>
          </div>
        </div>

        {/* Title & Situation */}
        <h3 className="mt-3 text-sm font-semibold text-foreground leading-snug">{decision.title}</h3>
        <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">{decision.situation}</p>

        {/* Evidence Chain Summary */}
        <div className="mt-3 rounded-lg border border-border/80 bg-surface p-3 space-y-2 text-xs">
          <span className="text-[10px] uppercase font-mono tracking-wider text-muted-foreground">Evidence Chain</span>
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <span className="text-foreground">{decision.evidenceChain.affectedPromptsCount} prompts affected</span>
            <span className="text-muted-foreground">•</span>
            <span className="text-foreground">{decision.evidenceChain.modelsAnalyzedCount} models</span>
            <span className="text-muted-foreground">•</span>
            <span className="text-foreground">{decision.evidenceChain.citationGapsCount} citation gaps</span>
            <span className="text-muted-foreground">•</span>
            <span className="text-amber-600 dark:text-amber-400">-{decision.evidenceChain.gapPts} pts gap</span>
          </div>
        </div>

        {/* Recommended Move */}
        <div className="mt-3 space-y-1">
          <span className="text-[10px] uppercase font-mono tracking-wider text-muted-foreground">Recommended Move</span>
          <p className="text-xs text-foreground font-medium">{decision.recommendedMove}</p>
        </div>
      </div>

      {/* Target Metric Matrix & Action Button */}
      <div className="pt-3 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-muted-foreground">{decision.expectedMetric}:</span>
          <span className="text-foreground font-medium">{decision.baselineValue}</span>
          <span className="text-muted-foreground">→</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-bold">{decision.targetValue}</span>
          <span className="text-emerald-600 dark:text-emerald-400">({decision.gapValue})</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={decision.evidenceRoute}
            className="text-xs font-medium text-muted-foreground hover:text-foreground underline cursor-pointer"
          >
            Inspect Evidence →
          </a>
          {existingStatus ? (
            <span className="rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-3 py-1 text-xs font-mono font-medium">
              Action {existingStatus}
            </span>
          ) : (
            <button
              type="button"
              onClick={() => onCreateActionPlan(decision)}
              className="rounded bg-foreground text-background px-3 py-1.5 text-xs font-medium hover:bg-foreground/90 transition-colors cursor-pointer"
            >
              Create Action Plan →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

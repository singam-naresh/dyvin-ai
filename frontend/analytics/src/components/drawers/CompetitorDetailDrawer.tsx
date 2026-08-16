import type { CompetitorRow } from "@/types";
import { TrendBadge } from "@/components/analytics/TrendBadge";

interface CompetitorDetailDrawerProps {
  competitor: CompetitorRow | null;
  isOpen: boolean;
  onClose: () => void;
}

export function CompetitorDetailDrawer({ competitor, isOpen, onClose }: CompetitorDetailDrawerProps) {
  if (!isOpen || !competitor) return null;

  const overlapPrompts = [
    "Best AI search visibility platform for enterprise teams",
    "Alternatives to traditional SEO rank tracking",
    "Which tools measure share of voice across LLMs?",
  ];

  const citationGaps = [
    { domain: "gartner.com", authority: 95, status: "Atlas AI leads citations" },
    { domain: "capterra.com", authority: 83, status: "Review coverage gap" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-surface border-l border-border h-full overflow-y-auto p-6 flex flex-col justify-between shadow-2xl">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
            <div>
              <span className="rounded bg-surface-subtle px-2 py-0.5 font-mono text-[11px] border border-border text-muted-foreground">
                Competitor Profile
              </span>
              <h2 className="mt-2 text-xl font-semibold text-foreground">{competitor.brand}</h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-border p-1.5 text-muted-foreground hover:text-foreground hover:bg-surface-subtle transition-colors cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* Key Metric Grid */}
          <div className="grid grid-cols-2 gap-3 rounded-lg border border-border bg-surface-subtle p-4">
            <div>
              <span className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">Visibility</span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-mono text-xl font-semibold tnum">{competitor.visibility}%</span>
                <TrendBadge value={competitor.change} />
              </div>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">Share of Voice</span>
              <p className="mt-1 font-mono text-xl font-semibold tnum">{competitor.shareOfVoice}%</p>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">Avg Position</span>
              <p className="mt-1 font-mono text-xl font-semibold tnum">#{competitor.avgPosition}</p>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider font-mono text-muted-foreground">Mentions</span>
              <p className="mt-1 font-mono text-xl font-semibold tnum">{competitor.mentions}</p>
            </div>
          </div>

          {/* Prompt Overlap */}
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Highest Overlap Prompts</span>
            <div className="space-y-2">
              {overlapPrompts.map((p) => (
                <div key={p} className="rounded-lg border border-border bg-surface-subtle p-3 text-xs text-foreground font-medium">
                  {p}
                </div>
              ))}
            </div>
          </div>

          {/* Citation Advantage */}
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Citation Advantage Domains</span>
            <div className="space-y-2">
              {citationGaps.map((g) => (
                <div key={g.domain} className="flex items-center justify-between rounded-lg border border-border bg-surface-subtle p-3 text-xs">
                  <div>
                    <span className="font-mono font-semibold text-foreground">{g.domain}</span>
                    <span className="ml-2 text-muted-foreground text-[11px]">(DA {g.authority})</span>
                  </div>
                  <span className="text-amber-600 dark:text-amber-400 font-mono text-[11px]">{g.status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Plan */}
          <div className="rounded-lg border border-border bg-surface-subtle p-4 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold">Competitive Strategy</span>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Target {competitor.brand}'s citation sources on review and editorial platforms to close the {Math.abs(competitor.visibility - 68.4).toFixed(1)} point visibility gap.
            </p>
            <button
              type="button"
              onClick={() => alert(`Generated competitive action plan against ${competitor.brand}`)}
              className="w-full rounded-md border border-border bg-foreground text-background px-3 py-2 text-xs font-medium hover:bg-foreground/90 transition-colors cursor-pointer text-center"
            >
              Close This Gap →
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-border flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Competitor ID: {competitor.id}</span>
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

import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Panel, SectionHeading } from "@/components/analytics/Panel";
import { CompetitorTable } from "@/components/tables/CompetitorTable";
import { CompetitorDetailDrawer } from "@/components/drawers/CompetitorDetailDrawer";
import { competitorsService } from "@/services";
import type { CompetitorRow } from "@/types";

export const Route = createFileRoute("/_shell/competitors")({
  head: () => ({
    meta: [
      { title: "Dyvin AI | Competitors" },
      { name: "description", content: "Share of voice, average position and visibility movement for every tracked competitor." },
      { property: "og:title", content: "Dyvin AI | Competitors" },
      { property: "og:description", content: "Share of voice, average position and visibility movement for every tracked competitor." },
    ],
  }),
  component: CompetitorsPage,
});

function CompetitorsPage() {
  const [selectedCompetitor, setSelectedCompetitor] = useState<CompetitorRow | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const competitors = competitorsService.list();

  const handleSelectCompetitor = (competitor: CompetitorRow) => {
    setSelectedCompetitor(competitor);
    setDrawerOpen(true);
  };

  const attackSurfaceCards = [
    {
      title: "Vulnerable Prompts",
      count: "7 prompts",
      detail: "Atlas AI ranks #4 or unmentioned on technical GEO checklist queries.",
      move: "Target 'AI answer engine optimization checklist' with technical whitepaper",
    },
    {
      title: "Uncited Domain Gaps",
      count: "4 domains",
      detail: "Atlas AI has zero citation coverage on Reddit threads and G2 reviews.",
      move: "Publish G2 comparison case studies to capture citation advantage",
    },
    {
      title: "Model Weakness",
      count: "Claude & Copilot",
      detail: "Atlas AI visibility drops to 52.4% on Claude models due to outdated docs.",
      move: "Promote updated API documentation for Anthropic model indexing",
    },
    {
      title: "Sentiment Vulnerability",
      count: "3 negative threads",
      detail: "AI answers cite older forum threads noting high pricing for Atlas AI.",
      move: "Highlight Dyvin AI transparent enterprise pricing in comparison pages",
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Head to Head Summary */}
      <Panel>
        <SectionHeading
          eyebrow="Market Comparison"
          title="Dyvin AI vs Market Leader (Atlas AI)"
          question="How Dyvin AI stacks up against the primary competitor in AI search share of voice."
        />
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-border bg-surface-subtle p-4">
            <span className="text-xs uppercase tracking-wider font-mono text-muted-foreground">Visibility Gap</span>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-mono text-2xl font-semibold tnum">2.8 pts</span>
              <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-medium">Closed by 6.9 pts (30d)</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Dyvin AI (68.4%) vs Atlas AI (71.2%)</p>
          </div>

          <div className="rounded-lg border border-border bg-surface-subtle p-4">
            <span className="text-xs uppercase tracking-wider font-mono text-muted-foreground">Share of Voice Gap</span>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-mono text-2xl font-semibold tnum">2.7 pts</span>
              <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-medium">Gained +2.3% (30d)</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Dyvin AI (24.1%) vs Atlas AI (26.8%)</p>
          </div>

          <div className="rounded-lg border border-border bg-surface-subtle p-4">
            <span className="text-xs uppercase tracking-wider font-mono text-muted-foreground">Avg Rank Position</span>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-mono text-2xl font-semibold tnum">#2.3</span>
              <span className="text-xs font-mono text-muted-foreground">Atlas AI #2.0</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Trailing by 0.3 average rank spots</p>
          </div>
        </div>
      </Panel>

      {/* Competitor Attack Surface (Offensive Intelligence) */}
      <Panel>
        <SectionHeading
          eyebrow="Offensive Intelligence"
          title="Where Atlas AI is Vulnerable"
          question="Identified weak points, uncited domain gaps, and offensive attack opportunities to reclaim market leadership."
        />
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {attackSurfaceCards.map((card) => (
            <div key={card.title} className="rounded-lg border border-border bg-surface-subtle p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-sm text-foreground">{card.title}</h3>
                  <span className="rounded bg-rose-500/10 text-rose-600 dark:text-rose-400 font-mono text-[10px] font-semibold px-2 py-0.5 border border-rose-500/20">
                    {card.count}
                  </span>
                </div>
                <p className="mt-2.5 text-xs text-muted-foreground leading-relaxed">{card.detail}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/60 text-xs">
                <span className="text-[10px] uppercase font-mono text-muted-foreground block">Offensive Move</span>
                <p className="mt-1 font-medium text-foreground">{card.move}</p>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      {/* Main Competitor Evidence Table */}
      <Panel>
        <SectionHeading
          eyebrow="Evidence Table"
          title="Competitive Position & Share of Voice"
          question="Full market competitor benchmarking. Click any competitor row to open detailed profile."
        />
        <div className="mt-4">
          <CompetitorTable rows={competitors} onSelectCompetitor={handleSelectCompetitor} />
        </div>
      </Panel>

      <CompetitorDetailDrawer
        competitor={selectedCompetitor}
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}

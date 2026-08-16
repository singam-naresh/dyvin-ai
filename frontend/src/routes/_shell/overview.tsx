import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MetricHero } from "@/components/analytics/MetricHero";
import { Panel, SectionHeading } from "@/components/analytics/Panel";
import { TrendBadge } from "@/components/analytics/TrendBadge";
import { VisibilityChart } from "@/components/charts/VisibilityChart";
import { ModelPerformanceTable } from "@/components/tables/ModelPerformanceTable";
import { CompetitorTable } from "@/components/tables/CompetitorTable";
import { PromptTable } from "@/components/tables/PromptTable";
import { analyticsService, competitorsService, promptsService, actionPlansService } from "@/services";
import { formatPtsChange, formatSoV, formatPosition, formatNumber } from "@/lib/format";
import { ActionPlanDrawer, type ActionPlanItem } from "@/components/drawers/ActionPlanDrawer";
import { DecisionCard } from "@/components/analytics/DecisionCard";
import { activeDecisions, previousRecommendations, type DecisionItem } from "@/lib/decisionEngine";

type Period = "7d" | "30d" | "90d" | "12mo";

export const Route = createFileRoute("/_shell/overview")({
  head: () => ({
    meta: [
      { title: "Dyvin AI | AI Visibility" },
      {
        name: "description",
        content: "Understand, measure, and improve how AI sees your brand — with prompt, competitor, and citation intelligence.",
      },
      { property: "og:title", content: "Dyvin AI | AI Visibility" },
    ],
  }),
  component: OverviewPage,
});

function OverviewPage() {
  const [period, setPeriod] = useState<Period>("30d");
  const [compare, setCompare] = useState(true);
  const [actionPlan, setActionPlan] = useState<ActionPlanItem | null>(null);
  const [planOpen, setPlanOpen] = useState(false);
  const [planStatuses, setPlanStatuses] = useState<Record<string, ActionPlanItem["status"]>>({
    "ap-overview-1": "In progress",
  });

  const summary = analyticsService.getSummary();
  const series = analyticsService.getVisibilitySeries(period);
  const models = analyticsService.getModelPerformance();
  const competitors = competitorsService.list();
  const prompts = promptsService.list();

  const handleCreateDecisionPlan = async (dec: DecisionItem) => {
    const newPlan: ActionPlanItem = {
      id: dec.id,
      title: dec.title,
      goal: dec.recommendedMove,
      evidence: dec.situation,
      priority: dec.impactCategory === "Strategic" ? "P0" : "P1",
      impact: dec.impactCategory === "Strategic" ? "High" : "Medium",
      effort: "Low",
      targetMetric: dec.expectedMetric,
      baseline: dec.baselineValue,
      target: dec.targetValue,
      gap: dec.gapValue,
      status: "In progress",
      outcomeStatus: "Measurement pending",
    };
    await actionPlansService.create(newPlan);
    setActionPlan(newPlan);
    setPlanStatuses((prev) => ({ ...prev, [dec.id]: "In progress" }));
    setPlanOpen(true);
  };

  const handleUpdateStatus = async (id: string, newStatus: ActionPlanItem["status"]) => {
    await actionPlansService.updateStatus(id, newStatus);
    setPlanStatuses((prev) => ({ ...prev, [id]: newStatus }));
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Level 1: Executive Narrative Briefing */}
      <section className="rounded-xl border border-border bg-surface-subtle p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">AI Visibility Executive Brief</span>
          <span className="text-xs font-mono text-muted-foreground">Updated 12 min ago</span>
        </div>
        <p className="mt-3 text-sm text-foreground leading-relaxed font-normal">
          AI visibility increased <strong>{formatPtsChange(summary.change)}</strong> over the last 30 days. Growth came primarily from commercial prompts on ChatGPT and Gemini. The largest remaining weakness is citation coverage against Atlas AI across high-intent comparison queries.
        </p>
        <div className="mt-3 pt-3 border-t border-border/60 flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Category Leader: Atlas AI (71.2%) • Gap: -2.8 pts</span>
          <a href="/visibility" className="font-medium text-foreground hover:underline cursor-pointer">
            Explore Drivers →
          </a>
        </div>
      </section>

      {/* Level 2: Core KPI Grid */}
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <MetricHero
          eyebrow="AI Visibility"
          value={summary.visibility}
          change={summary.change}
          statement={`Your brand appears in ${summary.visibility}% of tracked AI answers.`}
          context={[
            `${summary.trackedPrompts} tracked prompts`,
            `${summary.models} AI models`,
            `${summary.competitors} competitors`,
          ]}
        />
        <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border">
          {[
            { label: "Share of voice", value: formatSoV(24.1), change: 2.3, note: "Leading tier" },
            { label: "Avg. position", value: formatPosition(2.3), change: 0.4, note: "+0.4 rank improvement" },
            { label: "Mentions", value: formatNumber(5033), change: 6.1, note: "Across 6 LLM models" },
          ].map((s) => (
            <div key={s.label} className="bg-surface px-4 py-3.5 sm:px-5">
              <dt className="text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                {s.label}
              </dt>
              <dd className="mt-1.5 font-mono text-lg font-semibold tnum">{s.value}</dd>
              <div className="mt-1.5 flex items-center justify-between">
                <TrendBadge value={s.change} suffix="" />
                <span className="text-[10px] text-muted-foreground hidden sm:inline">{s.note}</span>
              </div>
            </div>
          ))}
        </dl>
      </section>

      {/* Level 3: Executive "What Should We Do Next?" Decision Layer */}
      <Panel>
        <SectionHeading
          eyebrow="Decision Intelligence"
          title="What should we do next?"
          question="Top 3 prioritized decisions generated from cross-model citation evidence and competitive gap analysis."
        />
        <div className="mt-5 space-y-4">
          {activeDecisions.map((dec) => (
            <DecisionCard
              key={dec.id}
              decision={dec}
              onCreateActionPlan={handleCreateDecisionPlan}
              existingStatus={planStatuses[dec.id]}
            />
          ))}
        </div>
      </Panel>

      {/* Historical Recommendation Outcomes (Learning Loop) */}
      <Panel>
        <SectionHeading
          eyebrow="Learning Loop"
          title="Previous Action Outcomes & Impact"
          question="Verified visibility changes following completed action plans."
        />
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {previousRecommendations.map((rec) => (
            <div key={rec.id} className="rounded-lg border border-border bg-surface-subtle p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-foreground">{rec.recommendation}</span>
                  <span className="rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-semibold px-2 py-0.5 border border-emerald-500/20">
                    {rec.outcomeStatus}
                  </span>
                </div>
                <p className="mt-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold">{rec.result}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">{rec.targetMetric}</p>
              </div>
              <span className="mt-3 text-[10px] font-mono text-muted-foreground">Completed: {rec.completedDate}</span>
            </div>
          ))}
        </div>
      </Panel>

      {/* Primary Trend Surface */}
      <Panel>
        <SectionHeading
          eyebrow="Trend"
          title="AI Visibility Over Time"
          question="Are we becoming more visible in AI answers, and how do we track against the market leader?"
          action={
            <button
              type="button"
              onClick={() => setCompare((c) => !c)}
              aria-pressed={compare}
              className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground cursor-pointer"
            >
              {compare ? "Hide comparison" : "Compare competitors"}
            </button>
          }
        />
        <div className="mt-5">
          <VisibilityChart
            data={series}
            period={period}
            onPeriodChange={setPeriod}
            compare={compare}
          />
        </div>
      </Panel>

      {/* Model Breakdown */}
      <Panel>
        <SectionHeading
          eyebrow="Evidence"
          title="Model performance"
          question="Which AI models actually drive our visibility, and where are we losing ground?"
        />
        <div className="mt-4">
          <ModelPerformanceTable rows={models} />
        </div>
      </Panel>

      {/* Competitive position */}
      <Panel>
        <SectionHeading
          eyebrow="Evidence"
          title="Competitive position"
          question="Where do we sit against the brands competing for the same answers?"
        />
        <div className="mt-4">
          <CompetitorTable rows={competitors} />
        </div>
      </Panel>

      {/* Prompt performance */}
      <Panel>
        <SectionHeading
          eyebrow="Evidence"
          title="Prompt performance"
          question="Which prompts are winning us mentions, and which are quietly declining?"
        />
        <div className="mt-4">
          <PromptTable rows={prompts} />
        </div>
      </Panel>

      <ActionPlanDrawer
        plan={actionPlan}
        isOpen={planOpen}
        onClose={() => setPlanOpen(false)}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}

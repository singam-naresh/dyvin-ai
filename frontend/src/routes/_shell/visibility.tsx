import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MetricHero } from "@/components/analytics/MetricHero";
import { Panel, SectionHeading } from "@/components/analytics/Panel";
import { TrendBadge } from "@/components/analytics/TrendBadge";
import { VisibilityChart } from "@/components/charts/VisibilityChart";
import { ModelPerformanceTable } from "@/components/tables/ModelPerformanceTable";
import { ModelWorkspaceDrawer } from "@/components/drawers/ModelWorkspaceDrawer";
import { analyticsService } from "@/services";
import type { ModelPerformance, ModelId } from "@/types";
import { formatPtsChange, formatSoV, formatPosition, formatNumber } from "@/lib/format";

type Period = "7d" | "30d" | "90d" | "12mo";

export const Route = createFileRoute("/_shell/visibility")({
  head: () => ({
    meta: [
      { title: "Dyvin AI | AI Visibility" },
      { name: "description", content: "Deep visibility analysis across every tracked AI model and prompt category." },
      { property: "og:title", content: "Dyvin AI | AI Visibility" },
      { property: "og:description", content: "Deep visibility analysis across every tracked AI model and prompt category." },
    ],
  }),
  component: VisibilityPage,
});

function VisibilityPage() {
  const [period, setPeriod] = useState<Period>("30d");
  const [compare, setCompare] = useState(true);
  const [selectedModel, setSelectedModel] = useState<ModelPerformance | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const summary = analyticsService.getSummary();
  const series = analyticsService.getVisibilitySeries(period);
  const models = analyticsService.getModelPerformance();

  const modelCards: (ModelPerformance & { provider: string })[] = [
    { id: "chatgpt", name: "ChatGPT", provider: "OpenAI", visibility: 72.4, change: 9.2, avgPosition: 2.1, mentions: 1284, sentiment: 74 },
    { id: "claude", name: "Claude", provider: "Anthropic", visibility: 64.8, change: 6.4, avgPosition: 3.0, mentions: 902, sentiment: 71 },
    { id: "gemini", name: "Gemini", provider: "Google", visibility: 69.1, change: 11.1, avgPosition: 2.4, mentions: 1103, sentiment: 68 },
    { id: "perplexity", name: "Perplexity", provider: "Perplexity AI", visibility: 67.8, change: 7.8, avgPosition: 1.9, mentions: 844, sentiment: 76 },
    { id: "copilot", name: "Copilot", provider: "Microsoft", visibility: 58.2, change: -2.4, avgPosition: 3.6, mentions: 512, sentiment: 63 },
    { id: "grok", name: "Grok", provider: "xAI", visibility: 54.6, change: 0, avgPosition: 4.1, mentions: 388, sentiment: 59 },
  ];

  const handleSelectModelCard = (m: ModelPerformance) => {
    setSelectedModel(m);
    setDrawerOpen(true);
  };

  const categories = [
    { label: "Commercial Prompts", count: "142 prompts", visibility: 82.4, change: 12.4, note: "High buyer intent queries" },
    { label: "Informational Prompts", count: "180 prompts", visibility: 74.1, change: 6.9, note: "Educational and how-to queries" },
    { label: "Comparison Prompts", count: "68 prompts", visibility: 61.8, change: -2.1, note: "Head-to-head evaluation queries" },
    { label: "Brand Prompts", count: "30 prompts", visibility: 88.2, change: 9.1, note: "Direct brand name queries" },
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Top Header Metrics */}
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <MetricHero
          eyebrow="AI Visibility"
          value={summary.visibility}
          change={summary.change}
          statement={`Your brand is present in ${summary.visibility}% of answers across tracked AI models.`}
          context={[
            `${summary.trackedPrompts} tracked prompts`,
            `${summary.models} AI models`,
            `${summary.competitors} competitors`,
          ]}
        />
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-xl border border-border bg-border">
          {[
            { label: "Share of voice", value: formatSoV(24.1), change: 2.3 },
            { label: "Avg. position", value: formatPosition(2.3), change: 0.4 },
            { label: "Mentions", value: formatNumber(5033), change: 6.1 },
            { label: "Sentiment", value: "72.4%", change: 3.2 },
          ].map((s) => (
            <div key={s.label} className="bg-surface px-4 py-3.5 sm:px-5">
              <dt className="text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
                {s.label}
              </dt>
              <dd className="mt-1.5 font-mono text-lg font-semibold tnum">{s.value}</dd>
              <TrendBadge value={s.change} suffix="" className="mt-1.5" />
            </div>
          ))}
        </dl>
      </section>

      {/* Main Visibility Trend Chart */}
      <Panel>
        <SectionHeading
          eyebrow="Trend Analysis"
          title="AI Visibility Over Time"
          question="How has brand presence evolved across AI models and market competitors?"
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

      {/* Model Comparison Grid */}
      <Panel>
        <SectionHeading
          eyebrow="Model Comparison"
          title="Performance Across AI Models"
          question="Which AI models mention your brand most frequently? Click any card to enter model workspace."
        />
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modelCards.map((m) => (
            <div
              key={m.name}
              onClick={() => handleSelectModelCard(m)}
              className="rounded-lg border border-border bg-surface-subtle p-4 flex flex-col justify-between cursor-pointer hover:border-border-strong transition-all"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-sm">{m.name}</h3>
                    <p className="text-xs text-muted-foreground">{m.provider}</p>
                  </div>
                  <TrendBadge value={m.change} />
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <span className="font-mono text-2xl font-semibold tnum">{m.visibility}%</span>
                  <span className="text-xs text-muted-foreground font-mono">Rank #{m.avgPosition}</span>
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-border overflow-hidden">
                  <div
                    className="h-full rounded-full bg-foreground"
                    style={{ width: `${m.visibility}%` }}
                  />
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                <span>{formatNumber(m.mentions)} mentions</span>
                <span className="font-medium text-foreground">{m.sentiment}% Positive</span>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      {/* Model Breakdown Table */}
      <Panel>
        <SectionHeading
          eyebrow="Detailed Metrics"
          title="Model Breakdown Table"
          question="Full model performance metrics including visibility score, rank, mentions and sentiment."
        />
        <div className="mt-4">
          <ModelPerformanceTable rows={models} />
        </div>
      </Panel>

      {/* Model Gap Analysis Table */}
      <Panel>
        <SectionHeading
          eyebrow="Gap Analysis"
          title="Model Gap & Weakness Matrix"
          question="Comparative breakdown of model visibility, rank, 30d trend, and primary category weakness."
        />
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground font-mono uppercase tracking-wider text-[11px]">
                <th className="pb-3 font-medium">Model</th>
                <th className="pb-3 font-medium text-right">Visibility</th>
                <th className="pb-3 font-medium text-right">Avg Rank</th>
                <th className="pb-3 font-medium text-right">30d Trend</th>
                <th className="pb-3 font-medium">Primary Weakness</th>
                <th className="pb-3 font-medium">Recommended Strategy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60 font-mono">
              {[
                { name: "ChatGPT", vis: "72.4%", rank: "#2.1", trend: "+9.2 pts", weakness: "Comparison", strat: "Publish Gartner whitepaper" },
                { name: "Claude", vis: "64.8%", rank: "#3.0", trend: "+6.4 pts", weakness: "Commercial", strat: "Submit G2 review studies" },
                { name: "Gemini", vis: "69.1%", rank: "#2.4", trend: "+11.1 pts", weakness: "Brand", strat: "Update TechCrunch editorial" },
                { name: "Perplexity", vis: "67.8%", rank: "#1.9", trend: "+7.8 pts", weakness: "Informational", strat: "Publish Reddit tutorial" },
                { name: "Copilot", vis: "58.2%", rank: "#3.6", trend: "-2.4 pts", weakness: "Commercial", strat: "Update Microsoft docs" },
                { name: "Grok", vis: "54.6%", rank: "#4.1", trend: "0.0 pts", weakness: "Comparison", strat: "Expand community threads" },
              ].map((row) => (
                <tr key={row.name} className="hover:bg-surface-subtle transition-colors">
                  <td className="py-3 font-semibold text-foreground">{row.name}</td>
                  <td className="py-3 text-right font-bold text-foreground">{row.vis}</td>
                  <td className="py-3 text-right text-muted-foreground">{row.rank}</td>
                  <td className="py-3 text-right text-emerald-600 dark:text-emerald-400 font-bold">{row.trend}</td>
                  <td className="py-3">
                    <span className="rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2 py-0.5 text-[10px] font-semibold border border-amber-500/20">
                      {row.weakness}
                    </span>
                  </td>
                  <td className="py-3 font-sans text-xs text-muted-foreground">{row.strat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      {/* Category Performance Breakdown */}
      <Panel>
        <SectionHeading
          eyebrow="Category Breakdown"
          title="Prompt Category Visibility"
          question="How visibility differs across intent categories and search queries."
        />
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <div key={c.label} className="rounded-lg border border-border bg-surface-subtle p-4">
              <span className="text-xs uppercase tracking-wider font-mono text-muted-foreground">{c.count}</span>
              <h3 className="mt-1 font-semibold text-sm">{c.label}</h3>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="font-mono text-xl font-semibold tnum">{c.visibility}%</span>
                <TrendBadge value={c.change} />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{c.note}</p>
            </div>
          ))}
        </div>
      </Panel>

      <ModelWorkspaceDrawer
        model={selectedModel}
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}

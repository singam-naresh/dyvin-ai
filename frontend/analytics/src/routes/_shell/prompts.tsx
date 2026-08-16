import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Panel, SectionHeading } from "@/components/analytics/Panel";
import { PromptTable } from "@/components/tables/PromptTable";
import { PromptDetailDrawer } from "@/components/drawers/PromptDetailDrawer";
import { promptsService } from "@/services";
import type { PromptPerformance } from "@/types";

export const Route = createFileRoute("/_shell/prompts")({
  head: () => ({
    meta: [
      { title: "Dyvin AI | Prompts" },
      { name: "description", content: "Prompt-level AI visibility, position, sentiment and change across tracked models." },
      { property: "og:title", content: "Dyvin AI | Prompts" },
      { property: "og:description", content: "Prompt-level AI visibility, position, sentiment and change across tracked models." },
    ],
  }),
  component: PromptsPage,
});

function PromptsPage() {
  const [selectedPrompt, setSelectedPrompt] = useState<PromptPerformance | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [activeView, setActiveView] = useState<"table" | "clusters">("table");

  const allPrompts = promptsService.list();
  const categories = ["All", "Commercial", "Informational", "Comparison", "Brand"];

  const promptClusters = [
    {
      name: "Enterprise AI Visibility",
      promptCount: 42,
      visibility: 82.4,
      leadingCompetitor: "Dyvin AI (#1)",
      weakestModel: "Copilot",
      citationGap: "g2.com",
      trend: 12.4,
      recommendation: "Maintain G2 review volume to preserve #1 spot on ChatGPT and Gemini.",
    },
    {
      name: "AI Search Analytics",
      promptCount: 31,
      visibility: 74.1,
      leadingCompetitor: "Dyvin AI (#2)",
      weakestModel: "Grok",
      citationGap: "reddit.com",
      trend: 6.9,
      recommendation: "Publish updated tutorial to capture top position from manual API auditing blogs.",
    },
    {
      name: "Competitor Comparison",
      promptCount: 27,
      visibility: 61.8,
      leadingCompetitor: "Atlas AI (#1)",
      weakestModel: "Perplexity",
      citationGap: "gartner.com",
      trend: -2.1,
      recommendation: "Publish comparison whitepaper to capture Gartner citation advantage.",
    },
    {
      name: "Enterprise Reporting",
      promptCount: 19,
      visibility: 19.4,
      leadingCompetitor: "Atlas AI (#1)",
      weakestModel: "Claude",
      citationGap: "forbes.com",
      trend: -7.3,
      recommendation: "P0 Priority: Dyvin AI currently unmentioned due to missing Gartner research coverage.",
    },
  ];

  const filteredPrompts = allPrompts.filter((p) => {
    return categoryFilter === "All" || p.category === categoryFilter;
  });

  const handleSelectPrompt = (prompt: PromptPerformance) => {
    setSelectedPrompt(prompt);
    setDrawerOpen(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <Panel>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <SectionHeading
            eyebrow="Prompts"
            title="Prompt Performance & Clusters"
            question="Which specific queries drive mentions, and how are prompts grouped into strategic intelligence clusters?"
          />
          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-md border border-border bg-surface-subtle p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setActiveView("table")}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                  activeView === "table" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                All Prompts ({filteredPrompts.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveView("clusters")}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                  activeView === "clusters" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Strategic Clusters (4)
              </button>
            </div>
          </div>
        </div>

        {activeView === "clusters" ? (
          /* Clusters Grid View */
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {promptClusters.map((cluster) => (
              <div key={cluster.name} className="rounded-lg border border-border bg-surface-subtle p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-sm text-foreground">{cluster.name}</h3>
                    <span className="text-[11px] font-mono text-muted-foreground">{cluster.promptCount} tracked prompts</span>
                  </div>
                  <span className="font-mono text-lg font-bold text-foreground">{cluster.visibility}%</span>
                </div>
                <div className="grid grid-cols-3 gap-2 rounded border border-border bg-surface p-2.5 text-center text-xs font-mono">
                  <div>
                    <span className="text-[9px] uppercase text-muted-foreground">Leader</span>
                    <p className="font-semibold text-foreground mt-0.5">{cluster.leadingCompetitor}</p>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase text-muted-foreground">Weakest LLM</span>
                    <p className="font-semibold text-foreground mt-0.5">{cluster.weakestModel}</p>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase text-muted-foreground">Citation Gap</span>
                    <p className="font-semibold text-amber-600 dark:text-amber-400 mt-0.5">{cluster.citationGap}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <strong>Strategy:</strong> {cluster.recommendation}
                </p>
              </div>
            ))}
          </div>
        ) : (
          /* Table View */
          <>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center rounded-md border border-border bg-surface p-0.5 text-xs">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                      categoryFilter === cat
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <PromptTable rows={filteredPrompts} onSelectPrompt={handleSelectPrompt} />
            </div>
          </>
        )}
      </Panel>

      <PromptDetailDrawer
        prompt={selectedPrompt}
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/analytics/Panel";
import { InsightList } from "@/components/insights/InsightList";
import { insightsService } from "@/services";

export const Route = createFileRoute("/_shell/insights")({
  head: () => ({
    meta: [
      { title: "Dyvin AI | Insights" },
      { name: "description", content: "What changed in your AI visibility, why it changed, and the next action to take." },
      { property: "og:title", content: "Dyvin AI | Insights" },
      { property: "og:description", content: "What changed in your AI visibility, why it changed, and the next action to take." },
    ],
  }),
  component: InsightsPage,
});

function InsightsPage() {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeading
        eyebrow="Insights"
        title="What changed and what to do next"
        question="Each insight states what happened, why it happened, and the recommended action."
      />
      <InsightList insights={insightsService.list()} />
    </div>
  );
}

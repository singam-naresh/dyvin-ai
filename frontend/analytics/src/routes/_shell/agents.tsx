import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Panel, SectionHeading } from "@/components/analytics/Panel";
import { AgentSummarySlide } from "@/components/slides/AgentSummarySlide";
import { AgentDetailDrawer } from "@/components/drawers/AgentDetailDrawer";
import { agentsService } from "@/services";
import type { AgentTask } from "@/types";

export const Route = createFileRoute("/_shell/agents")({
  head: () => ({
    meta: [
      { title: "Dyvin AI | Agents" },
      { name: "description", content: "Structured agent workflows that analyse competitors, prompts and citation gaps." },
      { property: "og:title", content: "Dyvin AI | Agents" },
      { property: "og:description", content: "Structured agent workflows that analyse competitors, prompts and citation gaps." },
    ],
  }),
  component: AgentsPage,
});

function AgentsPage() {
  const [selectedTask, setSelectedTask] = useState<AgentTask | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const tasks = agentsService.list();

  const handleSelectTask = (task: AgentTask) => {
    setSelectedTask(task);
    setDrawerOpen(true);
  };

  return (
    <div className="flex flex-col gap-6">
      <Panel>
        <div className="flex items-center justify-between">
          <SectionHeading
            eyebrow="Autonomous Agents"
            title="Active Intelligence Workflows"
            question="Real-time background agent tasks investigating competitor moves, prompt gaps, and citation opportunities."
          />
          <button
            type="button"
            onClick={() => alert("Launched new autonomous Source Scout investigation task!")}
            className="inline-flex items-center rounded-md bg-foreground text-background px-3 py-1.5 text-xs font-medium hover:bg-foreground/90 transition-colors cursor-pointer"
          >
            + Run New Agent Task
          </button>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {tasks.map((t) => (
            <div
              key={t.id}
              onClick={() => handleSelectTask(t)}
              className="cursor-pointer transition-transform hover:scale-[1.01]"
            >
              <AgentSummarySlide task={t} />
            </div>
          ))}
        </div>
      </Panel>

      <AgentDetailDrawer
        task={selectedTask}
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}

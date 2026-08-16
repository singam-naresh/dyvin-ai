import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Panel, SectionHeading } from "@/components/analytics/Panel";
import { Slide } from "@/components/slides/Slide";
import { reportsService } from "@/services";
import type { ReportSummary } from "@/types";

export const Route = createFileRoute("/_shell/reports")({
  head: () => ({
    meta: [
      { title: "Dyvin AI | Reports" },
      { name: "description", content: "Executive-ready AI visibility reports, exportable as a presentation slide sequence." },
      { property: "og:title", content: "Dyvin AI | Reports" },
      { property: "og:description", content: "Executive-ready AI visibility reports, exportable as a presentation slide sequence." },
    ],
  }),
  component: ReportsPage,
});

function ReportsPage() {
  const [reports, setReports] = useState<ReportSummary[]>([]);
  const [isExporting, setIsExporting] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState("14 min ago");

  useEffect(() => {
    reportsService.list().then(setReports);
  }, []);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      if (reports[0]) {
        await reportsService.exportPdf(reports[0].id);
      }
      setTimeout(() => {
        setIsExporting(false);
        alert("Executive report slide deck exported successfully (dyvin-ai-executive-audit.pdf)");
      }, 1000);
    } catch {
      setIsExporting(false);
    }
  };

  const handleRefreshReports = async () => {
    setIsRefreshing(true);
    try {
      const updated = await reportsService.refreshReports();
      setReports(updated);
      setLastRefreshed("Just now");
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Report Freshness Header */}
      <section className="rounded-xl border border-border bg-surface-subtle p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-semibold px-2.5 py-1 border border-emerald-500/20 shrink-0">
            REPORT ENGINE
          </span>
          <p className="text-xs text-foreground font-medium">
            Executive reports are auto-generated from current scan data. Last refreshed: <strong>{lastRefreshed}</strong>.
          </p>
        </div>
        <button
          type="button"
          onClick={handleRefreshReports}
          disabled={isRefreshing}
          className="text-xs font-medium text-foreground hover:underline shrink-0 cursor-pointer disabled:opacity-50"
        >
          {isRefreshing ? "Refreshing..." : "Refresh Reports →"}
        </button>
      </section>

      {/* Reports Presentation Grid */}
      <Panel>
        <SectionHeading
          eyebrow="Executive Reporting"
          title="Executive Reports & Presentation Decks"
          question="Hand leadership clean, presentation-ready 16:9 slides matching live analytics metrics."
          action={
            <button
              type="button"
              onClick={handleExport}
              disabled={isExporting}
              className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium bg-foreground text-background hover:bg-foreground/90 transition-colors cursor-pointer disabled:opacity-50"
            >
              {isExporting ? "Preparing Deck..." : "Export Slide Deck (PDF)"}
            </button>
          }
        />
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {reports.map((r) => (
            <Slide key={r.id}>
              <div className="flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{r.date}</span>
                    <span className="rounded bg-surface-subtle px-2 py-0.5 text-[11px] font-mono border border-border">
                      {r.slides} slides
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold text-foreground">{r.title}</h3>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{r.summary}</p>

                  <div className="mt-4 pt-3 border-t border-border/60">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">Key Takeaways</span>
                    <ul className="mt-2 space-y-1">
                      {r.highlights.map((h) => (
                        <li key={h} className="text-xs text-foreground/90 flex items-center gap-2">
                          <span className="size-1.5 rounded-full bg-foreground" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-border flex items-center justify-between text-xs">
                  <a href={r.sourceRoute} className="text-muted-foreground hover:text-foreground underline">
                    Trace Source Data →
                  </a>
                  <button
                    type="button"
                    onClick={() => alert(`Opening presentation deck: ${r.title}`)}
                    className="font-medium text-foreground hover:underline cursor-pointer"
                  >
                    View Presentation →
                  </button>
                </div>
              </div>
            </Slide>
          ))}
        </div>
      </Panel>
    </div>
  );
}

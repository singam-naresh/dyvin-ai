import type { CompetitorRow } from "@/types";
import { TrendBadge } from "@/components/analytics/TrendBadge";
import { cn } from "@/lib/utils";

export function CompetitorTable({
  rows,
  onSelectCompetitor,
}: {
  rows: CompetitorRow[];
  onSelectCompetitor?: (competitor: CompetitorRow) => void;
}) {
  return (
    <div className="-mx-1 overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <caption className="sr-only">Competitive position</caption>
        <thead>
          <tr className="border-b border-border text-left text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
            <th scope="col" className="py-2 pl-1 pr-3 font-medium">Brand</th>
            <th scope="col" className="px-3 py-2 text-right font-medium">Visibility</th>
            <th scope="col" className="px-3 py-2 text-right font-medium">Share of voice</th>
            <th scope="col" className="px-3 py-2 text-right font-medium">Avg. position</th>
            <th scope="col" className="px-3 py-2 text-right font-medium">Mentions</th>
            <th scope="col" className="px-3 py-2 pr-1 text-right font-medium">Trend</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr
              key={r.id}
              onClick={() => onSelectCompetitor && onSelectCompetitor(r)}
              className={cn(
                "border-b border-border/70 transition-colors last:border-0 hover:bg-surface-subtle/60 cursor-pointer",
                r.isOwn && "bg-brand-soft/40",
              )}
            >
              <th scope="row" className="py-3 pl-1 pr-3 text-left font-medium">
                <span className="flex items-center gap-2">
                  <span
                    className={cn(
                      "h-5 w-0.5 rounded-full",
                      r.isOwn ? "bg-brand" : "bg-transparent",
                    )}
                    aria-hidden
                  />
                  {r.brand}
                  {r.isOwn && (
                    <span className="rounded-full bg-brand-soft px-1.5 py-0.5 text-[10px] font-medium text-brand">
                      You
                    </span>
                  )}
                </span>
              </th>
              <td className="px-3 py-3 text-right font-mono tnum">{r.visibility.toFixed(1)}%</td>
              <td className="px-3 py-3 text-right font-mono tnum text-muted-foreground">
                {r.shareOfVoice.toFixed(1)}%
              </td>
              <td className="px-3 py-3 text-right font-mono tnum text-muted-foreground">
                #{r.avgPosition.toFixed(1)}
              </td>
              <td className="px-3 py-3 text-right font-mono tnum text-muted-foreground">
                {r.mentions.toLocaleString()}
              </td>
              <td className="px-3 py-3 pr-1 text-right">
                <TrendBadge value={r.change} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

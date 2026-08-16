import type { ModelPerformance } from "@/types";
import { TrendBadge } from "@/components/analytics/TrendBadge";
import { icons } from "@/lib/icons";

export function ModelPerformanceTable({ rows }: { rows: ModelPerformance[] }) {
  return (
    <div className="-mx-1 overflow-x-auto">
      <table className="w-full min-w-[620px] border-collapse text-sm">
        <caption className="sr-only">AI visibility by model</caption>
        <thead>
          <tr className="border-b border-border text-left text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
            <th scope="col" className="py-2 pl-1 pr-3 font-medium">Model</th>
            <th scope="col" className="px-3 py-2 text-right font-medium">Visibility</th>
            <th scope="col" className="px-3 py-2 text-right font-medium">Change</th>
            <th scope="col" className="px-3 py-2 text-right font-medium">Avg. position</th>
            <th scope="col" className="px-3 py-2 text-right font-medium">Mentions</th>
            <th scope="col" className="px-3 py-2 pr-1 text-right font-medium">Sentiment</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr
              key={r.id}
              className="border-b border-border/70 transition-colors last:border-0 hover:bg-surface-subtle/60"
            >
              <th scope="row" className="py-3 pl-1 pr-3 text-left font-medium">
                <span className="flex items-center gap-2">
                  <icons.modelFallback className="size-4 text-muted-foreground" aria-hidden />
                  {r.name}
                </span>
              </th>
              <td className="px-3 py-3 text-right font-mono tnum">{r.visibility.toFixed(1)}%</td>
              <td className="px-3 py-3 text-right">
                <TrendBadge value={r.change} />
              </td>
              <td className="px-3 py-3 text-right font-mono tnum text-muted-foreground">
                #{r.avgPosition.toFixed(1)}
              </td>
              <td className="px-3 py-3 text-right font-mono tnum text-muted-foreground">
                {r.mentions.toLocaleString()}
              </td>
              <td className="px-3 py-3 pr-1 text-right font-mono tnum text-muted-foreground">
                {r.sentiment}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

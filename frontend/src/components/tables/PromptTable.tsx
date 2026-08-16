import type { PromptPerformance } from "@/types";
import { TrendBadge } from "@/components/analytics/TrendBadge";
import { icons } from "@/lib/icons";
import { cn } from "@/lib/utils";

const sentimentStyles: Record<PromptPerformance["sentiment"], string> = {
  positive: "bg-success-bg text-success",
  neutral: "bg-surface-subtle text-muted-foreground",
  negative: "bg-danger-bg text-danger",
};

export function PromptTable({
  rows,
  onSelectPrompt,
}: {
  rows: PromptPerformance[];
  onSelectPrompt?: (prompt: PromptPerformance) => void;
}) {
  return (
    <div className="-mx-1 overflow-x-auto">
      <table className="w-full min-w-[820px] border-collapse text-sm">
        <caption className="sr-only">Prompt performance</caption>
        <thead>
          <tr className="border-b border-border text-left text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
            <th scope="col" className="py-2 pl-1 pr-3 font-medium">Prompt</th>
            <th scope="col" className="px-3 py-2 font-medium">Category</th>
            <th scope="col" className="px-3 py-2 text-right font-medium">Visibility</th>
            <th scope="col" className="px-3 py-2 text-right font-medium">Position</th>
            <th scope="col" className="px-3 py-2 text-center font-medium">Mentioned</th>
            <th scope="col" className="px-3 py-2 font-medium">Sentiment</th>
            <th scope="col" className="px-3 py-2 pr-1 text-right font-medium">Change</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr
              key={r.id}
              onClick={() => onSelectPrompt && onSelectPrompt(r)}
              className="group border-b border-border/70 transition-colors last:border-0 hover:bg-surface-subtle/60 cursor-pointer"
            >
              <th scope="row" className="max-w-[360px] py-3 pl-1 pr-3 text-left font-medium">
                <span className="flex items-center gap-1.5">
                  <span className="truncate">{r.prompt}</span>
                  <icons.drillDown
                    className="size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden
                  />
                </span>
              </th>
              <td className="px-3 py-3 text-muted-foreground">{r.category}</td>
              <td className="px-3 py-3 text-right font-mono tnum">{r.visibility.toFixed(1)}%</td>
              <td className="px-3 py-3 text-right font-mono tnum text-muted-foreground">
                #{r.position.toFixed(1)}
              </td>
              <td className="px-3 py-3 text-center">
                {r.mentioned ? (
                  <span className="inline-flex items-center gap-1 text-xs text-success">
                    <icons.success className="size-3.5" aria-hidden />
                    Yes
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <icons.noChange className="size-3.5" aria-hidden />
                    No
                  </span>
                )}
              </td>
              <td className="px-3 py-3">
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
                    sentimentStyles[r.sentiment],
                  )}
                >
                  {r.sentiment}
                </span>
              </td>
              <td className="px-3 py-3 pr-1 text-right">
                <TrendBadge value={r.change} suffix="%" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

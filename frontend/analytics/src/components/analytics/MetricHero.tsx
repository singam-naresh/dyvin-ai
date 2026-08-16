import { TrendBadge } from "./TrendBadge";

export function MetricHero({
  eyebrow,
  value,
  suffix = "%",
  change,
  statement,
  context,
}: {
  eyebrow: string;
  value: number;
  suffix?: string;
  change: number;
  statement: string;
  context: string[];
}) {
  return (
    <div className="min-w-0">
      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
        {eyebrow}
      </p>
      <div className="mt-2 flex flex-wrap items-end gap-x-4 gap-y-2">
        <span className="font-mono text-[40px] font-semibold leading-none tracking-tight tnum sm:text-5xl">
          {value.toFixed(1)}
          {suffix}
        </span>
        <TrendBadge value={change} className="mb-1" />
      </div>
      <p className="mt-3 max-w-lg text-sm text-foreground/90">{statement}</p>
      <p className="mt-1 text-xs text-muted-foreground">{context.join(" · ")}</p>
    </div>
  );
}

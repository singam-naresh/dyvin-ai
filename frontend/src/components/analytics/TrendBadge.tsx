import { icons } from "@/lib/icons";
import { cn } from "@/lib/utils";

type Props = {
  value: number;
  suffix?: string;
  className?: string;
  label?: string;
};

/** Status badge — color is always paired with an icon (spec §29 / §32). */
export function TrendBadge({ value, suffix = " pts", className, label }: Props) {
  const dir = value > 0 ? "up" : value < 0 ? "down" : "flat";
  const Icon =
    dir === "up" ? icons.trendUp : dir === "down" ? icons.trendDown : icons.noChange;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium tnum",
        dir === "up" && "bg-success-bg text-success",
        dir === "down" && "bg-danger-bg text-danger",
        dir === "flat" && "bg-surface-subtle text-muted-foreground",
        className,
      )}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden />
      {dir === "flat" ? (
        "No change"
      ) : (
        <>
          {value > 0 ? "+" : ""}
          {value.toFixed(1)}
          {suffix}
        </>
      )}
      {label ? <span className="sr-only">{label}</span> : null}
    </span>
  );
}

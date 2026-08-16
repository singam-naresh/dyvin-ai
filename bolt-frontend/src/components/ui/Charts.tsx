import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn, formatNum } from '@/lib/format';

// Hook: observe container width for pixel-perfect SVG charts
export function useContainerWidth(defaultWidth = 800): { ref: React.RefObject<HTMLDivElement>; width: number } {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(defaultWidth);
  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (w && w > 0) setWidth(w);
    });
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return { ref, width };
}

function niceTicks(min: number, max: number, count: number): number[] {
  const range = max - min || 1;
  const step = Math.pow(10, Math.floor(Math.log10(range / count)));
  const err = (count * step) / range;
  let niceStep = step;
  if (err <= 0.15) niceStep *= 10;
  else if (err <= 0.35) niceStep *= 5;
  else if (err <= 0.75) niceStep *= 2;
  const niceMin = Math.floor(min / niceStep) * niceStep;
  const niceMax = Math.ceil(max / niceStep) * niceStep;
  const ticks: number[] = [];
  for (let v = niceMin; v <= niceMax + niceStep / 2; v += niceStep) ticks.push(parseFloat(v.toFixed(2)));
  return ticks;
}

function formatTick(v: number): string {
  if (Math.abs(v) >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`;
  if (Math.abs(v) >= 1_000) return `${(v / 1_000).toFixed(1)}K`;
  if (v % 1 === 0) return v.toFixed(0);
  return v.toFixed(1);
}

// ─── Sparkline ────────────────────────────────────────
export function Sparkline({ data, color = '#2E6A9C', width = 100, height = 28 }: { data: number[]; color?: string; width?: number; height?: number }) {
  if (data.length < 2) return <svg width={width} height={height} />;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const step = width / (data.length - 1);
  const points = data.map((v, i) => {
    const x = i * step;
    const y = height - 2 - ((v - min) / range) * (height - 4);
    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
  const areaPath = `${points} L ${width.toFixed(1)} ${height} L 0 ${height} Z`;
  return (
    <svg width={width} height={height} className="overflow-visible">
      <path d={areaPath} fill={color} opacity={0.08} />
      <path d={points} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={width} cy={height - 2 - ((data[data.length - 1] - min) / range) * (height - 4)} r={2} fill={color} />
    </svg>
  );
}

// ─── LineChart ───────────────────────────────────────
export interface ChartSeries {
  data: number[];
  color: string;
  label?: string;
  dashed?: boolean;
}

export function LineChart({
  series,
  labels,
  height = 300,
  showArea = true,
  showLegend = false,
  formatValue = formatTick,
}: {
  series: ChartSeries[];
  labels: string[];
  height?: number;
  showArea?: boolean;
  showLegend?: boolean;
  formatValue?: (v: number) => string;
}) {
  const { ref, width } = useContainerWidth();
  const padding = { top: 16, right: 20, bottom: 28, left: 52 };
  const chartW = Math.max(0, width - padding.left - padding.right);
  const chartH = height - padding.top - padding.bottom;

  const allValues = series.flatMap((s) => s.data);
  const dataMin = Math.min(...allValues);
  const dataMax = Math.max(...allValues);
  const pad = (dataMax - dataMin) * 0.12 || 1;
  const yMin = dataMin - pad;
  const yMax = dataMax + pad;
  const ticks = niceTicks(yMin, yMax, 4);
  const yRange = (ticks[ticks.length - 1] - ticks[0]) || 1;
  const yBase = ticks[0];

  const maxLen = Math.max(...series.map((s) => s.data.length));
  const xStep = chartW / Math.max(1, maxLen - 1);

  function toPath(data: number[], dashed = false): string {
    return data
      .map((v, i) => {
        const x = padding.left + i * xStep;
        const y = padding.top + chartH - ((v - yBase) / yRange) * chartH;
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');
  }

  function toAreaPath(data: number[]): string {
    const line = toPath(data);
    const lastX = padding.left + (data.length - 1) * xStep;
    return `${line} L ${lastX.toFixed(1)} ${padding.top + chartH} L ${padding.left} ${padding.top + chartH} Z`;
  }

  const labelStep = Math.ceil(labels.length / 10);

  return (
    <div ref={ref} className="w-full">
      <svg width={width} height={height} className="overflow-visible">
        {/* Grid */}
        {ticks.map((tv, i) => {
          const y = padding.top + chartH - ((tv - yBase) / yRange) * chartH;
          return (
            <g key={i}>
              <line x1={padding.left} y1={y} x2={width - padding.right} y2={y} stroke="#EEF0F3" strokeWidth={1} />
              <text x={padding.left - 8} y={y + 4} textAnchor="end" className="fill-ink-400" style={{ fontSize: 11, fontVariantNumeric: 'tabular-nums' }}>
                {formatValue(tv)}
              </text>
            </g>
          );
        })}
        {/* Area fill for primary series */}
        {showArea && series[0] && <path d={toAreaPath(series[0].data)} fill={series[0].color} opacity={0.06} />}
        {/* Lines */}
        {series.map((s, i) => (
          <path
            key={i}
            d={toPath(s.data, s.dashed)}
            fill="none"
            stroke={s.color}
            strokeWidth={s.dashed ? 1.5 : 2}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={s.dashed ? '5 4' : undefined}
            className={s.dashed ? undefined : 'chart-line'}
            style={{ '--dash': '1200' } as React.CSSProperties}
          />
        ))}
        {/* End-point dot on primary */}
        {series[0] && (
          <circle
            cx={padding.left + (series[0].data.length - 1) * xStep}
            cy={padding.top + chartH - ((series[0].data[series[0].data.length - 1] - yBase) / yRange) * chartH}
            r={3.5}
            fill={series[0].color}
            stroke="white"
            strokeWidth={2}
          />
        )}
        {/* X-axis labels */}
        {labels.map((label, i) => {
          if (i % labelStep !== 0 && i !== labels.length - 1) return null;
          const x = padding.left + i * xStep;
          return (
            <text key={i} x={x} y={height - 8} textAnchor="middle" className="fill-ink-400" style={{ fontSize: 11 }}>
              {label}
            </text>
          );
        })}
      </svg>
      {showLegend && (
        <div className="flex items-center gap-4 mt-2 pl-12">
          {series.map((s, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 rounded" style={{ background: s.color }} />
              <span className="text-xs text-ink-500">{s.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── BarChart ────────────────────────────────────────
export function BarChart({
  data,
  labels,
  height = 200,
  color = '#2E6A9C',
  highlightLast = false,
}: {
  data: number[];
  labels: string[];
  height?: number;
  color?: string;
  highlightLast?: boolean;
}) {
  const { ref, width } = useContainerWidth();
  const padding = { top: 16, right: 12, bottom: 28, left: 40 };
  const chartW = Math.max(0, width - padding.left - padding.right);
  const chartH = height - padding.top - padding.bottom;
  const max = Math.max(...data) * 1.1 || 1;
  const ticks = niceTicks(0, max, 4);
  const yRange = ticks[ticks.length - 1] || 1;
  const barGap = 8;
  const barW = Math.max(4, (chartW - barGap * (data.length - 1)) / data.length);

  return (
    <div ref={ref} className="w-full">
      <svg width={width} height={height}>
        {ticks.map((tv, i) => {
          const y = padding.top + chartH - (tv / yRange) * chartH;
          return (
            <g key={i}>
              <line x1={padding.left} y1={y} x2={width - padding.right} y2={y} stroke="#EEF0F3" strokeWidth={1} />
              <text x={padding.left - 8} y={y + 4} textAnchor="end" className="fill-ink-400" style={{ fontSize: 11, fontVariantNumeric: 'tabular-nums' }}>
                {formatTick(tv)}
              </text>
            </g>
          );
        })}
        {data.map((v, i) => {
          const h = (v / yRange) * chartH;
          const x = padding.left + i * (barW + barGap);
          const y = padding.top + chartH - h;
          const isLast = highlightLast && i === data.length - 1;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width={barW}
              height={Math.max(0, h)}
              fill={isLast ? color : '#C2C8D2'}
              rx={2}
              className="animate-rise-in"
              style={{ animationDelay: `${i * 30}ms` }}
            />
          );
        })}
        {labels.map((label, i) => {
          if (i % Math.ceil(labels.length / 8) !== 0) return null;
          const x = padding.left + i * (barW + barGap) + barW / 2;
          return (
            <text key={i} x={x} y={height - 8} textAnchor="middle" className="fill-ink-400" style={{ fontSize: 11 }}>
              {label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

// ─── DonutChart ───────────────────────────────────────
export interface DonutSegment {
  label: string;
  value: number;
  color: string;
}

export function DonutChart({ segments, size = 180, thickness = 22, centerLabel, centerValue }: { segments: DonutSegment[]; size?: number; thickness?: number; centerLabel?: string; centerValue?: string }) {
  const total = segments.reduce((s, seg) => s + seg.value, 0) || 1;
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  return (
    <div className="flex items-center gap-6">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#EEF0F3" strokeWidth={thickness} />
          {segments.map((seg, i) => {
            const len = (seg.value / total) * circumference;
            const el = (
              <circle
                key={i}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={thickness}
                strokeDasharray={`${len} ${circumference - len}`}
                strokeDashoffset={-offset}
                strokeLinecap="butt"
                className="animate-fade-in"
                style={{ animationDelay: `${i * 80}ms` }}
              />
            );
            offset += len;
            return el;
          })}
        </svg>
        {(centerLabel || centerValue) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {centerValue && <span className="text-2xl font-semibold text-ink-900 tnum">{centerValue}</span>}
            {centerLabel && <span className="text-xs text-ink-500 mt-0.5">{centerLabel}</span>}
          </div>
        )}
      </div>
      <div className="flex flex-col gap-2">
        {segments.map((seg, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-sm" style={{ background: seg.color }} />
            <span className="text-sm text-ink-700">{seg.label}</span>
            <span className="text-sm text-ink-400 tnum ml-auto pl-3">{formatNum(seg.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── ProgressRing ────────────────────────────────────
export function ProgressRing({ value, size = 120, thickness = 10, color = '#2E6A9C', label }: { value: number; size?: number; thickness?: number; color?: string; label?: string }) {
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const dash = (value / 100) * circumference;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#EEF0F3" strokeWidth={thickness} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={thickness}
          strokeDasharray={`${dash} ${circumference - dash}`}
          strokeLinecap="round"
          className="animate-fade-in"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-semibold text-ink-900 tnum">{value}</span>
        {label && <span className="text-xs text-ink-500 mt-0.5">{label}</span>}
      </div>
    </div>
  );
}

// ─── ProgressBar ──────────────────────────────────────
export function ProgressBar({ value, color = '#2E6A9C', className }: { value: number; color?: string; className?: string }) {
  return (
    <div className={cn('h-1.5 bg-ink-100 rounded-full overflow-hidden', className)}>
      <div className="h-full rounded-full transition-all duration-700 ease-out" style={{ width: `${Math.min(100, value)}%`, background: color }} />
    </div>
  );
}

// ─── HBarChart (horizontal bars) ─────────────────────
export function HBarChart({ items, max, color = '#2E6A9C' }: { items: { label: string; value: number; sublabel?: string }[]; max?: number; color?: string }) {
  const maxVal = max ?? (Math.max(...items.map((i) => i.value)) || 1);
  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-3 animate-rise-in" style={{ animationDelay: `${i * 40}ms` }}>
          <span className="text-sm text-ink-700 w-28 shrink-0 truncate">{item.label}</span>
          <div className="flex-1 h-6 bg-ink-100 rounded-sm overflow-hidden relative">
            <div className="h-full rounded-sm transition-all duration-700 ease-out flex items-center justify-end pr-2" style={{ width: `${(item.value / maxVal) * 100}%`, background: color, opacity: 0.85 }}>
              <span className="text-xs text-white font-medium tnum">{item.value}</span>
            </div>
          </div>
          {item.sublabel && <span className="text-xs text-ink-400 w-16 text-right shrink-0">{item.sublabel}</span>}
        </div>
      ))}
    </div>
  );
}

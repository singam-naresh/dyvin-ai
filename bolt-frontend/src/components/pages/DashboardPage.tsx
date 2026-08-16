import { useState } from 'react';
import { Download, Filter, ArrowUpRight, AlertTriangle, Sparkles } from 'lucide-react';
import { PageHeader, Section, Panel, Toolbar, SegmentedControl } from '@/ui/Layout';
import { MetricRail } from '@/ui/Metric';
import { LineChart, BarChart, Sparkline, HBarChart } from '@/ui/Charts';
import { TrendBadge, StatusBadge } from '@/ui/Badge';
import { ActivityFeed } from '@/ui/ActivityFeed';
import { revenueSeries, forecastSeries, revenueLabels, kpis, activityFeed, visibilityModels, visibilityTrend, competitorRows, recommendations } from '@/data';
import { cn, impactColor } from '@/lib/format';

export function DashboardPage() {
  const [range, setRange] = useState('quarter');

  const topRecs = recommendations.filter((r) => r.status === 'open').slice(0, 3);
  const topCompetitors = competitorRows.slice(0, 4).map((c) => ({ label: c.name, value: c.visibility, sublabel: `${c.delta.direction === 'up' ? '+' : '−'}${c.delta.value}%` }));

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Executive Overview"
        description="Business trajectory, visibility intelligence, and operational signals across your organization."
        actions={
          <Toolbar>
            <SegmentedControl options={[{ id: 'month', label: 'Month' }, { id: 'quarter', label: 'Quarter' }, { id: 'year', label: 'Year' }]} value={range} onChange={setRange} />
            <button className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">
              <Filter className="w-4 h-4" /> Filter
            </button>
            <button className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">
              <Download className="w-4 h-4" /> Export
            </button>
          </Toolbar>
        }
      />

      {/* PRIMARY FOCAL: Revenue trajectory */}
      <Panel padded={false} className="overflow-hidden">
        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-ink-500 uppercase tracking-wide">Primary Business Signal</span>
            <div className="flex items-baseline gap-3">
              <h2 className="text-display text-ink-900 tnum">$2.72M</h2>
              <TrendBadge trend={{ direction: 'up', value: 12.4 }} />
            </div>
            <span className="text-sm text-ink-500">Annual Recurring Revenue · projected $3.53M by Q4</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end gap-1">
              <span className="text-xs text-ink-400">Forecast Confidence</span>
              <span className="text-lg font-semibold text-ink-900 tnum">87%</span>
            </div>
            <div className="h-10 w-px bg-ink-200" />
            <div className="flex flex-col items-end gap-1">
              <span className="text-xs text-ink-400">QoQ Growth</span>
              <span className="text-lg font-semibold text-success-600 tnum">+12.4%</span>
            </div>
          </div>
        </div>
        <div className="px-6 pb-2">
          <LineChart
            series={[
              { data: revenueSeries, color: '#2E6A9C', label: 'Actual ARR' },
              { data: [...revenueSeries.slice(-1), ...forecastSeries.slice(1)], color: '#9BA3B0', label: 'Forecast', dashed: true },
            ]}
            labels={[...revenueLabels, ...Array.from({ length: forecastSeries.length - 1 }, (_, i) => `F${i + 1}`)]}
            height={320}
            showLegend
          />
        </div>
        {/* Metric rail */}
        <div className="border-t border-ink-200">
          <MetricRail items={kpis} />
        </div>
      </Panel>

      {/* SECONDARY: Two-column intelligence */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visibility trend */}
        <Panel className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-ink-900">AI Visibility Trend</h3>
              <p className="text-sm text-ink-500">Citation share across monitored models</p>
            </div>
            <TrendBadge trend={{ direction: 'up', value: 14.2 }} />
          </div>
          <LineChart
            series={[{ data: visibilityTrend, color: '#2E6A9C' }]}
            labels={Array.from({ length: visibilityTrend.length }, (_, i) => `W${i + 1}`)}
            height={200}
            showArea
          />
          <div className="mt-4 pt-4 border-t border-ink-100">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {visibilityModels.slice(0, 3).map((m) => (
                <div key={m.name} className="flex flex-col gap-1">
                  <span className="text-xs text-ink-500">{m.name}</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-semibold text-ink-900 tnum">{m.share}%</span>
                    <TrendBadge trend={m.trend} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Panel>

        {/* Activity feed */}
        <Panel>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-semibold text-ink-900">Live Activity</h3>
            <span className="flex items-center gap-1.5 text-xs text-ink-400">
              <span className="w-1.5 h-1.5 rounded-full bg-success-500 animate-pulse-soft" /> Live
            </span>
          </div>
          <div className="max-h-[280px] overflow-y-auto scrollbar-thin -mx-1 px-1">
            <ActivityFeed items={activityFeed} />
          </div>
        </Panel>
      </div>

      {/* DETAIL: Recommendations + Competitor position */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Panel className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-ink-900">Priority Recommendations</h3>
              <p className="text-sm text-ink-500">Actions ranked by impact and urgency</p>
            </div>
            <button className="flex items-center gap-1.5 text-sm font-medium text-accent-600 hover:text-accent-700">
              View all <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex flex-col divide-y divide-ink-100">
            {topRecs.map((rec) => (
              <div key={rec.id} className="flex items-start gap-4 py-3 first:pt-0 last:pb-0">
                <div className={cn('flex items-center justify-center w-8 h-8 rounded shrink-0 mt-0.5', impactColor(rec.impact) === 'text-danger-600' ? 'bg-danger-50' : impactColor(rec.impact) === 'text-warning-600' ? 'bg-warning-50' : 'bg-ink-100')}>
                  <Sparkles className={cn('w-4 h-4', impactColor(rec.impact))} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-ink-900 leading-snug">{rec.title}</p>
                  <p className="text-sm text-ink-500 mt-0.5 leading-relaxed">{rec.rationale}</p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <StatusBadge status={rec.urgency === 'now' ? 'critical' : rec.urgency === 'week' ? 'high' : 'medium'} />
                  <span className="text-xs text-ink-400 tnum">{rec.confidence}% confidence</span>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-ink-900">Competitor Position</h3>
            <button className="flex items-center gap-1.5 text-sm font-medium text-accent-600 hover:text-accent-700">
              Details <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <HBarChart items={topCompetitors} color="#2E6A9C" />
          <div className="mt-4 pt-4 border-t border-ink-100 flex items-center gap-2 text-sm text-ink-500">
            <AlertTriangle className="w-4 h-4 text-warning-600" />
            <span>GEO.ai momentum up 7.8% in your core space</span>
          </div>
        </Panel>
      </div>
    </div>
  );
}

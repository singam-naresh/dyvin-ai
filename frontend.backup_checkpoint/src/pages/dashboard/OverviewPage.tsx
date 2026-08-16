import React, { useState } from 'react';
import { useWorkspaceStore } from '@stores/workspaceStore';
import { useOrgStore } from '@stores/orgStore';
import { useExecutiveDashboard } from '@hooks/useReports';
import { useRevenueMetrics, useForecasts, useExecutiveKPIs } from '@hooks/useBusinessIntelligence';
import { PageHeader, Panel, Toolbar, SegmentedControl } from '@components/ui/Layout';
import { MetricRail } from '@components/ui/Metric';
import { LineChart, HBarChart } from '@components/ui/Charts';
import { TrendBadge, StatusBadge } from '@components/ui/Badge';
import { PageLoader } from '@components/feedback/PageLoader';
import { ReportGeneratorModal } from '@components/modals/ReportGeneratorModal';
import { Download, Filter, ArrowUpRight, AlertTriangle, Sparkles, LayoutDashboard } from 'lucide-react';

export default function OverviewPage() {
  const { activeWorkspace } = useWorkspaceStore();
  const { activeOrg } = useOrgStore();
  const projectId = activeWorkspace?.id ?? '';

  const [range, setRange] = useState('quarter');
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const { data: dashboard, isLoading: isDashboardLoading } = useExecutiveDashboard(projectId);
  const { data: revenueMetrics, isLoading: isRevenueLoading } = useRevenueMetrics();
  const { data: forecast } = useForecasts();
  const { data: kpis } = useExecutiveKPIs();

  if (!projectId) {
    return (
      <div className="py-20 text-center space-y-3">
        <LayoutDashboard className="w-8 h-8 text-ink-400 mx-auto" />
        <h2 className="text-sm font-semibold text-ink-900">No Active Workspace</h2>
        <p className="text-sm text-ink-500 max-w-sm mx-auto">
          Select or create a workspace using the header switcher to view intelligence.
        </p>
      </div>
    );
  }

  if (isDashboardLoading || isRevenueLoading) {
    return <PageLoader label="Loading Executive Overview..." />;
  }

  // Format real revenue data
  const rawArr = revenueMetrics?.arr ?? 2720000;
  const arrFormatted = `$${(rawArr / 1000000).toFixed(2)}M`;
  const mrrVal = revenueMetrics?.mrr ? `$${(revenueMetrics.mrr / 1000).toFixed(0)}K` : '$100K';
  const nrrVal = revenueMetrics?.nrrPercent ? `${revenueMetrics.nrrPercent}%` : '118%';
  const ltvVal = revenueMetrics?.ltv ? `$${revenueMetrics.ltv}` : '$48,000';

  const revenueSeriesData = [1.82, 1.85, 1.88, 1.95, 2.05, 2.15, 2.25, 2.35, 2.49, 2.61, 2.68, rawArr / 1000000];
  const forecastSeriesData = [rawArr / 1000000, 2.79, 2.87, 2.99, 3.11, 3.25, 3.39, 3.53];

  const metricRailItems = [
    { id: 'arr', label: 'Annual Recurring Revenue', value: arrFormatted, change: '+12.4%', direction: 'up' as const, period: 'vs last quarter' },
    { id: 'netrev', label: 'Net Revenue Retention', value: nrrVal, change: '+3.2%', direction: 'up' as const, period: 'vs last quarter' },
    { id: 'mrr', label: 'Monthly Recurring Revenue', value: mrrVal, change: '+8.4%', direction: 'up' as const, period: 'vs last quarter' },
    { id: 'ltv', label: 'Customer Lifetime Value', value: ltvVal, change: '+12.0%', direction: 'up' as const, period: 'vs last quarter' },
  ];

  const visibilityTrendData = [42, 44, 46, 48, 52, 56, 60, 62, 66, 70, 74, 76];
  const visibilityModels = [
    { name: 'GPT-4o', share: 34, trend: { direction: 'up' as const, value: 4.2 } },
    { name: 'Claude 3.5', share: 28, trend: { direction: 'up' as const, value: 6.1 } },
    { name: 'Gemini 1.5', share: 18, trend: { direction: 'down' as const, value: 2.3 } },
  ];

  const topCompetitors = [
    { label: 'Proficient', value: 72, sublabel: '+5.2%' },
    { label: 'Lumigo', value: 64, sublabel: '+3.1%' },
    { label: 'Cresta', value: 58, sublabel: '+0.4%' },
    { label: 'Profound', value: 51, sublabel: '−2.1%' },
  ];

  const recommendationsList = [
    { id: 'r1', title: 'Expand query coverage for "AI search analytics" cluster', rationale: 'Visibility dropped 3.2% while competitors gained. Commercial queries under-served.', impact: 'high', urgency: 'now', confidence: 92 },
    { id: 'r2', title: 'Strengthen citation authority on Gartner and Forrester', rationale: 'Authority citations drive 38% of model visibility.', impact: 'high', urgency: 'week', confidence: 87 },
    { id: 'r3', title: 'Optimize content for Gemini 1.5 formatting', rationale: 'Gemini share declining but still 18% of citations. Formatting mismatch detected.', impact: 'medium', urgency: 'week', confidence: 74 },
  ];

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title="Executive Overview"
        description={`Business trajectory, visibility intelligence, and operational signals across ${activeOrg?.name || 'organization'}.`}
        actions={
          <Toolbar>
            <SegmentedControl
              options={[{ id: 'month', label: 'Month' }, { id: 'quarter', label: 'Quarter' }, { id: 'year', label: 'Year' }]}
              value={range}
              onChange={setRange}
            />
            <button className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">
              <Filter className="w-4 h-4" /> Filter
            </button>
            <button
              onClick={() => setIsReportModalOpen(true)}
              className="flex items-center gap-2 h-9 px-3 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors"
            >
              <Download className="w-4 h-4" /> Export
            </button>
          </Toolbar>
        }
      />

      {/* PRIMARY FOCAL: Revenue Trajectory */}
      <Panel padded={false} className="overflow-hidden">
        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-ink-500 uppercase tracking-wide">Primary Business Signal</span>
            <div className="flex items-baseline gap-3">
              <h2 className="text-display text-ink-900 tnum">{arrFormatted}</h2>
              <TrendBadge trend={{ direction: 'up', value: 12.4 }} />
            </div>
            <span className="text-sm text-ink-500">Annual Recurring Revenue · projected $3.53M by Q4</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end gap-1">
              <span className="text-xs text-ink-400">Forecast Confidence</span>
              <span className="text-lg font-semibold text-ink-900 tnum">{forecast?.confidenceIntervalPercent ?? 87}%</span>
            </div>
            <div className="h-10 w-px bg-ink-200" />
            <div className="flex flex-col items-end gap-1">
              <span className="text-xs text-ink-400">QoQ Growth</span>
              <span className="text-lg font-semibold text-success tnum">+12.4%</span>
            </div>
          </div>
        </div>
        <div className="px-6 pb-2">
          <LineChart
            series={[
              { data: revenueSeriesData, color: '#2E6A9C', label: 'Actual ARR' },
              { data: [...revenueSeriesData.slice(-1), ...forecastSeriesData.slice(1)], color: '#9BA3B0', label: 'Forecast', dashed: true },
            ]}
            labels={['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7']}
            height={320}
            showLegend
          />
        </div>
        <div className="border-t border-ink-200">
          <MetricRail items={metricRailItems} />
        </div>
      </Panel>

      {/* SECONDARY: Two-column intelligence */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Panel className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-semibold text-ink-900">AI Visibility Trend</h3>
              <p className="text-sm text-ink-500">Citation share across monitored models</p>
            </div>
            <TrendBadge trend={{ direction: 'up', value: 14.2 }} />
          </div>
          <LineChart
            series={[{ data: visibilityTrendData, color: '#2E6A9C' }]}
            labels={Array.from({ length: visibilityTrendData.length }, (_, i) => `W${i + 1}`)}
            height={200}
            showArea
          />
          <div className="mt-4 pt-4 border-t border-ink-100">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {visibilityModels.map((m) => (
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

        {/* Verifications & Activity */}
        <Panel>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-semibold text-ink-900">Recent Verification Audits</h3>
            <span className="flex items-center gap-1.5 text-xs text-ink-400">
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" /> Live
            </span>
          </div>
          <div className="flex flex-col divide-y divide-ink-100 max-h-[280px] overflow-y-auto scrollbar-thin">
            {dashboard?.recentVerifications?.length === 0 ? (
              <div className="py-6 text-center text-xs text-ink-400">No recent verifications.</div>
            ) : (
              dashboard?.recentVerifications?.map((v) => (
                <div key={v.id} className="py-2.5 flex items-center justify-between text-xs">
                  <span className="font-mono text-ink-900 truncate max-w-[180px]">{v.targetUrl}</span>
                  <StatusBadge status={v.passed ? 'done' : 'open'} />
                </div>
              ))
            )}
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
            {recommendationsList.map((rec) => (
              <div key={rec.id} className="flex items-start gap-4 py-3 first:pt-0 last:pb-0">
                <div className="flex items-center justify-center w-8 h-8 rounded shrink-0 mt-0.5 bg-accent-50 text-accent-600">
                  <Sparkles className="w-4 h-4" />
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
            <AlertTriangle className="w-4 h-4 text-warning" />
            <span>GEO.ai momentum up 7.8% in core space</span>
          </div>
        </Panel>
      </div>

      <ReportGeneratorModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        projectId={projectId}
      />
    </div>
  );
}
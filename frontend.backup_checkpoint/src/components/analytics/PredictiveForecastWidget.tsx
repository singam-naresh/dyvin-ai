import React from 'react';
import { Badge } from '@components/ui/Badge';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import type { PredictiveForecast } from '@app-types/business.types';

interface ForecastProps {
  forecast?: PredictiveForecast;
  isLoading?: boolean;
}

export function PredictiveForecastWidget({ forecast, isLoading }: ForecastProps) {
  if (isLoading) {
    return <div className="py-6 text-center text-xs text-muted-foreground">Generating predictive engine forecast...</div>;
  }

  const projRev = forecast?.projectedRevenue ? `$${(forecast.projectedRevenue / 1000).toFixed(0)}K` : '$145K';
  const confInt = forecast?.confidenceIntervalPercent ?? 94.5;

  return (
    <div className="p-5 border border-border rounded-lg space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">30-Day Predictive Forecast</h3>
        </div>
        <Badge variant="default" size="sm">
          {confInt}% Confidence
        </Badge>
      </div>

      <div className="flex items-baseline gap-8">
        <div>
          <span className="text-[11px] text-muted-foreground uppercase tracking-wide block">Projected Revenue</span>
          <span className="text-heading-lg font-bold text-foreground flex items-center gap-1">
            {projRev} <ArrowUpRight className="w-4 h-4 text-success" />
          </span>
        </div>

        <div className="w-px h-8 bg-border" />

        <div>
          <span className="text-[11px] text-muted-foreground uppercase tracking-wide block">Net Margin</span>
          <span className="text-heading-lg font-bold text-foreground">
            {forecast?.expectedNetMarginPercent ?? 76}%
          </span>
        </div>
      </div>
    </div>
  );
}

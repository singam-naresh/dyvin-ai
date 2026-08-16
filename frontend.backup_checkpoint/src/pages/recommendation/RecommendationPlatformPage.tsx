import React, { useState } from 'react';
import { useRecommendationList, useImpactROI, useStrategyForecast } from '@hooks/useRecommendationPlatform';
import { RecommendationScoreCard } from '@components/recommendation-intelligence/RecommendationScoreCard';
import { StrategyExecutionRoadmap } from '@components/recommendation-intelligence/StrategyExecutionRoadmap';
import { AiModelRecommendationMatrix } from '@components/recommendation-intelligence/AiModelRecommendationMatrix';
import { RecommendationEvidenceDrawer } from '@components/recommendation-intelligence/RecommendationEvidenceDrawer';
import { PageLoader } from '@components/feedback/PageLoader';
import { Badge } from '@components/ui/Badge';
import { Button } from '@components/ui/Button';
import { FileText, Zap } from 'lucide-react';
import type { StrategyRecommendationItem } from '@app-types/recommendation-platform.types';

export default function RecommendationPlatformPage() {
  const [selectedRecId, setSelectedRecId] = useState<string | null>(null);
  const [selectedRecTitle, setSelectedRecTitle] = useState<string>('');
  const [isEvidenceOpen, setIsEvidenceOpen] = useState(false);

  const { data: recommendations = [], isLoading } = useRecommendationList();
  const { data: roiData } = useImpactROI('strategy-default');
  const { data: forecastData } = useStrategyForecast('strategy-default');

  const DEFAULT_RECOMMENDATIONS: StrategyRecommendationItem[] = [
    {
      id: 'rec-1',
      title: 'Embed Schema.org Organization & SoftwareApplication JSON-LD',
      category: 'SCHEMA',
      priority: 'CRITICAL',
      estimatedImpactScore: 95,
      confidenceScore: 98,
      description: 'Increases ChatGPT & Perplexity brand entity recognition accuracy.',
      status: 'PROPOSED',
      createdAt: new Date().toISOString(),
    },
    {
      id: 'rec-2',
      title: 'Publish High-Authority Wikidata & Wikipedia Knowledge Graph Entries',
      category: 'AUTHORITY',
      priority: 'HIGH',
      estimatedImpactScore: 89,
      confidenceScore: 94,
      description: 'Establishes persistent Knowledge Graph entity relations for Gemini & Claude.',
      status: 'PROPOSED',
      createdAt: new Date().toISOString(),
    },
  ];

  const displayRecommendations = recommendations.length > 0 ? recommendations : DEFAULT_RECOMMENDATIONS;

  const handleOpenEvidence = (rec: StrategyRecommendationItem) => {
    setSelectedRecId(rec.id);
    setSelectedRecTitle(rec.title);
    setIsEvidenceOpen(true);
  };

  if (isLoading) {
    return <PageLoader message="Loading Recommendations..." />;
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-heading-xl font-bold text-foreground tracking-tight">
          Recommendations
        </h1>
        <p className="text-body-sm text-muted-foreground mt-0.5">
          Prioritized AI visibility actions, execution roadmaps, and ROI forecasts.
        </p>
      </div>

      {/* Strategy ROI Summary */}
      <RecommendationScoreCard roiData={roiData} forecastData={forecastData} />

      {/* DOMINANT: Priority Queue Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-heading-xs font-semibold text-foreground">
            Active Recommendations ({displayRecommendations.length})
          </h2>
        </div>

        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">Priority</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">Recommendation</th>
                <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">Category</th>
                <th className="text-right px-4 py-2.5 text-xs font-medium text-muted-foreground">Impact</th>
                <th className="text-right px-4 py-2.5 text-xs font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {displayRecommendations.map((rec) => (
                <tr key={rec.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-4 py-3">
                    <Badge variant={rec.priority === 'CRITICAL' ? 'danger' : rec.priority === 'HIGH' ? 'warning' : 'secondary'} size="sm">
                      {rec.priority}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-semibold text-foreground block">{rec.title}</span>
                    <span className="text-xs text-muted-foreground">{rec.description}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs font-mono text-muted-foreground">{rec.category}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className="font-mono font-bold text-primary">+{rec.estimatedImpactScore}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        size="xs"
                        variant="ghost"
                        onClick={() => handleOpenEvidence(rec)}
                        leftIcon={<FileText className="w-3 h-3" />}
                      >
                        Evidence
                      </Button>
                      <Button size="xs" leftIcon={<Zap className="w-3 h-3" />}>
                        Fix
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Execution Roadmap */}
      <StrategyExecutionRoadmap />

      {/* Cross-Model Matrix */}
      <AiModelRecommendationMatrix />

      {/* Evidence Drawer */}
      <RecommendationEvidenceDrawer
        isOpen={isEvidenceOpen}
        onClose={() => setIsEvidenceOpen(false)}
        recommendationId={selectedRecId}
        recommendationTitle={selectedRecTitle}
      />
    </div>
  );
}

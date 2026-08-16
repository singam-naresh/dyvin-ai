import { useState } from 'react';
import { AppProvider } from '@/lib/app-context';
import { AppShell } from '@/shell/AppShell';
import { DashboardPage } from '@/pages/DashboardPage';
import { AISearchPage } from '@/pages/AISearchPage';
import { CompetitorsPage } from '@/pages/CompetitorsPage';
import { RecommendationsPage } from '@/pages/RecommendationsPage';
import { ReportsPage } from '@/pages/ReportsPage';
import { WorkflowStudioPage } from '@/pages/WorkflowStudioPage';
import { AIWorkforcePage } from '@/pages/AIWorkforcePage';
import { GovernancePage } from '@/pages/GovernancePage';
import { SecurityPage } from '@/pages/SecurityPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { PlaceholderPage } from '@/pages/PlaceholderPage';
import { navGroups } from '@/lib/navigation';

const pageMeta: Record<string, { title: string; description: string; icon: string }> = {};
for (const g of navGroups) {
  for (const item of g.items) {
    pageMeta[item.id] = { title: item.label, description: '', icon: item.icon };
  }
}

const descriptions: Record<string, string> = {
  'business-intelligence': 'Business intelligence — financial signals, forecasts, and KPI movement.',
  'customer-intelligence': 'Customer intelligence — accounts, engagement, and relationship signals.',
  'global-intelligence': 'Global intelligence — market trends, macro signals, and regional analysis.',
  'app-builder': 'Build custom applications on the Dyvin AI platform.',
  'marketplace': 'Discover and install integrations, templates, and agents.',
  'runtime': 'Runtime observability — execution health, latency, and throughput.',
  'integrations': 'Connect external systems, data sources, and APIs.',
  'organizations': 'Manage organizations, members, and permissions.',
  'workspaces': 'Manage workspaces, data isolation, and configuration.',
  'developer': 'API keys, webhooks, and developer resources.',
};

function App() {
  const [route, setRoute] = useState('overview');

  const renderPage = () => {
    switch (route) {
      case 'overview': return <DashboardPage />;
      case 'ai-search': return <AISearchPage />;
      case 'competitors': return <CompetitorsPage />;
      case 'recommendations': return <RecommendationsPage />;
      case 'reports': return <ReportsPage />;
      case 'workflow-studio': return <WorkflowStudioPage />;
      case 'ai-workforce': return <AIWorkforcePage />;
      case 'governance': return <GovernancePage />;
      case 'security': return <SecurityPage />;
      case 'settings': return <SettingsPage />;
      default: {
        const meta = pageMeta[route];
        if (meta) {
          return <PlaceholderPage title={meta.title} description={descriptions[route] ?? ''} icon={meta.icon} />;
        }
        return <DashboardPage />;
      }
    }
  };

  return (
    <AppProvider>
      <AppShell activeRoute={route} onNavigate={setRoute}>
        {renderPage()}
      </AppShell>
    </AppProvider>
  );
}

export default App;

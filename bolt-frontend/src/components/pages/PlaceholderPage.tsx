import { type LucideIcon } from 'lucide-react';
import { PageHeader, Panel } from '@/ui/Layout';
import { EmptyState } from '@/ui/Feedback';
import { iconMap } from '@/lib/navigation';

export function PlaceholderPage({ title, description, icon }: { title: string; description: string; icon: string }) {
  const Icon: LucideIcon = iconMap[icon] ?? iconMap.LayoutDashboard;
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title={title} description={description} />
      <Panel>
        <EmptyState
          icon={<Icon className="w-6 h-6" />}
          title={`${title} is being prepared`}
          description="This module is part of the Dyvin AI platform and will be available soon. The design system, navigation, and data layer are fully in place."
        />
      </Panel>
    </div>
  );
}

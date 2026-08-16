import {
  LayoutDashboard,
  Search,
  Users,
  Bot,
  Workflow,
  ShieldCheck,
  ShieldAlert,
  FileText,
  Lightbulb,
  Building2,
  Settings,
  Boxes,
  Globe,
  Cpu,
  GitBranch,
  Plug,
  type LucideIcon,
} from 'lucide-react';
import type { NavGroup } from '../types/bolt';

export const navGroups: NavGroup[] = [
  {
    id: 'platform',
    label: 'Platform',
    items: [
      { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
      { id: 'ai-search', label: 'AI Search', icon: 'Search' },
      { id: 'business-intelligence', label: 'Business Intelligence', icon: 'Boxes' },
      { id: 'ai-workforce', label: 'AI Workforce', icon: 'Bot' },
    ],
  },
  {
    id: 'intelligence',
    label: 'Intelligence',
    items: [
      { id: 'customer-intelligence', label: 'Customer Intelligence', icon: 'Users' },
      { id: 'global-intelligence', label: 'Global Intelligence', icon: 'Globe' },
      { id: 'competitors', label: 'Competitors', icon: 'GitBranch' },
      { id: 'recommendations', label: 'Recommendations', icon: 'Lightbulb', badge: '4' },
      { id: 'reports', label: 'Reports', icon: 'FileText' },
    ],
  },
  {
    id: 'build',
    label: 'Build',
    items: [
      { id: 'workflow-studio', label: 'Workflow Studio', icon: 'Workflow' },
      { id: 'app-builder', label: 'App Builder', icon: 'Cpu' },
      { id: 'marketplace', label: 'Marketplace', icon: 'Boxes' },
    ],
  },
  {
    id: 'governance',
    label: 'Governance',
    items: [
      { id: 'governance', label: 'Governance', icon: 'ShieldCheck' },
      { id: 'security', label: 'Security', icon: 'ShieldAlert', badge: '2' },
      { id: 'runtime', label: 'Runtime / Observability', icon: 'Cpu' },
      { id: 'integrations', label: 'Integrations', icon: 'Plug' },
    ],
  },
  {
    id: 'management',
    label: 'Management',
    items: [
      { id: 'organizations', label: 'Organizations', icon: 'Building2' },
      { id: 'workspaces', label: 'Workspaces', icon: 'Boxes' },
      { id: 'settings', label: 'Settings', icon: 'Settings' },
      { id: 'developer', label: 'Developer', icon: 'Cpu' },
    ],
  },
];

export const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  Search,
  Users,
  Bot,
  Workflow,
  ShieldCheck,
  ShieldAlert,
  FileText,
  Lightbulb,
  Building2,
  Settings,
  Boxes,
  Globe,
  Cpu,
  GitBranch,
  Plug,
};

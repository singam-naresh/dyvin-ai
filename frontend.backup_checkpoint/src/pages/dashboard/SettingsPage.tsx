import React, { useState } from 'react';
import { User, Building2, Bell, KeyRound, Palette, Globe, Check } from 'lucide-react';
import { PageHeader, Panel, Section } from '@components/ui/Layout';
import { useOrgStore } from '@stores/orgStore';
import { useWorkspaceStore } from '@stores/workspaceStore';
import { useAuthStore } from '@stores/authStore';
import { useThemeStore } from '@stores/themeStore';
import { cn } from '@lib/utils';

const settingsNav = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'organization', label: 'Organization', icon: Building2 },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security & Access', icon: KeyRound },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'workspace', label: 'Workspace', icon: Globe },
];

export default function SettingsPage() {
  const [active, setActive] = useState('profile');
  const [saved, setSaved] = useState(false);

  const { activeOrg } = useOrgStore();
  const { activeWorkspace } = useWorkspaceStore();
  const { user } = useAuthStore();
  const { theme, setTheme } = useThemeStore();

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const userName = user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : 'C. Mendez';
  const userEmail = user?.email || 'c.mendez@dyvin.ai';

  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Settings" description="Manage your account, organization, and workspace configuration." />

      <div className="flex gap-8">
        <nav className="w-56 shrink-0 hidden md:block">
          <div className="flex flex-col gap-0.5 sticky top-0">
            {settingsNav.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActive(item.id)}
                  className={cn(
                    'flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors text-left',
                    active === item.id ? 'bg-ink-900 text-white' : 'text-ink-600 hover:bg-ink-100'
                  )}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="flex-1 min-w-0">
          {active === 'profile' && (
            <Panel>
              <Section title="Profile" description="Your personal account information">
                <div className="flex flex-col gap-5 max-w-lg">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-16 h-16 rounded bg-accent-100 text-accent-700 text-xl font-semibold">
                      {userName.slice(0, 2).toUpperCase()}
                    </div>
                    <button className="px-3 py-1.5 text-sm font-medium text-ink-700 border border-ink-200 rounded-md hover:bg-ink-50 transition-colors">
                      Change Avatar
                    </button>
                  </div>
                  <Field label="Full Name" value={userName} />
                  <Field label="Email" value={userEmail} />
                  <Field label="Role" value="Admin" disabled />
                  <div className="flex items-center gap-2 pt-2">
                    <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">
                      {saved ? <><Check className="w-4 h-4" /> Saved</> : 'Save Changes'}
                    </button>
                  </div>
                </div>
              </Section>
            </Panel>
          )}

          {active === 'organization' && (
            <Panel>
              <Section title="Organization" description="Organization and workspace context">
                <div className="flex flex-col gap-5 max-w-lg">
                  <Field label="Organization Name" value={activeOrg?.name || 'Dyvin AI'} />
                  <Field label="Workspace" value={activeWorkspace?.name || 'Production Workspace'} />
                  <Field label="Plan" value="Enterprise" disabled />
                  <Field label="Region" value="US-East" />
                  <div className="flex items-center gap-2 pt-2">
                    <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">
                      {saved ? <><Check className="w-4 h-4" /> Saved</> : 'Save Changes'}
                    </button>
                  </div>
                </div>
              </Section>
            </Panel>
          )}

          {active === 'notifications' && (
            <Panel>
              <Section title="Notifications" description="Choose what you want to be notified about">
                <div className="flex flex-col gap-1 max-w-lg">
                  {[
                    { label: 'Security alerts', desc: 'Critical and high severity events', on: true },
                    { label: 'Recommendations', desc: 'New high-impact recommendations', on: true },
                    { label: 'Competitor movement', desc: 'Significant visibility changes', on: true },
                    { label: 'Report ready', desc: 'When a report finishes generating', on: false },
                    { label: 'Workflow failures', desc: 'When a workflow execution fails', on: true },
                  ].map((item) => (
                    <Toggle key={item.label} label={item.label} desc={item.desc} defaultOn={item.on} />
                  ))}
                </div>
              </Section>
            </Panel>
          )}

          {active === 'security' && (
            <Panel>
              <Section title="Security & Access" description="Authentication and access control">
                <div className="flex flex-col gap-5 max-w-lg">
                  <div className="flex items-center justify-between p-4 bg-ink-50 border border-ink-200 rounded-md">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium text-ink-900">Two-Factor Authentication</span>
                      <span className="text-xs text-ink-500">Enabled via authenticator app</span>
                    </div>
                    <span className="flex items-center gap-1.5 text-sm text-success font-medium">
                      <Check className="w-4 h-4" /> Active
                    </span>
                  </div>
                  <Field label="Password" value="••••••••••••" type="password" />
                  <Field label="API Key" value="dyvin_sk_••••••••" type="password" />
                  <div className="flex items-center gap-2 pt-2">
                    <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">
                      {saved ? <><Check className="w-4 h-4" /> Saved</> : 'Update Settings'}
                    </button>
                  </div>
                </div>
              </Section>
            </Panel>
          )}

          {active === 'appearance' && (
            <Panel>
              <Section title="Appearance" description="Customize the look of your workspace">
                <div className="flex flex-col gap-5 max-w-lg">
                  <div className="flex flex-col gap-2">
                    <span className="text-sm font-medium text-ink-900">Theme</span>
                    <div className="flex items-center gap-3">
                      {(['light', 'dark', 'system'] as const).map((t) => (
                        <button
                          key={t}
                          onClick={() => setTheme(t)}
                          className={cn(
                            'flex items-center justify-center px-4 py-3 rounded-md border text-sm font-medium capitalize transition-colors',
                            theme === t ? 'border-accent-500 bg-accent-50 text-accent-700' : 'border-ink-200 text-ink-600 hover:bg-ink-50'
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </Section>
            </Panel>
          )}

          {active === 'workspace' && (
            <Panel>
              <Section title="Workspace" description="Workspace configuration and data retention">
                <div className="flex flex-col gap-5 max-w-lg">
                  <Field label="Workspace Name" value={activeWorkspace?.name || 'Production Workspace'} />
                  <Field label="Data Retention" value="90 days" />
                  <Field label="Default Model" value="GPT-4o" />
                  <Field label="Scan Frequency" value="Weekly" />
                  <div className="flex items-center gap-2 pt-2">
                    <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-ink-900 rounded-md hover:bg-ink-800 transition-colors">
                      {saved ? <><Check className="w-4 h-4" /> Saved</> : 'Save Changes'}
                    </button>
                  </div>
                </div>
              </Section>
            </Panel>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, disabled, type = 'text' }: { label: string; value: string; disabled?: boolean; type?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-ink-700">{label}</label>
      <input
        type={type}
        defaultValue={value}
        disabled={disabled}
        className="h-9 px-3 text-sm text-ink-900 bg-white border border-ink-200 rounded-md disabled:bg-ink-50 disabled:text-ink-500 focus:border-accent-500 transition-colors"
      />
    </div>
  );
}

function Toggle({ label, desc, defaultOn }: { label: string; desc: string; defaultOn: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between py-3 border-b border-ink-100 last:border-0">
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-medium text-ink-900">{label}</span>
        <span className="text-xs text-ink-500">{desc}</span>
      </div>
      <button
        onClick={() => setOn(!on)}
        className={cn('relative w-10 h-6 rounded-full transition-colors', on ? 'bg-accent-600' : 'bg-ink-200')}
        role="switch"
        aria-checked={on}
      >
        <span className={cn('absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-panel transition-transform', on && 'translate-x-4')} />
      </button>
    </div>
  );
}
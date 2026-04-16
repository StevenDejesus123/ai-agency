import { useState } from 'react';
import {
  Settings,
  Check,
  X,
  ExternalLink,
  Calendar,
  Mail,
  MessageSquare,
  GitBranch,
  Trello,
  FileText,
  Video,
  Database,
  Cloud,
  Zap,
  ChevronRight,
  Link as LinkIcon,
  Shield,
  Clock
} from 'lucide-react';

type IntegrationStatus = 'connected' | 'disconnected' | 'error';

interface Integration {
  id: string;
  name: string;
  category: string;
  description: string;
  status: IntegrationStatus;
  icon: any;
  color: string;
  lastSync?: string;
  dataSynced?: string[];
  usedBy?: string[];
}

const mockIntegrations: Integration[] = [
  {
    id: 'office365',
    name: 'Microsoft 365',
    category: 'Productivity',
    description: 'Sync emails, calendar events, and documents with Office 365',
    status: 'connected',
    icon: Mail,
    color: 'from-blue-500 to-blue-600',
    lastSync: '2 minutes ago',
    dataSynced: ['Emails', 'Calendar Events', 'OneDrive Files', 'Contacts'],
    usedBy: ['Business Architect', 'Meeting Coordinator', 'Project Manager AI']
  },
  {
    id: 'outlook',
    name: 'Outlook',
    category: 'Communication',
    description: 'Connect Outlook for email integration and calendar sync',
    status: 'connected',
    icon: Mail,
    color: 'from-blue-600 to-cyan-600',
    lastSync: '5 minutes ago',
    dataSynced: ['Emails', 'Calendar', 'Tasks'],
    usedBy: ['Meeting Coordinator', 'Intake Analyst']
  },
  {
    id: 'jira',
    name: 'Jira',
    category: 'Project Management',
    description: 'Sync tasks, sprints, and project data with Jira',
    status: 'connected',
    icon: Trello,
    color: 'from-blue-500 to-blue-700',
    lastSync: '1 hour ago',
    dataSynced: ['Issues', 'Sprints', 'Projects', 'Comments'],
    usedBy: ['Project Manager AI', 'Technical Designer', 'Scrum Master AI']
  },
  {
    id: 'slack',
    name: 'Slack',
    category: 'Communication',
    description: 'Send notifications and updates to Slack channels',
    status: 'connected',
    icon: MessageSquare,
    color: 'from-purple-500 to-pink-500',
    lastSync: '10 minutes ago',
    dataSynced: ['Messages', 'Channels', 'Users', 'Files'],
    usedBy: ['All AI Agents']
  },
  {
    id: 'teams',
    name: 'Microsoft Teams',
    category: 'Communication',
    description: 'Integrate with Teams for meetings and chat',
    status: 'connected',
    icon: Video,
    color: 'from-indigo-500 to-purple-600',
    lastSync: '15 minutes ago',
    dataSynced: ['Chat Messages', 'Meeting Recordings', 'Channel Posts'],
    usedBy: ['Meeting Coordinator', 'All AI Agents']
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Development',
    description: 'Connect repositories, issues, and pull requests',
    status: 'connected',
    icon: GitBranch,
    color: 'from-gray-700 to-gray-900',
    lastSync: '30 minutes ago',
    dataSynced: ['Repositories', 'Pull Requests', 'Issues', 'Commits'],
    usedBy: ['Technical Designer', 'Code Reviewer AI']
  },
  {
    id: 'otter',
    name: 'Otter.ai',
    category: 'Productivity',
    description: 'Automatic meeting transcription and notes',
    status: 'connected',
    icon: FileText,
    color: 'from-cyan-500 to-teal-600',
    lastSync: '45 minutes ago',
    dataSynced: ['Transcripts', 'Meeting Notes', 'Action Items'],
    usedBy: ['Meeting Coordinator', 'Business Architect']
  },
  {
    id: 'google-calendar',
    name: 'Google Calendar',
    category: 'Productivity',
    description: 'Sync calendar events and scheduling',
    status: 'disconnected',
    icon: Calendar,
    color: 'from-blue-400 to-blue-600'
  },
  {
    id: 'asana',
    name: 'Asana',
    category: 'Project Management',
    description: 'Sync tasks and project workflows with Asana',
    status: 'disconnected',
    icon: Trello,
    color: 'from-pink-500 to-rose-600'
  },
  {
    id: 'notion',
    name: 'Notion',
    category: 'Productivity',
    description: 'Sync documents, databases, and workspace data',
    status: 'disconnected',
    icon: FileText,
    color: 'from-gray-600 to-gray-800'
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    category: 'CRM',
    description: 'Connect customer data and sales pipeline',
    status: 'disconnected',
    icon: Database,
    color: 'from-blue-500 to-cyan-600'
  },
  {
    id: 'dropbox',
    name: 'Dropbox',
    category: 'Storage',
    description: 'Access and sync files from Dropbox',
    status: 'error',
    icon: Cloud,
    color: 'from-blue-600 to-blue-700',
    lastSync: '2 days ago',
    dataSynced: ['Files', 'Folders']
  },
  {
    id: 'zoom',
    name: 'Zoom',
    category: 'Communication',
    description: 'Schedule and record Zoom meetings',
    status: 'disconnected',
    icon: Video,
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 'zapier',
    name: 'Zapier',
    category: 'Automation',
    description: 'Create automated workflows across apps',
    status: 'disconnected',
    icon: Zap,
    color: 'from-orange-500 to-orange-600'
  }
];

const categories = ['All', 'Productivity', 'Communication', 'Project Management', 'Development', 'CRM', 'Storage', 'Automation'];

export function Integrations() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);

  const filteredIntegrations = selectedCategory === 'All'
    ? mockIntegrations
    : mockIntegrations.filter(i => i.category === selectedCategory);

  const connectedCount = mockIntegrations.filter(i => i.status === 'connected').length;
  const errorCount = mockIntegrations.filter(i => i.status === 'error').length;

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Integrations</h1>
          <p className="text-muted-foreground">
            Connect AI Agency with your favorite tools and services
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="glass-card rounded-xl px-4 py-3 border border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
              <span className="text-sm font-medium">{connectedCount} Connected</span>
            </div>
          </div>
          {errorCount > 0 && (
            <div className="glass-card rounded-xl px-4 py-3 border border-red-500/30">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                <span className="text-sm font-medium text-red-400">{errorCount} Error</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-400'
                : 'bg-white/5 text-muted-foreground hover:text-foreground hover:bg-white/10'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIntegrations.map(integration => (
          <IntegrationCard
            key={integration.id}
            integration={integration}
            onClick={() => setSelectedIntegration(integration)}
          />
        ))}
      </div>

      {/* Detail Panel */}
      {selectedIntegration && (
        <IntegrationDetailPanel
          integration={selectedIntegration}
          onClose={() => setSelectedIntegration(null)}
        />
      )}
    </div>
  );
}

function IntegrationCard({ integration, onClick }: { integration: Integration; onClick: () => void }) {
  const Icon = integration.icon;

  const statusConfig = {
    connected: {
      badge: 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400',
      icon: <Check className="w-3 h-3" />
    },
    disconnected: {
      badge: 'bg-muted-foreground/20 border-muted-foreground/30 text-muted-foreground',
      icon: <X className="w-3 h-3" />
    },
    error: {
      badge: 'bg-red-500/20 border-red-500/30 text-red-400',
      icon: <X className="w-3 h-3" />
    }
  };

  const config = statusConfig[integration.status];

  return (
    <button
      onClick={onClick}
      className="glass-card rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all text-left group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${integration.color} flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${config.badge}`}>
          {config.icon}
          {integration.status.charAt(0).toUpperCase() + integration.status.slice(1)}
        </div>
      </div>

      <h3 className="text-lg font-bold mb-2 group-hover:text-cyan-400 transition-colors">
        {integration.name}
      </h3>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {integration.description}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{integration.category}</span>
        {integration.lastSync && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            {integration.lastSync}
          </div>
        )}
      </div>
    </button>
  );
}

function IntegrationDetailPanel({ integration, onClose }: { integration: Integration; onClose: () => void }) {
  const Icon = integration.icon;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
      <div className="glass-card rounded-2xl border border-white/10 w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 glass-panel border-b border-white/10 p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${integration.color} flex items-center justify-center flex-shrink-0`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-1">{integration.name}</h2>
                <p className="text-sm text-muted-foreground">{integration.description}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Status Section */}
          <div className="glass-card rounded-xl p-4 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Connection Status</h3>
              {integration.status === 'connected' ? (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-sm font-medium">
                  <Check className="w-4 h-4" />
                  Connected
                </div>
              ) : integration.status === 'error' ? (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 text-sm font-medium">
                  <X className="w-4 h-4" />
                  Connection Error
                </div>
              ) : (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted-foreground/20 border border-muted-foreground/30 text-muted-foreground text-sm font-medium">
                  Not Connected
                </div>
              )}
            </div>

            {integration.lastSync && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                Last synced {integration.lastSync}
              </div>
            )}
          </div>

          {/* Data Synced */}
          {integration.dataSynced && integration.dataSynced.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3">Data Being Synced</h3>
              <div className="grid grid-cols-2 gap-3">
                {integration.dataSynced.map((data, idx) => (
                  <div key={idx} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                    <Check className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm">{data}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Used By */}
          {integration.usedBy && integration.usedBy.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3">Used by AI Agents</h3>
              <div className="space-y-2">
                {integration.usedBy.map((agent, idx) => (
                  <div key={idx} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
                      <Settings className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm">{agent}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Permissions */}
          <div>
            <h3 className="font-semibold mb-3">Permissions</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span className="text-muted-foreground">Read access to your data</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span className="text-muted-foreground">Write access for updates</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Shield className="w-4 h-4 text-amber-400" />
                <span className="text-muted-foreground">OAuth 2.0 secure connection</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-white/10">
            {integration.status === 'connected' ? (
              <>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                  <Settings className="w-4 h-4" />
                  Configure
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500/30 transition-colors">
                  <LinkIcon className="w-4 h-4" />
                  Disconnect
                </button>
              </>
            ) : (
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
                <LinkIcon className="w-4 h-4" />
                Connect {integration.name}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

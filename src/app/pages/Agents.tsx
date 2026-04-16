import { useState } from 'react';
import { Bot, Activity, CheckCircle, Clock, Users, Zap, Settings, Plus, X, ChevronDown, Power, Edit2, Copy, Trash2, ExternalLink } from 'lucide-react';

const mockAgents = [
  {
    id: 1,
    name: 'Intake Analyst',
    department: 'Operations',
    status: 'active',
    tasks: 12,
    confidence: 94,
    specialty: 'Requirements extraction, source analysis, stakeholder identification',
    llm: 'GPT-4 Turbo',
    temperature: 0.3,
    maxTokens: 4000,
    systemPrompt: 'You are an expert requirements analyst specializing in extracting structured requirements from unstructured sources like meeting transcripts, chat logs, and email threads.',
    tools: ['Document Parser', 'Entity Extractor', 'Stakeholder Mapper'],
    integrations: ['SharePoint', 'Slack', 'Email'],
    utilization: 82,
    avgResponseTime: '45s',
    enabled: true
  },
  {
    id: 2,
    name: 'Meeting Coordinator',
    department: 'Operations',
    status: 'active',
    tasks: 5,
    confidence: 88,
    specialty: 'Meeting scheduling, agenda generation, participant coordination',
    llm: 'Claude Sonnet 4',
    temperature: 0.5,
    maxTokens: 2000,
    systemPrompt: 'You coordinate meetings by analyzing requirements, proposing optimal times, generating agendas, and managing participant invitations.',
    tools: ['Calendar API', 'Otter.ai Integration', 'Agenda Generator'],
    integrations: ['Google Calendar', 'Microsoft Teams', 'Otter.ai', 'Zoom'],
    utilization: 45,
    avgResponseTime: '28s',
    enabled: true
  },
  {
    id: 3,
    name: 'Business Architect',
    department: 'Strategy',
    status: 'active',
    tasks: 8,
    confidence: 91,
    specialty: 'Process design, roadmap planning, ROI modeling',
    llm: 'GPT-4 Turbo',
    temperature: 0.4,
    maxTokens: 8000,
    systemPrompt: 'You are a strategic business architect who designs processes, creates roadmaps, and builds financial models to demonstrate business value.',
    tools: ['Process Modeler', 'ROI Calculator', 'Financial Analyzer'],
    integrations: ['Excel', 'PowerBI', 'SAP'],
    utilization: 68,
    avgResponseTime: '1m 12s',
    enabled: true
  },
  {
    id: 4,
    name: 'Technical Designer',
    department: 'Engineering',
    status: 'active',
    tasks: 15,
    confidence: 89,
    specialty: 'System architecture, component specification, integration design',
    llm: 'Claude Opus 4',
    temperature: 0.2,
    maxTokens: 16000,
    systemPrompt: 'You design technical architectures for complex systems, specify components, and plan integrations with deep understanding of software engineering principles.',
    tools: ['Architecture Diagrammer', 'Code Generator', 'API Designer'],
    integrations: ['GitHub', 'Jira', 'Confluence'],
    utilization: 91,
    avgResponseTime: '2m 5s',
    enabled: true
  },
  {
    id: 5,
    name: 'Reviewer',
    department: 'Quality',
    status: 'active',
    tasks: 18,
    confidence: 96,
    specialty: 'Consistency validation, traceability checking, gap analysis',
    llm: 'GPT-4 Turbo',
    temperature: 0.1,
    maxTokens: 4000,
    systemPrompt: 'You perform rigorous quality reviews, checking for consistency, completeness, and traceability across all project artifacts.',
    tools: ['Consistency Checker', 'Traceability Matrix', 'Gap Analyzer'],
    integrations: ['Quality Management System', 'Document Control'],
    utilization: 95,
    avgResponseTime: '55s',
    enabled: true
  },
  {
    id: 6,
    name: 'Finance Analyst',
    department: 'Finance',
    status: 'idle',
    tasks: 3,
    confidence: 92,
    specialty: 'Cost analysis, ROI calculation, scenario modeling',
    llm: 'GPT-4 Turbo',
    temperature: 0.3,
    maxTokens: 4000,
    systemPrompt: 'You analyze financial data, calculate ROI, and build scenario models to support business decision-making.',
    tools: ['Cost Analyzer', 'ROI Calculator', 'Scenario Modeler'],
    integrations: ['SAP', 'Excel', 'PowerBI'],
    utilization: 32,
    avgResponseTime: '38s',
    enabled: true
  },
  {
    id: 7,
    name: 'Project Manager AI',
    department: 'Operations',
    status: 'active',
    tasks: 11,
    confidence: 90,
    specialty: 'Scrum management, task prioritization, team coordination, sprint planning',
    llm: 'Claude Sonnet 4',
    temperature: 0.4,
    maxTokens: 4000,
    systemPrompt: 'You are an expert project manager who coordinates teams, manages sprints, prioritizes tasks, tracks progress, and ensures successful project delivery using agile methodologies.',
    tools: ['Sprint Planner', 'Task Prioritizer', 'Progress Tracker', 'Risk Monitor', 'Board Manager'],
    integrations: ['Jira', 'Asana', 'Slack', 'Google Calendar', 'Microsoft Teams'],
    utilization: 78,
    avgResponseTime: '42s',
    enabled: true
  }
];

const availableAgents = [
  {
    name: 'Scrum Master AI',
    department: 'Operations',
    description: 'Manages agile ceremonies, removes blockers, facilitates team collaboration',
    recommendedLLM: 'Claude Sonnet 4',
    capabilities: ['Sprint planning', 'Daily standups', 'Retrospectives', 'Blocker removal']
  },
  {
    name: 'Risk Analyst',
    department: 'Compliance',
    description: 'Identifies and assesses project risks, proposes mitigation strategies',
    recommendedLLM: 'GPT-4 Turbo',
    capabilities: ['Risk assessment', 'Mitigation planning', 'Compliance checking']
  },
  {
    name: 'Data Analyst',
    department: 'Analytics',
    description: 'Analyzes data patterns, generates insights, creates visualizations',
    recommendedLLM: 'Claude Sonnet 4',
    capabilities: ['Data analysis', 'Visualization', 'Pattern recognition']
  },
  {
    name: 'Customer Success Agent',
    department: 'Support',
    description: 'Handles customer inquiries, tracks satisfaction, manages feedback',
    recommendedLLM: 'GPT-4 Turbo',
    capabilities: ['Customer support', 'Feedback analysis', 'Escalation management']
  },
  {
    name: 'Content Writer',
    department: 'Marketing',
    description: 'Creates documentation, writes reports, generates marketing content',
    recommendedLLM: 'Claude Opus 4',
    capabilities: ['Technical writing', 'Content creation', 'Report generation']
  }
];

export function Agents() {
  const [selectedAgent, setSelectedAgent] = useState<any>(null);
  const [showConfig, setShowConfig] = useState(false);
  const [showAddAgent, setShowAddAgent] = useState(false);

  const handleConfigureAgent = (agent: any) => {
    setSelectedAgent(agent);
    setShowConfig(true);
  };

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">AI Team Management</h1>
          <p className="text-muted-foreground">Configure and manage your AI workforce</p>
        </div>
        <button
          onClick={() => setShowAddAgent(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          <Plus className="w-4 h-4" />
          Add AI Agent
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Active Agents" value={mockAgents.filter(a => a.enabled).length.toString()} color="cyan" />
        <StatCard label="Avg Utilization" value="71%" color="purple" />
        <StatCard label="Total Tasks" value="72" color="emerald" />
        <StatCard label="Avg Confidence" value="91%" color="amber" />
      </div>

      <div className="glass-card rounded-2xl border border-white/10">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-lg font-bold">Your AI Agents</h2>
        </div>

        <div className="divide-y divide-white/10">
          {mockAgents.map((agent) => (
            <AgentRow
              key={agent.id}
              agent={agent}
              onConfigure={() => handleConfigureAgent(agent)}
            />
          ))}
        </div>
      </div>

      {showConfig && selectedAgent && (
        <AgentConfigPanel
          agent={selectedAgent}
          onClose={() => setShowConfig(false)}
          onSave={(updated) => {
            console.log('Saving agent config:', updated);
            setShowConfig(false);
          }}
        />
      )}

      {showAddAgent && (
        <AddAgentPanel
          availableAgents={availableAgents}
          onClose={() => setShowAddAgent(false)}
          onAdd={(agent) => {
            console.log('Adding agent:', agent);
            setShowAddAgent(false);
          }}
        />
      )}
    </div>
  );
}

function StatCard({ label, value, color }: any) {
  const colors = {
    cyan: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 text-cyan-400',
    purple: 'from-purple-500/20 to-purple-500/5 border-purple-500/30 text-purple-400',
    emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-400',
    amber: 'from-amber-500/20 to-amber-500/5 border-amber-500/30 text-amber-400',
  };

  return (
    <div className={`glass-card rounded-xl p-4 border bg-gradient-to-br ${colors[color as keyof typeof colors]}`}>
      <p className="text-sm text-muted-foreground mb-1">{label}</p>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}

function AgentRow({ agent, onConfigure }: any) {
  const statusConfig = {
    active: { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
    idle: { color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
  };

  const config = statusConfig[agent.status as keyof typeof statusConfig];

  return (
    <div className="p-6 hover:bg-white/5 transition-all">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center flex-shrink-0">
            <Bot className="w-6 h-6 text-cyan-400" />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-sm font-bold">{agent.name}</h3>
              <span className={`px-2 py-0.5 rounded-full ${config.bg} border ${config.border} ${config.color} text-xs`}>
                {agent.status}
              </span>
              <span className="text-xs text-muted-foreground">• {agent.department}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-2">{agent.specialty}</p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span>🤖 {agent.llm}</span>
              <span>• {agent.tasks} tasks</span>
              <span>• {agent.utilization}% utilized</span>
              <span>• {agent.confidence}% confidence</span>
              <span>• {agent.avgResponseTime} avg response</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onConfigure}
            className="px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm hover:bg-white/10 transition-all flex items-center gap-2"
          >
            <Settings className="w-4 h-4" />
            Configure
          </button>
          <button className={`p-2 rounded-lg transition-all ${
            agent.enabled
              ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/30'
              : 'bg-white/5 border border-white/10 text-muted-foreground hover:bg-white/10'
          }`}>
            <Power className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function AgentConfigPanel({ agent, onClose, onSave }: any) {
  const [config, setConfig] = useState(agent);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-end">
      <div className="w-full max-w-3xl h-full glass-panel border-l border-white/10 overflow-y-auto">
        <div className="sticky top-0 glass-panel border-b border-white/10 p-6 z-10">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold mb-2">Configure {agent.name}</h2>
              <p className="text-muted-foreground">{agent.department} • {agent.specialty}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="glass-card rounded-xl p-5 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">LLM Configuration</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Model</label>
                <select
                  value={config.llm}
                  onChange={(e) => setConfig({ ...config, llm: e.target.value })}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                >
                  <option>GPT-4 Turbo</option>
                  <option>GPT-4</option>
                  <option>Claude Opus 4</option>
                  <option>Claude Sonnet 4</option>
                  <option>Claude Haiku 4</option>
                  <option>Gemini 1.5 Pro</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Temperature: {config.temperature}</label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={config.temperature}
                  onChange={(e) => setConfig({ ...config, temperature: parseFloat(e.target.value) })}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>Precise</span>
                  <span>Creative</span>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Max Tokens</label>
                <input
                  type="number"
                  value={config.maxTokens}
                  onChange={(e) => setConfig({ ...config, maxTokens: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                />
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-5 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">System Prompt</h3>
            <textarea
              value={config.systemPrompt}
              onChange={(e) => setConfig({ ...config, systemPrompt: e.target.value })}
              rows={6}
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 font-mono"
            />
          </div>

          <div className="glass-card rounded-xl p-5 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Tools & Capabilities</h3>
            <div className="space-y-2">
              {config.tools.map((tool: string, i: number) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm">{tool}</span>
                  </div>
                  <button className="p-1 hover:bg-white/10 rounded transition-colors">
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              ))}
              <button className="w-full p-3 rounded-lg bg-white/5 border border-dashed border-white/20 text-sm text-muted-foreground hover:bg-white/10 transition-all">
                + Add Tool
              </button>
            </div>
          </div>

          <div className="glass-card rounded-xl p-5 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Integrations</h3>
            <div className="grid grid-cols-2 gap-3">
              {config.integrations.map((integration: string, i: number) => (
                <IntegrationCard key={i} name={integration} enabled={true} />
              ))}
            </div>
            <button className="w-full p-3 rounded-lg bg-white/5 border border-dashed border-white/20 text-sm text-muted-foreground hover:bg-white/10 transition-all mt-3">
              + Add Integration
            </button>
          </div>

          <div className="glass-card rounded-xl p-5 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Performance Metrics</h3>
            <div className="grid grid-cols-3 gap-4">
              <MetricBox label="Utilization" value={`${config.utilization}%`} />
              <MetricBox label="Avg Response Time" value={config.avgResponseTime} />
              <MetricBox label="Confidence Score" value={`${config.confidence}%`} />
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-white/10">
            <button
              onClick={() => onSave(config)}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
            >
              Save Configuration
            </button>
            <button
              onClick={onClose}
              className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl font-medium hover:bg-white/10 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AddAgentPanel({ availableAgents, onClose, onAdd }: any) {
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="w-full max-w-4xl glass-panel rounded-2xl border border-white/10 p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold mb-2">Add AI Agent</h2>
            <p className="text-muted-foreground">Choose from pre-configured agents or create custom</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {availableAgents.map((agent: any, i: number) => (
            <div
              key={i}
              onClick={() => setSelectedTemplate(agent)}
              className={`glass-card rounded-xl p-5 border cursor-pointer transition-all ${
                selectedTemplate?.name === agent.name
                  ? 'border-cyan-500/50 bg-cyan-500/10'
                  : 'border-white/10 hover:border-cyan-500/30'
              }`}
            >
              <div className="flex items-start gap-4 mb-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-6 h-6 text-cyan-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold mb-1">{agent.name}</h3>
                  <p className="text-xs text-muted-foreground">{agent.department}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{agent.description}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                <span>🤖 {agent.recommendedLLM}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {agent.capabilities.map((cap: string, j: number) => (
                  <span key={j} className="px-2 py-1 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs">
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {selectedTemplate && (
          <div className="glass-card rounded-xl p-5 border border-white/10 mb-6">
            <h3 className="text-sm font-semibold mb-4">Configure {selectedTemplate.name}</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Agent Name</label>
                <input
                  type="text"
                  defaultValue={selectedTemplate.name}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Department</label>
                <select className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50">
                  <option>{selectedTemplate.department}</option>
                  <option>Operations</option>
                  <option>Engineering</option>
                  <option>Finance</option>
                  <option>Quality</option>
                  <option>Strategy</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">LLM Model</label>
                <select className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50">
                  <option>{selectedTemplate.recommendedLLM}</option>
                  <option>GPT-4 Turbo</option>
                  <option>Claude Opus 4</option>
                  <option>Claude Sonnet 4</option>
                  <option>Gemini 1.5 Pro</option>
                </select>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={() => selectedTemplate && onAdd(selectedTemplate)}
            disabled={!selectedTemplate}
            className="flex-1 px-4 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Add Agent
          </button>
          <button
            onClick={onClose}
            className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl font-medium hover:bg-white/10 transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

function IntegrationCard({ name, enabled }: any) {
  const icons: any = {
    'SharePoint': '📁',
    'Slack': '💬',
    'Email': '📧',
    'Google Calendar': '📅',
    'Microsoft Teams': '👥',
    'Otter.ai': '🎙️',
    'Zoom': '🎥',
    'Excel': '📊',
    'PowerBI': '📈',
    'SAP': '🏢',
    'GitHub': '💻',
    'Jira': '📋',
    'Confluence': '📝'
  };

  return (
    <div className={`p-3 rounded-lg border flex items-center justify-between ${
      enabled
        ? 'bg-emerald-500/10 border-emerald-500/30'
        : 'bg-white/5 border-white/10'
    }`}>
      <div className="flex items-center gap-2">
        <span className="text-lg">{icons[name] || '🔌'}</span>
        <span className="text-sm">{name}</span>
      </div>
      {enabled && <CheckCircle className="w-4 h-4 text-emerald-400" />}
    </div>
  );
}

function MetricBox({ label, value }: any) {
  return (
    <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-center">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className="text-lg font-bold text-cyan-400">{value}</p>
    </div>
  );
}

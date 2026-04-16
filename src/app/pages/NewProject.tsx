import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Upload, FileText, MessageSquare, Mic, X, Sparkles, ArrowRight, Bot, Factory, TrendingUp, Package, Shield, Zap, CheckCircle } from 'lucide-react';

const projectTemplates = [
  {
    id: 'manufacturing-optimization',
    name: 'Manufacturing Process Optimization',
    icon: Factory,
    description: 'Streamline production workflows, reduce bottlenecks, and improve efficiency',
    category: 'Manufacturing',
    estimatedDuration: '4-6 weeks',
    agents: [
      { name: 'Project Manager AI', llm: 'Claude Sonnet 4', role: 'Scrum & board management' },
      { name: 'Intake Analyst', llm: 'GPT-4 Turbo', role: 'Requirements extraction' },
      { name: 'Business Architect', llm: 'GPT-4 Turbo', role: 'Process design & ROI' },
      { name: 'Technical Designer', llm: 'Claude Opus 4', role: 'System architecture' },
      { name: 'Reviewer', llm: 'GPT-4 Turbo', role: 'Quality assurance' }
    ],
    integrations: ['MES', 'ERP', 'Otter.ai', 'Teams'],
    deliverables: ['Process maps', 'ROI analysis', 'Implementation plan', 'KPI dashboard']
  },
  {
    id: 'quality-management',
    name: 'Quality Management System',
    icon: Shield,
    description: 'Implement automated quality tracking, compliance monitoring, and reporting',
    category: 'Quality',
    estimatedDuration: '3-5 weeks',
    agents: [
      { name: 'Project Manager AI', llm: 'Claude Sonnet 4', role: 'Project coordination' },
      { name: 'Intake Analyst', llm: 'DeepSeek V3', role: 'Requirements analysis' },
      { name: 'Compliance Reviewer', llm: 'GPT-4 Turbo', role: 'Regulatory compliance' },
      { name: 'Technical Designer', llm: 'Claude Opus 4', role: 'QMS architecture' },
      { name: 'Reviewer', llm: 'GPT-4 Turbo', role: 'Audit & validation' }
    ],
    integrations: ['Quality Management System', 'Document Control', 'Otter.ai'],
    deliverables: ['QMS design', 'Compliance matrix', 'Audit procedures', 'Training materials']
  },
  {
    id: 'supplier-integration',
    name: 'Supplier Portal Integration',
    icon: Package,
    description: 'Connect suppliers with your systems for real-time collaboration and visibility',
    category: 'Supply Chain',
    estimatedDuration: '6-8 weeks',
    agents: [
      { name: 'Project Manager AI', llm: 'Claude Sonnet 4', role: 'Sprint planning' },
      { name: 'Intake Analyst', llm: 'GPT-4 Turbo', role: 'Stakeholder mapping' },
      { name: 'Business Architect', llm: 'Perplexity Sonar', role: 'Integration strategy' },
      { name: 'Technical Designer', llm: 'Claude Opus 4', role: 'API & portal design' },
      { name: 'Data Analyst', llm: 'GPT-4 Turbo', role: 'Data flow analysis' }
    ],
    integrations: ['SAP', 'EDI', 'Email', 'Slack'],
    deliverables: ['Integration architecture', 'Portal design', 'API documentation', 'Testing plan']
  },
  {
    id: 'predictive-maintenance',
    name: 'Predictive Maintenance System',
    icon: Zap,
    description: 'Implement IoT sensors and AI analytics to predict equipment failures',
    category: 'Maintenance',
    estimatedDuration: '8-10 weeks',
    agents: [
      { name: 'Project Manager AI', llm: 'Claude Sonnet 4', role: 'Agile management' },
      { name: 'Data Analyst', llm: 'DeepSeek V3', role: 'Sensor data analysis' },
      { name: 'Technical Designer', llm: 'Claude Opus 4', role: 'IoT architecture' },
      { name: 'Business Architect', llm: 'GPT-4 Turbo', role: 'Cost-benefit analysis' },
      { name: 'Reviewer', llm: 'GPT-4 Turbo', role: 'Safety validation' }
    ],
    integrations: ['IoT Platform', 'CMMS', 'PowerBI', 'Teams'],
    deliverables: ['IoT architecture', 'ML models', 'Maintenance schedules', 'Dashboard']
  },
  {
    id: 'financial-analysis',
    name: 'Financial Risk Analysis',
    icon: TrendingUp,
    description: 'Comprehensive financial modeling, scenario planning, and risk assessment',
    category: 'Finance',
    estimatedDuration: '2-4 weeks',
    agents: [
      { name: 'Project Manager AI', llm: 'Claude Sonnet 4', role: 'Timeline management' },
      { name: 'Finance Analyst', llm: 'GPT-4 Turbo', role: 'Financial modeling' },
      { name: 'Business Architect', llm: 'Perplexity Sonar', role: 'Scenario analysis' },
      { name: 'Risk Analyst', llm: 'GPT-4 Turbo', role: 'Risk assessment' },
      { name: 'Reviewer', llm: 'Claude Opus 4', role: 'Audit review' }
    ],
    integrations: ['SAP', 'Excel', 'PowerBI', 'Teams'],
    deliverables: ['Financial models', 'Risk matrix', 'Scenario reports', 'Executive summary']
  },
  {
    id: 'custom',
    name: 'Custom Project',
    icon: Sparkles,
    description: 'Start from scratch and configure your own AI team and workflow',
    category: 'Custom',
    estimatedDuration: 'Variable',
    agents: [],
    integrations: [],
    deliverables: []
  }
];

export function NewProject() {
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  const [showTemplates, setShowTemplates] = useState(true);
  const [files, setFiles] = useState<any[]>([
    { name: 'Production Meeting Transcript.txt', size: '24 KB', type: 'transcript' },
    { name: 'Team Chat History.json', size: '18 KB', type: 'chat' },
  ]);
  const [projectName, setProjectName] = useState('');

  const handleStart = () => {
    // Generate new project ID (in real app, this would come from backend)
    const newProjectId = Date.now().toString();

    // Navigate to project initialization where AI Manager sets up everything
    navigate(`/projects/${newProjectId}/initialize`);
  };

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      {showTemplates && !selectedTemplate ? (
        <>
          <div>
            <h1 className="text-3xl font-bold mb-2">Start New Project</h1>
            <p className="text-muted-foreground">
              Choose a template optimized for your industry or start from scratch
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectTemplates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onClick={() => {
                  setSelectedTemplate(template);
                  setProjectName(template.name);
                  setShowTemplates(false);
                }}
              />
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                {selectedTemplate ? selectedTemplate.name : 'Start New Project'}
              </h1>
              <p className="text-muted-foreground">
                {selectedTemplate
                  ? selectedTemplate.description
                  : 'Upload messy inputs and let AI agents collaborate to extract requirements'}
              </p>
            </div>
            <button
              onClick={() => {
                setShowTemplates(true);
                setSelectedTemplate(null);
              }}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm hover:bg-white/10 transition-all"
            >
              Change Template
            </button>
          </div>

          {selectedTemplate && selectedTemplate.id !== 'custom' && (
            <div className="glass-card rounded-2xl p-6 border border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 to-purple-500/10">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-cyan-400" />
                Template: {selectedTemplate.category}
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Duration</p>
                  <p className="text-sm font-medium">{selectedTemplate.estimatedDuration}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">AI Agents</p>
                  <p className="text-sm font-medium">{selectedTemplate.agents.length} configured</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Integrations</p>
                  <p className="text-sm font-medium">{selectedTemplate.integrations.length} ready</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Deliverables</p>
                  <p className="text-sm font-medium">{selectedTemplate.deliverables.length} items</p>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-8 border border-white/10">
            <h2 className="text-xl font-bold mb-6">Project Information</h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">Project Name</label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="e.g., Plant 4 Assembly Improvement"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description (Optional)</label>
                <textarea
                  rows={3}
                  placeholder="Brief description of what you want to accomplish..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all resize-none"
                />
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-8 border border-white/10">
            <h2 className="text-xl font-bold mb-2">Upload Your Messy Inputs</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Upload transcripts, meeting notes, chat histories, documents - AI agents will extract the requirements
            </p>

            <div className="border-2 border-dashed border-white/20 rounded-xl p-8 mb-6 hover:border-cyan-500/50 transition-all cursor-pointer bg-white/5">
              <div className="text-center">
                <Upload className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
                <p className="text-sm font-medium mb-2">Drop files here or click to browse</p>
                <p className="text-xs text-muted-foreground">
                  Supports: Transcripts, PDFs, Word docs, chat exports, spreadsheets, images
                </p>
              </div>
            </div>

            {files.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-sm font-medium mb-3">Uploaded Files ({files.length})</h3>
                {files.map((file, i) => (
                  <FileItem
                    key={i}
                    name={file.name}
                    size={file.size}
                    type={file.type}
                    onRemove={() => setFiles(files.filter((_, index) => index !== i))}
                  />
                ))}
              </div>
            )}

            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-cyan-400 mb-1">Project Manager AI will automatically:</p>
                  <ul className="text-sm text-muted-foreground mt-2 space-y-1">
                    <li className="flex items-start gap-2">
                      <span className="text-cyan-400">•</span>
                      <span>Set up project board with kanban workflow</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cyan-400">•</span>
                      <span>Initialize team chat channels for collaboration</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cyan-400">•</span>
                      <span>Schedule kickoff, standups & retrospective meetings</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cyan-400">•</span>
                      <span>Assign AI agents and configure integrations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cyan-400">•</span>
                      <span>Extract requirements and coordinate workflow</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Quick Input Templates</h3>
            <div className="grid grid-cols-3 gap-3">
              <TemplateButton icon={FileText} label="Meeting Transcript" />
              <TemplateButton icon={MessageSquare} label="Chat History" />
              <TemplateButton icon={Mic} label="Voice Recording" />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">AI Team Ready</h3>
            <p className="text-xs text-muted-foreground mb-4">
              {selectedTemplate && selectedTemplate.agents.length > 0
                ? 'Pre-configured AI agents for this template:'
                : 'These AI agents will collaborate on your project:'}
            </p>
            <div className="space-y-3">
              {selectedTemplate && selectedTemplate.agents.length > 0 ? (
                selectedTemplate.agents.map((agent: any, i: number) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{agent.name}</p>
                      <p className="text-xs text-muted-foreground">{agent.role}</p>
                      <p className="text-xs text-cyan-400 mt-1">🤖 {agent.llm}</p>
                    </div>
                  </div>
                ))
              ) : (
                <>
                  <AIAgentPreview
                    name="Intake Analyst"
                    role="Requirements extraction & analysis"
                    llm="GPT-4 Turbo"
                  />
                  <AIAgentPreview
                    name="Meeting Coordinator"
                    role="Discovery session planning"
                    llm="Claude Sonnet 4"
                  />
                  <AIAgentPreview
                    name="Business Architect"
                    role="Business design & strategy"
                    llm="GPT-4 Turbo"
                  />
                  <AIAgentPreview
                    name="Technical Designer"
                    role="System architecture & specs"
                    llm="Claude Opus 4"
                  />
                  <AIAgentPreview
                    name="Reviewer"
                    role="Quality & consistency checks"
                    llm="GPT-4 Turbo"
                  />
                </>
              )}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">What Happens Next?</h3>
            <div className="space-y-3">
              <WorkflowStep
                step="1"
                label="Project Manager creates workspace"
                active
              />
              <WorkflowStep
                step="2"
                label="Board, chat & meetings scheduled"
              />
              <WorkflowStep
                step="3"
                label="AI agents analyze inputs"
              />
              <WorkflowStep
                step="4"
                label="Requirements extraction"
              />
              <WorkflowStep
                step="5"
                label="Collaborative meetings"
              />
              <WorkflowStep
                step="6"
                label="Design generation & review"
              />
              <WorkflowStep
                step="7"
                label="Project lifecycle begins"
              />
            </div>
          </div>

          <button
            onClick={handleStart}
            disabled={!projectName || files.length === 0}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Sparkles className="w-5 h-5" />
            Start AI Collaboration
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
        </>
      )}
    </div>
  );
}

function FileItem({ name, size, type, onRemove }: any) {
  const typeIcons = {
    transcript: FileText,
    chat: MessageSquare,
    document: FileText,
  };

  const Icon = typeIcons[type as keyof typeof typeIcons] || FileText;

  return (
    <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all">
      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
        <Icon className="w-5 h-5 text-cyan-400" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{name}</p>
        <p className="text-xs text-muted-foreground">{size} • {type}</p>
      </div>
      <button
        onClick={onRemove}
        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
      >
        <X className="w-4 h-4 text-muted-foreground" />
      </button>
    </div>
  );
}

function TemplateButton({ icon: Icon, label }: any) {
  return (
    <button className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/30 hover:bg-white/10 transition-all text-center">
      <Icon className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
      <p className="text-xs font-medium">{label}</p>
    </button>
  );
}

function AIAgentPreview({ name, role, llm }: any) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-white/5">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
        <Bot className="w-4 h-4 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{name}</p>
        <p className="text-xs text-muted-foreground">{role}</p>
        {llm && <p className="text-xs text-cyan-400 mt-1">🤖 {llm}</p>}
      </div>
    </div>
  );
}

function TemplateCard({ template, onClick }: any) {
  const Icon = template.icon;

  return (
    <div
      onClick={onClick}
      className="glass-card rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
          template.id === 'custom'
            ? 'bg-gradient-to-br from-purple-500/20 to-purple-500/10 border border-purple-500/30'
            : 'bg-gradient-to-br from-cyan-500/20 to-cyan-500/10 border border-cyan-500/30'
        }`}>
          <Icon className={`w-6 h-6 ${template.id === 'custom' ? 'text-purple-400' : 'text-cyan-400'}`} />
        </div>
        {template.category !== 'Custom' && (
          <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-muted-foreground">
            {template.category}
          </span>
        )}
      </div>

      <h3 className="text-lg font-bold mb-2 group-hover:text-cyan-400 transition-colors">
        {template.name}
      </h3>
      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
        {template.description}
      </p>

      {template.id !== 'custom' && (
        <>
          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Duration</span>
              <span className="font-medium">{template.estimatedDuration}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">AI Agents</span>
              <span className="font-medium">{template.agents.length} configured</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Integrations</span>
              <span className="font-medium">{template.integrations.join(', ')}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
            <p className="text-xs text-muted-foreground mb-2">Deliverables:</p>
            <div className="flex flex-wrap gap-1">
              {template.deliverables.slice(0, 3).map((deliverable: string, i: number) => (
                <span
                  key={i}
                  className="px-2 py-1 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs"
                >
                  {deliverable}
                </span>
              ))}
              {template.deliverables.length > 3 && (
                <span className="px-2 py-1 rounded bg-white/10 text-muted-foreground text-xs">
                  +{template.deliverables.length - 3} more
                </span>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 mt-4">
            <p className="text-xs text-muted-foreground mb-2">LLMs Used:</p>
            <div className="flex flex-wrap gap-1">
              {[...new Set(template.agents.map((a: any) => a.llm))].map((llm: any, i: number) => (
                <span
                  key={i}
                  className="px-2 py-1 rounded bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs"
                >
                  {llm}
                </span>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function WorkflowStep({ step, label, active }: any) {
  return (
    <div className="flex items-center gap-3">
      <div className={`
        w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0
        ${active
          ? 'bg-gradient-to-br from-cyan-500 to-purple-500 text-white'
          : 'bg-white/10 text-muted-foreground'
        }
      `}>
        {step}
      </div>
      <span className={`text-sm ${active ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
        {label}
      </span>
    </div>
  );
}

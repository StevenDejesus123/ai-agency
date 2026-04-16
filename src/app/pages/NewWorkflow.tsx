import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Upload, FileText, MessageSquare, Image, FileSpreadsheet, Mail, FileCode, Plus, X } from 'lucide-react';

export function NewWorkflow() {
  const navigate = useNavigate();
  const [files, setFiles] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState('transcript');

  const handleSubmit = () => {
    navigate('/intake-analysis/1');
  };

  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Create New Workflow</h1>
        <p className="text-muted-foreground">Start a new AI + Human collaborative workflow</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Workflow Details</h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">Workflow Title</label>
                <input
                  type="text"
                  placeholder="e.g., Plant 4 Assembly Delay and Quality Loss Review"
                  defaultValue="Plant 4 Assembly Delay and Quality Loss Review"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Business Problem</label>
                <textarea
                  rows={4}
                  placeholder="Describe the problem or opportunity..."
                  defaultValue="We are seeing recurring assembly delays, increased scrap rates, and unclear accountability between maintenance, production, and supplier quality teams."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Department</label>
                  <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all">
                    <option>Manufacturing Operations</option>
                    <option>Finance</option>
                    <option>Engineering</option>
                    <option>Procurement</option>
                    <option>Quality</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Workflow Type</label>
                  <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all">
                    <option>Process Improvement</option>
                    <option>Document Review</option>
                    <option>Technical Design</option>
                    <option>Financial Analysis</option>
                    <option>Root Cause Investigation</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Priority</label>
                  <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Confidentiality Level</label>
                  <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all">
                    <option>Public</option>
                    <option>Internal</option>
                    <option>Confidential</option>
                    <option>Restricted</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Goals & Objectives</label>
                <textarea
                  rows={3}
                  placeholder="What do you want to achieve?"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Desired Timeline</label>
                  <input
                    type="text"
                    placeholder="e.g., 2 weeks"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Budget Range</label>
                  <input
                    type="text"
                    placeholder="e.g., $50k - $100k"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Stakeholders</label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {['Production Manager', 'Maintenance Lead', 'Quality Engineer', 'Plant Manager'].map((stakeholder) => (
                    <div key={stakeholder} className="flex items-center gap-2 px-3 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm">
                      {stakeholder}
                      <button className="hover:text-cyan-300">
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  <button className="px-3 py-2 rounded-full border border-dashed border-white/30 text-muted-foreground hover:text-foreground hover:border-white/50 text-sm transition-colors">
                    <Plus className="w-3 h-3 inline mr-1" />
                    Add Stakeholder
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Source Documents & Context</h2>

            <div className="border border-white/10 rounded-xl p-4 mb-6 bg-white/5">
              <div className="flex items-center justify-center py-8">
                <div className="text-center">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-sm font-medium mb-1">Drop files here or click to upload</p>
                  <p className="text-xs text-muted-foreground">
                    Support for transcripts, documents, spreadsheets, images, drawings, emails
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-2 mb-4 overflow-x-auto">
              <TabButton active={activeTab === 'transcript'} onClick={() => setActiveTab('transcript')} icon={FileText} label="Transcript" />
              <TabButton active={activeTab === 'chat'} onClick={() => setActiveTab('chat')} icon={MessageSquare} label="Chat History" />
              <TabButton active={activeTab === 'documents'} onClick={() => setActiveTab('documents')} icon={FileText} label="Documents" />
              <TabButton active={activeTab === 'spreadsheets'} onClick={() => setActiveTab('spreadsheets')} icon={FileSpreadsheet} label="Spreadsheets" />
              <TabButton active={activeTab === 'images'} onClick={() => setActiveTab('images')} icon={Image} label="Images" />
              <TabButton active={activeTab === 'drawings'} onClick={() => setActiveTab('drawings')} icon={FileCode} label="Drawings" />
              <TabButton active={activeTab === 'emails'} onClick={() => setActiveTab('emails')} icon={Mail} label="Emails" />
            </div>

            <div className="min-h-[200px] p-4 rounded-xl bg-white/5 border border-white/10">
              {activeTab === 'transcript' && (
                <div className="space-y-3">
                  <FileItem name="Production Meeting - April 10.txt" size="24 KB" type="Transcript" />
                  <FileItem name="Maintenance Review Call.txt" size="18 KB" type="Transcript" />
                </div>
              )}
              {activeTab !== 'transcript' && (
                <div className="text-center py-12 text-muted-foreground">
                  <p className="text-sm">No {activeTab} uploaded yet</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-medium mb-4">AI Source Categorization Preview</h3>
            <div className="space-y-3">
              <CategoryItem label="Transcripts" count={2} color="cyan" />
              <CategoryItem label="Documents" count={0} color="purple" />
              <CategoryItem label="Spreadsheets" count={0} color="emerald" />
              <CategoryItem label="Images" count={0} color="amber" />
              <CategoryItem label="Technical Drawings" count={0} color="violet" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-medium mb-4">Workflow Preview</h3>
            <div className="space-y-3">
              <WorkflowStep step={1} label="AI Intake Analysis" active />
              <WorkflowStep step={2} label="Clarification Questions" />
              <WorkflowStep step={3} label="Meeting Coordination" />
              <WorkflowStep step={4} label="Business & Technical Design" />
              <WorkflowStep step={5} label="Review & Approval" />
              <WorkflowStep step={6} label="Final Delivery" />
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className="w-full px-6 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
          >
            Create Workflow & Start Analysis
          </button>
        </div>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon: Icon, label }: any) {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap
        ${active
          ? 'bg-cyan-500/20 border border-cyan-500/30 text-cyan-400'
          : 'bg-white/5 border border-white/10 text-muted-foreground hover:text-foreground hover:bg-white/10'
        }
      `}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  );
}

function FileItem({ name, size, type }: any) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
        <FileText className="w-5 h-5 text-cyan-400" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{name}</p>
        <p className="text-xs text-muted-foreground">{size} • {type}</p>
      </div>
      <button className="text-muted-foreground hover:text-foreground">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

function CategoryItem({ label, count, color }: any) {
  const colors = {
    cyan: 'text-cyan-400',
    purple: 'text-purple-400',
    emerald: 'text-emerald-400',
    amber: 'text-amber-400',
    violet: 'text-violet-400',
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={`text-sm font-bold ${colors[color as keyof typeof colors]}`}>{count}</span>
    </div>
  );
}

function WorkflowStep({ step, label, active }: any) {
  return (
    <div className="flex items-center gap-3">
      <div className={`
        w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
        ${active
          ? 'bg-gradient-to-br from-cyan-500 to-purple-500 text-white'
          : 'bg-white/5 text-muted-foreground'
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

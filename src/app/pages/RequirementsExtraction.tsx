import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Bot, Sparkles, CheckCircle, AlertCircle, Users, ArrowRight, Activity, MessageSquare } from 'lucide-react';

export function RequirementsExtraction() {
  const navigate = useNavigate();
  const [extractionComplete, setExtractionComplete] = useState(false);

  // Simulate AI extraction completing
  useState(() => {
    const timer = setTimeout(() => setExtractionComplete(true), 3000);
    return () => clearTimeout(timer);
  });

  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">AI Requirements Extraction</h1>
          <p className="text-muted-foreground">Plant 4 Assembly Improvement</p>
        </div>
        {extractionComplete && (
          <button
            onClick={() => navigate('/projects/1/meeting-setup')}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
          >
            Continue to Meeting Setup
            <ArrowRight className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {!extractionComplete ? (
            <div className="glass-card rounded-2xl p-8 border border-white/10">
              <div className="text-center py-12">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border-2 border-cyan-500/30 flex items-center justify-center mx-auto mb-6 relative">
                  <Bot className="w-10 h-10 text-cyan-400 animate-pulse" />
                  <div className="absolute inset-0 rounded-full border-2 border-cyan-500/50 animate-ping"></div>
                </div>
                <h2 className="text-2xl font-bold mb-4">AI Agents Collaborating...</h2>
                <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Multiple AI agents are working together to analyze your inputs, extract requirements,
                  and identify missing information
                </p>

                <div className="space-y-4">
                  <AIActivity
                    agent="Intake Analyst"
                    activity="Analyzing transcripts and extracting key requirements"
                    progress={85}
                  />
                  <AIActivity
                    agent="Business Architect"
                    activity="Mapping stakeholders and identifying departments"
                    progress={72}
                  />
                  <AIActivity
                    agent="Technical Designer"
                    activity="Detecting technical constraints and dependencies"
                    progress={58}
                  />
                  <AIActivity
                    agent="Reviewer"
                    activity="Cross-checking for completeness and consistency"
                    progress={45}
                  />
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="glass-card rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-6">
                  <CheckCircle className="w-6 h-6 text-emerald-400" />
                  <h2 className="text-lg font-bold">Extraction Complete</h2>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30 mb-6">
                  <p className="text-sm font-medium text-emerald-400 mb-2">AI agents identified:</p>
                  <div className="grid grid-cols-3 gap-4">
                    <StatBox label="Requirements" value="24" />
                    <StatBox label="Stakeholders" value="8" />
                    <StatBox label="Open Questions" value="12" />
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-semibold">Extracted Requirements</h3>
                  <RequirementCard
                    id="REQ-001"
                    text="Real-time quality monitoring with automated alerts when scrap exceeds 3%"
                    source="Production Meeting Transcript"
                    confidence={94}
                  />
                  <RequirementCard
                    id="REQ-002"
                    text="Automated drawing revision sync between engineering and production floor"
                    source="Team Chat History"
                    confidence={91}
                  />
                  <RequirementCard
                    id="REQ-003"
                    text="Integration with Siemens MES (Opcenter v2021.2) and SAP S/4HANA"
                    source="Production Meeting Transcript"
                    confidence={88}
                  />
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-6">
                  <AlertCircle className="w-6 h-6 text-amber-400" />
                  <h2 className="text-lg font-bold">Missing Information</h2>
                </div>

                <p className="text-sm text-muted-foreground mb-4">
                  AI agents identified questions that need answers before proceeding
                </p>

                <div className="space-y-3">
                  <QuestionCard
                    question="What is the target daily production volume for Plant 4?"
                    category="Business"
                    priority="high"
                  />
                  <QuestionCard
                    question="Which drawing revision is currently active on the shop floor?"
                    category="Manufacturing"
                    priority="high"
                  />
                  <QuestionCard
                    question="What is the budget range for Phase 1 implementation?"
                    category="Finance"
                    priority="medium"
                  />
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-6">
                  <Sparkles className="w-6 h-6 text-cyan-400" />
                  <h2 className="text-lg font-bold">AI Recommendation</h2>
                </div>

                <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-cyan-400 mb-2">Meeting Coordinator</p>
                      <p className="text-sm text-muted-foreground mb-4">
                        Based on the 12 open questions and cross-functional nature of this project,
                        I recommend scheduling a discovery meeting with key stakeholders. This will
                        help us gather missing information efficiently.
                      </p>
                      <p className="text-sm text-muted-foreground mb-3">Suggested participants:</p>
                      <div className="flex flex-wrap gap-2">
                        <ParticipantBadge name="Sarah Chen" role="Production Manager" />
                        <ParticipantBadge name="David Kim" role="Engineering Manager" />
                        <ParticipantBadge name="Lisa Wang" role="Quality Engineer" />
                        <ParticipantBadge name="Tom Anderson" role="Finance Director" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">AI Agents Collaborating</h3>
            <div className="space-y-3">
              <AgentStatus
                name="Intake Analyst"
                status={extractionComplete ? 'completed' : 'active'}
                task="Requirements extraction"
              />
              <AgentStatus
                name="Business Architect"
                status={extractionComplete ? 'completed' : 'active'}
                task="Stakeholder mapping"
              />
              <AgentStatus
                name="Technical Designer"
                status={extractionComplete ? 'completed' : 'active'}
                task="Technical analysis"
              />
              <AgentStatus
                name="Reviewer"
                status={extractionComplete ? 'completed' : 'active'}
                task="Consistency checking"
              />
              <AgentStatus
                name="Meeting Coordinator"
                status={extractionComplete ? 'active' : 'idle'}
                task={extractionComplete ? 'Planning discovery meeting' : 'Waiting'}
              />
            </div>
          </div>

          {extractionComplete && (
            <>
              <div className="glass-card rounded-2xl p-6 border border-white/10">
                <h3 className="text-sm font-semibold mb-4">Confidence Score</h3>
                <div className="text-center mb-4">
                  <div className="text-4xl font-bold text-amber-400 mb-2">68%</div>
                  <p className="text-xs text-muted-foreground">Current confidence</p>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-3">
                  <div className="h-full w-[68%] bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"></div>
                </div>
                <p className="text-xs text-muted-foreground">
                  After discovery meeting, confidence will increase to ~92%
                </p>
              </div>

              <div className="glass-card rounded-2xl p-6 border border-white/10">
                <h3 className="text-sm font-semibold mb-4">Team Chat</h3>
                <div className="space-y-3 mb-4">
                  <ChatMessage
                    agent="Intake Analyst"
                    message="Found 24 requirements. 3 are high priority for Phase 1."
                    time="Just now"
                  />
                  <ChatMessage
                    agent="Reviewer"
                    message="Good work! I noticed 2 potential conflicts that need stakeholder clarification."
                    time="Just now"
                  />
                </div>
                <button className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-sm">
                  <MessageSquare className="w-4 h-4 inline mr-2" />
                  Join Discussion
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function AIActivity({ agent, activity, progress }: any) {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
            <Bot className="w-3 h-3 text-white" />
          </div>
          <span className="text-sm font-medium">{agent}</span>
        </div>
        <span className="text-sm text-cyan-400">{progress}%</span>
      </div>
      <p className="text-sm text-muted-foreground mb-2 ml-9">{activity}</p>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden ml-9">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}

function StatBox({ label, value }: any) {
  return (
    <div className="text-center">
      <p className="text-2xl font-bold text-emerald-400 mb-1">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

function RequirementCard({ id, text, source, confidence }: any) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all">
      <div className="flex items-start justify-between mb-2">
        <span className="text-xs font-mono text-muted-foreground">{id}</span>
        <div className="flex items-center gap-2">
          <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
              style={{ width: `${confidence}%` }}
            ></div>
          </div>
          <span className="text-xs text-muted-foreground">{confidence}%</span>
        </div>
      </div>
      <p className="text-sm mb-2">{text}</p>
      <p className="text-xs text-muted-foreground">Source: {source}</p>
    </div>
  );
}

function QuestionCard({ question, category, priority }: any) {
  const priorityConfig = {
    high: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400' },
    medium: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400' },
  };

  const config = priorityConfig[priority as keyof typeof priorityConfig];

  return (
    <div className={`p-3 rounded-xl ${config.bg} border ${config.border}`}>
      <div className="flex items-start justify-between mb-2">
        <p className="text-sm flex-1">{question}</p>
        <span className={`text-xs ${config.text} uppercase font-medium flex-shrink-0 ml-2`}>{priority}</span>
      </div>
      <p className="text-xs text-muted-foreground">{category}</p>
    </div>
  );
}

function ParticipantBadge({ name, role }: any) {
  return (
    <div className="px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs">
      {name} - {role}
    </div>
  );
}

function AgentStatus({ name, status, task }: any) {
  const statusConfig = {
    active: { icon: Activity, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/30' },
    completed: { icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
    idle: { icon: Activity, color: 'text-muted-foreground', bg: 'bg-white/5', border: 'border-white/10' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];
  const Icon = config.icon;

  return (
    <div className={`p-3 rounded-lg ${config.bg} border ${config.border}`}>
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-medium">{name}</p>
        <Icon className={`w-4 h-4 ${config.color}`} />
      </div>
      <p className="text-xs text-muted-foreground">{task}</p>
    </div>
  );
}

function ChatMessage({ agent, message, time }: any) {
  return (
    <div className="p-3 rounded-lg bg-white/5">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
          <Bot className="w-3 h-3 text-white" />
        </div>
        <p className="text-xs font-medium">{agent}</p>
        <span className="text-xs text-muted-foreground">{time}</span>
      </div>
      <p className="text-sm text-muted-foreground ml-7">{message}</p>
    </div>
  );
}

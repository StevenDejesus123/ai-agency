import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import {
  Bot,
  CheckCircle2,
  Loader2,
  FolderKanban,
  MessageSquare,
  Calendar,
  Users,
  Settings,
  Sparkles
} from 'lucide-react';

interface SetupStep {
  id: string;
  label: string;
  description: string;
  icon: any;
  status: 'pending' | 'inProgress' | 'completed';
  agent: string;
}

export function ProjectInitialization() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [steps, setSteps] = useState<SetupStep[]>([
    {
      id: 'project-created',
      label: 'Project Created',
      description: 'Project workspace initialized successfully',
      icon: FolderKanban,
      status: 'completed',
      agent: 'System'
    },
    {
      id: 'board-setup',
      label: 'Setting Up Project Board',
      description: 'Creating kanban board with workflow columns',
      icon: FolderKanban,
      status: 'pending',
      agent: 'Project Manager AI'
    },
    {
      id: 'chat-creation',
      label: 'Initializing Team Chat',
      description: 'Setting up project communication channels',
      icon: MessageSquare,
      status: 'pending',
      agent: 'Project Manager AI'
    },
    {
      id: 'schedule-kickoff',
      label: 'Scheduling Kickoff Meeting',
      description: 'Finding optimal time for discovery meeting with all stakeholders',
      icon: Calendar,
      status: 'pending',
      agent: 'Meeting Coordinator AI'
    },
    {
      id: 'schedule-standups',
      label: 'Scheduling Daily Standups',
      description: 'Creating recurring standup meetings for project duration',
      icon: Calendar,
      status: 'pending',
      agent: 'Meeting Coordinator AI'
    },
    {
      id: 'schedule-retrospective',
      label: 'Planning Retrospectives',
      description: 'Scheduling bi-weekly retrospective meetings',
      icon: Calendar,
      status: 'pending',
      agent: 'Meeting Coordinator AI'
    },
    {
      id: 'team-assignment',
      label: 'Assigning AI Team',
      description: 'Configuring AI agents and assigning roles',
      icon: Users,
      status: 'pending',
      agent: 'Project Manager AI'
    },
    {
      id: 'integrations',
      label: 'Connecting Integrations',
      description: 'Linking Jira, Slack, Teams, and Otter.ai',
      icon: Settings,
      status: 'pending',
      agent: 'Project Manager AI'
    }
  ]);

  useEffect(() => {
    // Simulate progressive setup steps
    const timer = setInterval(() => {
      setSteps(prevSteps => {
        const newSteps = [...prevSteps];

        // Find the first pending step
        const pendingIndex = newSteps.findIndex(s => s.status === 'pending');

        if (pendingIndex === -1) {
          // All steps completed, navigate to project
          clearInterval(timer);
          setTimeout(() => {
            navigate(`/projects/${id}`);
          }, 1500);
          return newSteps;
        }

        // Mark current step as in progress
        if (currentStepIndex === pendingIndex) {
          newSteps[pendingIndex].status = 'inProgress';
          setTimeout(() => {
            setSteps(current => {
              const updated = [...current];
              updated[pendingIndex].status = 'completed';
              return updated;
            });
            setCurrentStepIndex(pendingIndex + 1);
          }, 1500);
        }

        return newSteps;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [currentStepIndex, navigate, id]);

  const completedSteps = steps.filter(s => s.status === 'completed').length;
  const progress = (completedSteps / steps.length) * 100;

  return (
    <div className="max-w-[900px] mx-auto space-y-6 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 mb-6 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span className="text-sm font-medium text-cyan-400">AI Project Manager is setting up your workspace</span>
        </div>
        <h1 className="text-4xl font-bold mb-3">Initializing Project</h1>
        <p className="text-muted-foreground text-lg">
          Please wait while we configure your project workspace...
        </p>
      </div>

      {/* Progress Bar */}
      <div className="glass-card rounded-2xl p-6 border border-white/10">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium">Setup Progress</span>
          <span className="text-sm text-cyan-400 font-bold">{completedSteps} / {steps.length}</span>
        </div>
        <div className="h-3 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Setup Steps */}
      <div className="glass-card rounded-2xl p-6 border border-white/10">
        <h3 className="text-sm font-semibold mb-4">Setup Steps</h3>
        <div className="space-y-4">
          {steps.map((step, index) => (
            <SetupStepCard key={step.id} step={step} />
          ))}
        </div>
      </div>

      {/* AI Team Working */}
      <div className="glass-card rounded-2xl p-6 border border-white/10 bg-gradient-to-r from-cyan-500/10 to-purple-500/10">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0 animate-pulse">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold mb-2">AI Agents Collaborating</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Project Manager AI and Meeting Coordinator AI are working together to set up your project infrastructure.
            </p>
            <div className="flex flex-wrap gap-2">
              <AgentBadge name="Project Manager AI" />
              <AgentBadge name="Meeting Coordinator AI" />
              <AgentBadge name="Intake Analyst" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SetupStepCard({ step }: { step: SetupStep }) {
  const Icon = step.icon;

  return (
    <div className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${
      step.status === 'completed'
        ? 'bg-emerald-500/10 border-emerald-500/30'
        : step.status === 'inProgress'
        ? 'bg-cyan-500/10 border-cyan-500/30'
        : 'bg-white/5 border-white/10'
    }`}>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
        step.status === 'completed'
          ? 'bg-emerald-500/20'
          : step.status === 'inProgress'
          ? 'bg-cyan-500/20'
          : 'bg-white/10'
      }`}>
        {step.status === 'completed' ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
        ) : step.status === 'inProgress' ? (
          <Loader2 className="w-5 h-5 text-cyan-400 animate-spin" />
        ) : (
          <Icon className="w-5 h-5 text-muted-foreground" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h4 className={`text-sm font-semibold ${
            step.status === 'completed'
              ? 'text-emerald-400'
              : step.status === 'inProgress'
              ? 'text-cyan-400'
              : 'text-muted-foreground'
          }`}>
            {step.label}
          </h4>
          {step.status === 'inProgress' && (
            <span className="text-xs text-cyan-400 animate-pulse">In progress...</span>
          )}
        </div>
        <p className="text-xs text-muted-foreground mb-2">{step.description}</p>
        <div className="flex items-center gap-1">
          <Bot className="w-3 h-3 text-cyan-400" />
          <span className="text-xs text-cyan-400">{step.agent}</span>
        </div>
      </div>
    </div>
  );
}

function AgentBadge({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/10">
      <div className="w-4 h-4 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
        <Bot className="w-2.5 h-2.5 text-white" />
      </div>
      <span className="text-xs font-medium">{name}</span>
    </div>
  );
}

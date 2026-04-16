import { Link } from 'react-router';
import {
  Plus,
  Clock,
  Users,
  FileText,
  MessageSquare,
  Bot,
  Sparkles,
  Palette,
  CheckSquare,
  TrendingUp,
  ArrowRight,
  Circle
} from 'lucide-react';

export function Dashboard() {
  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Good morning, Alex</h1>
          <p className="text-muted-foreground">You have 3 active projects with 8 AI collaborators ready to help</p>
        </div>
        <Link to="/projects/new" className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
          <Plus className="w-5 h-5" />
          New Project
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <QuickActionCard
          icon={FileText}
          label="New Document"
          description="Start writing with AI"
          color="cyan"
        />
        <QuickActionCard
          icon={MessageSquare}
          label="Start Chat"
          description="Discuss with AI team"
          color="purple"
        />
        <QuickActionCard
          icon={Palette}
          label="Open Canvas"
          description="Brainstorm visually"
          color="emerald"
        />
        <QuickActionCard
          icon={CheckSquare}
          label="Create Task"
          description="Assign to AI or team"
          color="amber"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">Active Projects</h2>
              <Link to="/projects" className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
                View All
              </Link>
            </div>

            <div className="space-y-4">
              <ProjectCard
                title="Plant 4 Assembly Improvement"
                status="In Progress"
                members={[
                  { name: 'Sarah Chen', type: 'human' },
                  { name: 'Business Architect', type: 'ai' },
                  { name: 'Technical Designer', type: 'ai' },
                ]}
                activity="Lisa Wang and Technical Designer are collaborating on system design"
                progress={68}
                lastActive="2 min ago"
              />
              <ProjectCard
                title="Q2 Financial Risk Review"
                status="In Progress"
                members={[
                  { name: 'Tom Anderson', type: 'human' },
                  { name: 'Finance Analyst', type: 'ai' },
                  { name: 'Reviewer', type: 'ai' },
                ]}
                activity="Finance Analyst completed scenario modeling"
                progress={45}
                lastActive="15 min ago"
              />
              <ProjectCard
                title="Supplier Integration Strategy"
                status="Planning"
                members={[
                  { name: 'Rachel Adams', type: 'human' },
                  { name: 'Intake Analyst', type: 'ai' },
                ]}
                activity="Intake Analyst analyzing supplier requirements"
                progress={22}
                lastActive="1 hour ago"
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">Recent Activity</h2>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-muted-foreground">Live</span>
              </div>
            </div>

            <div className="space-y-4">
              <ActivityItem
                user="Technical Designer"
                type="ai"
                action="suggested architecture improvements"
                target="Plant 4 Assembly Improvement"
                time="2 min ago"
              />
              <ActivityItem
                user="Sarah Chen"
                type="human"
                action="commented on"
                target="System Integration Document"
                time="5 min ago"
              />
              <ActivityItem
                user="Finance Analyst"
                type="ai"
                action="completed ROI analysis for"
                target="Q2 Financial Risk Review"
                time="12 min ago"
              />
              <ActivityItem
                user="Reviewer"
                type="ai"
                action="identified 3 issues in"
                target="Technical Specification v2.1"
                time="18 min ago"
              />
              <ActivityItem
                user="David Kim"
                type="human"
                action="approved"
                target="Drawing Revision Package"
                time="24 min ago"
              />
              <ActivityItem
                user="Business Architect"
                type="ai"
                action="created roadmap for"
                target="Supplier Integration Strategy"
                time="35 min ago"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <Bot className="w-4 h-4 text-cyan-400" />
              AI Collaborators Online
            </h3>
            <div className="space-y-3">
              <AICollaboratorItem
                name="Business Architect"
                status="active"
                currentTask="Analyzing process flows"
              />
              <AICollaboratorItem
                name="Technical Designer"
                status="active"
                currentTask="Reviewing system architecture"
              />
              <AICollaboratorItem
                name="Finance Analyst"
                status="active"
                currentTask="Running scenario models"
              />
              <AICollaboratorItem
                name="Reviewer"
                status="idle"
                currentTask="Available"
              />
              <AICollaboratorItem
                name="Intake Analyst"
                status="active"
                currentTask="Processing requirements"
              />
            </div>
            <Link
              to="/ai-team"
              className="block mt-4 text-sm text-cyan-400 hover:text-cyan-300 transition-colors text-center"
            >
              View All AI Team →
            </Link>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Your Tasks</h3>
            <div className="space-y-3">
              <TaskItem
                title="Review technical spec"
                project="Plant 4 Assembly"
                priority="high"
                assignedBy="Technical Designer"
              />
              <TaskItem
                title="Approve budget allocation"
                project="Q2 Financial Review"
                priority="medium"
                assignedBy="Finance Analyst"
              />
              <TaskItem
                title="Schedule stakeholder meeting"
                project="Supplier Integration"
                priority="low"
                assignedBy="Business Architect"
              />
            </div>
            <Link
              to="/tasks"
              className="block mt-4 text-sm text-cyan-400 hover:text-cyan-300 transition-colors text-center"
            >
              View All Tasks →
            </Link>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Team Stats</h3>
            <div className="space-y-4">
              <StatItem label="Active Projects" value="3" trend="+1" />
              <StatItem label="Documents Edited Today" value="12" trend="+4" />
              <StatItem label="AI Contributions" value="47" trend="+8" />
              <StatItem label="Team Members" value="20" trend="+3" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Suggested Actions</h3>
            <div className="space-y-2">
              <SuggestionItem
                icon={Sparkles}
                text="Business Architect has draft roadmap ready for review"
                action="Review Now"
              />
              <SuggestionItem
                icon={MessageSquare}
                text="Technical Designer wants to discuss architecture"
                action="Start Chat"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickActionCard({ icon: Icon, label, description, color }: any) {
  const colors = {
    cyan: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 hover:from-cyan-500/30',
    purple: 'from-purple-500/20 to-purple-500/5 border-purple-500/30 hover:from-purple-500/30',
    emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 hover:from-emerald-500/30',
    amber: 'from-amber-500/20 to-amber-500/5 border-amber-500/30 hover:from-amber-500/30',
  };

  return (
    <button className={`glass-card rounded-2xl p-6 border bg-gradient-to-br ${colors[color as keyof typeof colors]} hover:shadow-lg transition-all text-left`}>
      <Icon className="w-8 h-8 mb-4 text-foreground" />
      <h3 className="text-sm font-semibold mb-1">{label}</h3>
      <p className="text-xs text-muted-foreground">{description}</p>
    </button>
  );
}

function ProjectCard({ title, status, members, activity, progress, lastActive }: any) {
  return (
    <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all cursor-pointer group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h4 className="text-sm font-semibold mb-2 group-hover:text-cyan-400 transition-colors">{title}</h4>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs">
              {status}
            </span>
            <span className="text-xs text-muted-foreground">{lastActive}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <div className="flex -space-x-2">
          {members.map((member: any, i: number) => (
            member.type === 'ai' ? (
              <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 border-2 border-background flex items-center justify-center">
                <Bot className="w-3 h-3 text-white" />
              </div>
            ) : (
              <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 border-2 border-background flex items-center justify-center text-xs font-bold text-white">
                {member.name.split(' ').map((n: string) => n[0]).join('')}
              </div>
            )
          ))}
        </div>
        <span className="text-xs text-muted-foreground">{members.length} collaborators</span>
      </div>

      <p className="text-xs text-muted-foreground mb-3">{activity}</p>

      <div className="flex items-center gap-3">
        <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <span className="text-xs text-muted-foreground">{progress}%</span>
      </div>
    </div>
  );
}

function ActivityItem({ user, type, action, target, time }: any) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
      {type === 'ai' ? (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
          <Bot className="w-4 h-4 text-white" />
        </div>
      ) : (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
          {user.split(' ').map((n: string) => n[0]).join('')}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-sm">
          <span className="font-medium">{user}</span>
          <span className="text-muted-foreground"> {action} </span>
          <span className="font-medium text-cyan-400">{target}</span>
        </p>
        <p className="text-xs text-muted-foreground mt-1">{time}</p>
      </div>
    </div>
  );
}

function AICollaboratorItem({ name, status, currentTask }: any) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-background ${status === 'active' ? 'bg-emerald-400' : 'bg-muted-foreground'}`}></div>
        </div>
        <div>
          <p className="text-sm font-medium">{name}</p>
          <p className="text-xs text-muted-foreground">{currentTask}</p>
        </div>
      </div>
      <MessageSquare className="w-4 h-4 text-muted-foreground hover:text-cyan-400 transition-colors" />
    </div>
  );
}

function TaskItem({ title, project, priority, assignedBy }: any) {
  const priorityConfig = {
    high: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400' },
    medium: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400' },
    low: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400' },
  };

  const config = priorityConfig[priority as keyof typeof priorityConfig];

  return (
    <div className={`p-3 rounded-lg ${config.bg} border ${config.border} cursor-pointer hover:opacity-80 transition-opacity`}>
      <div className="flex items-start justify-between mb-2">
        <p className="text-sm font-medium flex-1">{title}</p>
        <span className={`text-xs ${config.text} uppercase font-medium`}>{priority}</span>
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>{project}</span>
        <span>•</span>
        <span>by {assignedBy}</span>
      </div>
    </div>
  );
}

function StatItem({ label, value, trend }: any) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="text-right">
        <p className="text-lg font-bold text-cyan-400">{value}</p>
        <p className="text-xs text-emerald-400">{trend}</p>
      </div>
    </div>
  );
}

function SuggestionItem({ icon: Icon, text, action }: any) {
  return (
    <div className="p-3 rounded-lg bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 hover:from-cyan-500/20 hover:to-purple-500/20 transition-all cursor-pointer">
      <div className="flex items-start gap-3 mb-2">
        <Icon className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
        <p className="text-sm text-muted-foreground flex-1">{text}</p>
      </div>
      <button className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors font-medium">
        {action} →
      </button>
    </div>
  );
}

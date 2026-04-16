import { Link } from 'react-router';
import { Plus, FolderKanban, Users, Clock, CheckCircle, Activity, Bot, Calendar, Crown } from 'lucide-react';

export function ProjectsList() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Projects</h1>
          <p className="text-muted-foreground">Collaborative workspaces with your AI team</p>
        </div>
        <Link
          to="/projects/new"
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          <Plus className="w-5 h-5" />
          New Project
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <StatCard icon={FolderKanban} label="Total Projects" value="12" color="cyan" />
        <StatCard icon={Activity} label="Active" value="3" color="emerald" />
        <StatCard icon={CheckCircle} label="Completed" value="7" color="purple" />
        <StatCard icon={Clock} label="Pending Review" value="2" color="amber" />
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 rounded-lg bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-sm font-medium">
            All Projects
          </button>
          <button className="px-4 py-2 rounded-lg text-muted-foreground hover:bg-white/5 text-sm font-medium transition-colors">
            Active
          </button>
          <button className="px-4 py-2 rounded-lg text-muted-foreground hover:bg-white/5 text-sm font-medium transition-colors">
            Completed
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <ProjectCard
            id="1"
            title="Plant 4 Assembly Improvement"
            description="Reduce assembly delays and quality issues through real-time monitoring"
            status="design"
            progress={68}
            projectManager={{ name: 'Sarah Chen', type: 'human' }}
            team={[
              { name: 'Sarah Chen', type: 'human' },
              { name: 'Business Architect', type: 'ai' },
              { name: 'Technical Designer', type: 'ai' },
            ]}
            lastActivity="Technical Designer updated system architecture"
            lastActivityTime="5 min ago"
          />

          <ProjectCard
            id="2"
            title="Q2 Financial Risk Review"
            description="Comprehensive financial analysis and scenario modeling"
            status="review"
            progress={85}
            projectManager={{ name: 'Tom Anderson', type: 'human' }}
            team={[
              { name: 'Tom Anderson', type: 'human' },
              { name: 'Finance Analyst', type: 'ai' },
              { name: 'Reviewer', type: 'ai' },
            ]}
            lastActivity="Reviewer flagged 2 items for approval"
            lastActivityTime="1 hour ago"
          />

          <ProjectCard
            id="3"
            title="Supplier Integration Strategy"
            description="Design and implement supplier portal integration"
            status="requirements"
            progress={22}
            projectManager={{ name: 'Project Manager AI', type: 'ai' }}
            team={[
              { name: 'Rachel Adams', type: 'human' },
              { name: 'Intake Analyst', type: 'ai' },
              { name: 'Project Manager AI', type: 'ai' },
            ]}
            lastActivity="Intake Analyst processing requirements"
            lastActivityTime="15 min ago"
          />

          <ProjectCard
            id="4"
            title="Manufacturing Process Optimization"
            description="Streamline production workflow and reduce bottlenecks"
            status="completed"
            progress={100}
            projectManager={{ name: 'James Miller', type: 'human' }}
            team={[
              { name: 'James Miller', type: 'human' },
              { name: 'Business Architect', type: 'ai' },
            ]}
            lastActivity="Project exported and delivered"
            lastActivityTime="2 days ago"
          />

          <ProjectCard
            id="5"
            title="Quality Management System Upgrade"
            description="Modernize QMS with automated tracking and reporting"
            status="meeting"
            progress={45}
            projectManager={{ name: 'Lisa Wang', type: 'human' }}
            team={[
              { name: 'Lisa Wang', type: 'human' },
              { name: 'Technical Designer', type: 'ai' },
              { name: 'Meeting Coordinator', type: 'ai' },
            ]}
            lastActivity="Meeting Coordinator scheduled discovery session"
            lastActivityTime="30 min ago"
          />

          <ProjectCard
            id="6"
            title="ERP System Integration"
            description="Connect legacy systems with modern ERP platform"
            status="requirements"
            progress={18}
            projectManager={{ name: 'Project Manager AI', type: 'ai' }}
            team={[
              { name: 'Emma Davis', type: 'human' },
              { name: 'Intake Analyst', type: 'ai' },
              { name: 'Project Manager AI', type: 'ai' },
            ]}
            lastActivity="Intake Analyst identified 12 missing requirements"
            lastActivityTime="3 hours ago"
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: any) {
  const colors = {
    cyan: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 text-cyan-400',
    emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-400',
    purple: 'from-purple-500/20 to-purple-500/5 border-purple-500/30 text-purple-400',
    amber: 'from-amber-500/20 to-amber-500/5 border-amber-500/30 text-amber-400',
  };

  return (
    <div className={`glass-card rounded-2xl p-6 border bg-gradient-to-br ${colors[color as keyof typeof colors]}`}>
      <Icon className="w-8 h-8 mb-4" />
      <p className="text-2xl font-bold mb-1">{value}</p>
      <p className="text-sm">{label}</p>
    </div>
  );
}

function ProjectCard({ id, title, description, status, progress, projectManager, team, lastActivity, lastActivityTime }: any) {
  const statusConfig = {
    requirements: { label: 'Requirements', color: 'bg-blue-500/20 border-blue-500/30 text-blue-400' },
    meeting: { label: 'Meeting', color: 'bg-amber-500/20 border-amber-500/30 text-amber-400' },
    design: { label: 'Design', color: 'bg-purple-500/20 border-purple-500/30 text-purple-400' },
    review: { label: 'Review', color: 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400' },
    completed: { label: 'Completed', color: 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400' },
  };

  const statusCfg = statusConfig[status as keyof typeof statusConfig];

  return (
    <Link
      to={`/projects/${id}`}
      className="glass-card rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all group cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-bold group-hover:text-cyan-400 transition-colors">{title}</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusCfg.color}`}>
          {statusCfg.label}
        </span>
      </div>

      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{description}</p>

      <div className="flex items-center gap-2 mb-4 p-3 rounded-lg bg-gradient-to-r from-amber-500/10 to-amber-500/5 border border-amber-500/30">
        <Crown className="w-4 h-4 text-amber-400 flex-shrink-0" />
        <div className="flex items-center gap-2 flex-1">
          {projectManager.type === 'ai' ? (
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
              <Bot className="w-3 h-3 text-white" />
            </div>
          ) : (
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              {projectManager.name.split(' ').map((n: string) => n[0]).join('')}
            </div>
          )}
          <div>
            <p className="text-xs font-medium">{projectManager.name}</p>
            <p className="text-xs text-muted-foreground">Project Manager</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className="flex -space-x-2">
          {team.map((member: any, i: number) => (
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
        <span className="text-xs text-muted-foreground">{team.length} collaborators</span>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="pt-4 border-t border-white/10">
        <div className="flex items-start gap-2">
          <Activity className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground">{lastActivity}</p>
            <p className="text-xs text-muted-foreground/60 mt-1">{lastActivityTime}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}

import { Link } from 'react-router';
import {
  Bot,
  Users,
  FolderKanban,
  FileText,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Clock,
  CheckCircle2,
  Plug,
  LayoutDashboard,
  Inbox,
  Calendar,
  MessageSquare,
  Palette,
  Activity
} from 'lucide-react';
import { useEffect, useState } from 'react';

export function LandingPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-6 py-20">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-gradient-to-br from-cyan-500/10 to-transparent rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 -right-1/4 w-[800px] h-[800px] bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>
        </div>

        {/* Hero Content */}
        <div className={`relative max-w-7xl mx-auto text-center transition-all duration-1500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-amber-500/20 border border-cyan-500/30 mb-8 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium text-cyan-400">AI Agency Platform</span>
          </div>

          <h1 className="text-[5rem] sm:text-[7rem] lg:text-[10rem] font-black leading-none mb-6 bg-gradient-to-br from-white via-white to-white/40 bg-clip-text text-transparent tracking-tight" style={{ fontFamily: 'Archivo Black, sans-serif' }}>
            AI AGENCY
          </h1>

          <p className="text-xl sm:text-2xl text-foreground/60 max-w-4xl mx-auto mb-12 leading-relaxed" style={{ fontFamily: 'Source Serif 4, serif' }}>
            The operating system for human + AI collaboration. Intelligent workflows,
            unified workspaces, and seamless integration—where your team and AI agents
            work together as equals to deliver exceptional results.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/dashboard"
              className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-amber-500 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/30 transition-all hover:scale-105"
            >
              Go to Dashboard
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/projects/new"
              className="flex items-center gap-3 px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all"
            >
              Start New Project
            </Link>
          </div>
        </div>
      </section>

      {/* System Overview Stats */}
      <section className={`relative py-20 px-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <SystemStatCard
              icon={FolderKanban}
              value="3"
              label="Active Projects"
              trend="+1 this week"
              color="cyan"
              link="/projects"
            />
            <SystemStatCard
              icon={Bot}
              value="8"
              label="AI Agents Online"
              trend="All systems operational"
              color="emerald"
              link="/ai-team"
            />
            <SystemStatCard
              icon={Users}
              value="20"
              label="Team Members"
              trend="+3 this month"
              color="amber"
              link="/dashboard"
            />
            <SystemStatCard
              icon={Plug}
              value="7"
              label="Integrations Active"
              trend="Office 365, Jira, Slack"
              color="purple"
              link="/integrations"
            />
          </div>
        </div>
      </section>

      {/* Platform Capabilities */}
      <section className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-4 leading-none" style={{ fontFamily: 'Archivo Black, sans-serif' }}>
              UNIFIED WORKSPACE
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto" style={{ fontFamily: 'Source Serif 4, serif' }}>
              Everything you need to collaborate with AI agents in one integrated platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <CapabilityCard
              icon={LayoutDashboard}
              title="Command Center"
              description="Real-time dashboard showing project status, AI activity, and team collaboration metrics"
              color="cyan"
              link="/dashboard"
            />
            <CapabilityCard
              icon={Inbox}
              title="Smart Inbox"
              description="AI-generated updates, approval requests, and action items organized and prioritized"
              color="amber"
              link="/inbox"
            />
            <CapabilityCard
              icon={Calendar}
              title="Unified Calendar"
              description="AI-scheduled meetings with automatic transcription and intelligent action tracking"
              color="emerald"
              link="/calendar"
            />
            <CapabilityCard
              icon={FolderKanban}
              title="Project Lifecycle"
              description="Kanban boards tracking tasks assigned to humans and AI agents with full traceability"
              color="purple"
              link="/projects"
            />
            <CapabilityCard
              icon={FileText}
              title="Document Hub"
              description="Collaborative document management with AI co-editing and version control"
              color="cyan"
              link="/documents"
            />
            <CapabilityCard
              icon={MessageSquare}
              title="Team Chat"
              description="Seamless communication channels with AI agents and human team members"
              color="amber"
              link="/chat/general"
            />
            <CapabilityCard
              icon={Palette}
              title="Creative Canvas"
              description="Visual brainstorming and design collaboration with AI-powered suggestions"
              color="emerald"
              link="/canvas/1"
            />
            <CapabilityCard
              icon={Bot}
              title="AI Agent Management"
              description="Configure agents with custom LLMs, tools, and integrations for your workflow"
              color="purple"
              link="/ai-team"
            />
            <CapabilityCard
              icon={Plug}
              title="Enterprise Integrations"
              description="Connect Office 365, Jira, Slack, Teams, GitHub, and 20+ other services"
              color="cyan"
              link="/integrations"
            />
          </div>
        </div>
      </section>

      {/* Key Differentiators */}
      <section className="relative py-32 px-6 bg-gradient-to-b from-transparent via-white/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-4 leading-none" style={{ fontFamily: 'Archivo Black, sans-serif' }}>
              WHY AI AGENCY
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <DifferentiatorCard
              icon={TrendingUp}
              title="10x Faster Delivery"
              description="From messy inputs to structured project plans in minutes, not days. AI agents handle requirements extraction, design generation, and quality review automatically."
            />
            <DifferentiatorCard
              icon={CheckCircle2}
              title="100% Human Control"
              description="You approve every major decision. AI agents propose, analyze, and execute—but humans make the final call on budgets, designs, and project direction."
            />
            <DifferentiatorCard
              icon={Activity}
              title="Complete Transparency"
              description="Full audit trail of every AI action and human intervention. See exactly who did what, when, and why across your entire project lifecycle."
            />
          </div>
        </div>
      </section>

      {/* Quick Access */}
      <section className="relative py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="glass-card rounded-3xl p-12 border border-white/10 bg-gradient-to-br from-cyan-500/10 via-transparent to-amber-500/10">
            <div className="text-center mb-10">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4 leading-none" style={{ fontFamily: 'Archivo Black, sans-serif' }}>
                GET STARTED
              </h2>
              <p className="text-lg text-foreground/60" style={{ fontFamily: 'Source Serif 4, serif' }}>
                Jump into your workspace and start collaborating with AI agents
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                to="/projects/new"
                className="flex items-center justify-between px-6 py-4 rounded-xl bg-gradient-to-r from-cyan-500/20 to-cyan-500/5 border border-cyan-500/30 hover:from-cyan-500/30 transition-all group"
              >
                <div>
                  <div className="font-bold mb-1">New Project</div>
                  <div className="text-sm text-muted-foreground">Start from template or scratch</div>
                </div>
                <ArrowRight className="w-5 h-5 text-cyan-400 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/dashboard"
                className="flex items-center justify-between px-6 py-4 rounded-xl bg-gradient-to-r from-amber-500/20 to-amber-500/5 border border-amber-500/30 hover:from-amber-500/30 transition-all group"
              >
                <div>
                  <div className="font-bold mb-1">Dashboard</div>
                  <div className="text-sm text-muted-foreground">View active projects & activity</div>
                </div>
                <ArrowRight className="w-5 h-5 text-amber-400 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/ai-team"
                className="flex items-center justify-between px-6 py-4 rounded-xl bg-gradient-to-r from-emerald-500/20 to-emerald-500/5 border border-emerald-500/30 hover:from-emerald-500/30 transition-all group"
              >
                <div>
                  <div className="font-bold mb-1">AI Team</div>
                  <div className="text-sm text-muted-foreground">Configure your AI agents</div>
                </div>
                <ArrowRight className="w-5 h-5 text-emerald-400 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/integrations"
                className="flex items-center justify-between px-6 py-4 rounded-xl bg-gradient-to-r from-purple-500/20 to-purple-500/5 border border-purple-500/30 hover:from-purple-500/30 transition-all group"
              >
                <div>
                  <div className="font-bold mb-1">Integrations</div>
                  <div className="text-sm text-muted-foreground">Connect your tools</div>
                </div>
                <ArrowRight className="w-5 h-5 text-purple-400 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SystemStatCard({ icon: Icon, value, label, trend, color, link }: any) {
  const colors = {
    cyan: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 text-cyan-400',
    emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-400',
    amber: 'from-amber-500/20 to-amber-500/5 border-amber-500/30 text-amber-400',
    purple: 'from-purple-500/20 to-purple-500/5 border-purple-500/30 text-purple-400',
  };

  return (
    <Link to={link} className={`glass-card rounded-2xl p-6 border bg-gradient-to-br ${colors[color as keyof typeof colors]} hover:scale-105 transition-all group`}>
      <Icon className={`w-8 h-8 mb-4 ${colors[color as keyof typeof colors].split(' ').pop()}`} />
      <div className={`text-4xl font-black mb-1 ${colors[color as keyof typeof colors].split(' ').pop()}`} style={{ fontFamily: 'Archivo Black, sans-serif' }}>
        {value}
      </div>
      <div className="text-sm font-semibold mb-1">{label}</div>
      <div className="text-xs text-muted-foreground">{trend}</div>
    </Link>
  );
}

function CapabilityCard({ icon: Icon, title, description, color, link }: any) {
  const colors = {
    cyan: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 group-hover:border-cyan-500/50',
    amber: 'from-amber-500/20 to-amber-500/5 border-amber-500/30 group-hover:border-amber-500/50',
    emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 group-hover:border-emerald-500/50',
    purple: 'from-purple-500/20 to-purple-500/5 border-purple-500/30 group-hover:border-purple-500/50',
  };

  return (
    <Link to={link} className={`glass-card rounded-2xl p-6 border bg-gradient-to-br ${colors[color as keyof typeof colors]} hover:scale-105 transition-all group`}>
      <Icon className="w-10 h-10 mb-4 text-foreground group-hover:text-cyan-400 transition-colors" />
      <h3 className="text-xl font-black mb-2 group-hover:text-cyan-400 transition-colors" style={{ fontFamily: 'Archivo Black, sans-serif' }}>
        {title}
      </h3>
      <p className="text-sm text-foreground/60" style={{ fontFamily: 'Source Serif 4, serif' }}>
        {description}
      </p>
    </Link>
  );
}

function DifferentiatorCard({ icon: Icon, title, description }: any) {
  return (
    <div className="glass-card rounded-2xl p-8 border border-white/10 hover:border-cyan-500/30 transition-all">
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/20 to-amber-500/20 border border-cyan-500/30 flex items-center justify-center mb-6">
        <Icon className="w-7 h-7 text-cyan-400" />
      </div>
      <h3 className="text-2xl font-black mb-3" style={{ fontFamily: 'Archivo Black, sans-serif' }}>
        {title}
      </h3>
      <p className="text-foreground/60 leading-relaxed" style={{ fontFamily: 'Source Serif 4, serif' }}>
        {description}
      </p>
    </div>
  );
}

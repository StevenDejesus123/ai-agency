import { Link } from 'react-router';
import { FileText, TrendingUp, Users, Target, ArrowRight, BarChart3, GitBranch } from 'lucide-react';

export function BusinessDesign() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Business Design</h1>
          <p className="text-muted-foreground">Strategic Business Architecture & Implementation Plan</p>
        </div>
        <Link
          to="/technical-design/1"
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          Continue to Technical Design
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Executive Summary
            </h2>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                This business design addresses recurring assembly delays and quality issues at Plant 4 through a
                three-phase transformation initiative. The solution establishes real-time quality monitoring,
                automated drawing revision control, and cross-functional collaboration protocols.
              </p>
              <p>
                The initiative will reduce assembly delays from 2.5 hours to under 30 minutes per shift, decrease
                scrap rates from 4.8% to target 2.0%, and eliminate manual handoff errors. Expected ROI of 320%
                within 12 months with a total investment of $180K across all phases.
              </p>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Business Goals & Objectives</h2>
            <div className="space-y-3">
              <GoalCard
                title="Operational Excellence"
                metrics={['Reduce downtime by 85%', 'Decrease scrap rate from 4.8% to <2.0%', 'Improve throughput to 480 units/shift']}
                icon={Target}
              />
              <GoalCard
                title="Quality Improvement"
                metrics={['Real-time defect detection (<5 min lag)', 'Drawing revision accuracy: 100%', 'Eliminate manual tracking errors']}
                icon={TrendingUp}
              />
              <GoalCard
                title="Cross-Functional Collaboration"
                metrics={['Unified visibility across teams', 'Clear accountability protocols', 'Automated escalation workflows']}
                icon={Users}
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Current State vs. Future State</h2>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-semibold mb-4 text-red-400">Current State</h3>
                <div className="space-y-3">
                  <StateItem text="Manual drawing distribution to shop floor" type="pain" />
                  <StateItem text="Quality issues detected end-of-shift only" type="pain" />
                  <StateItem text="2.5 hours unplanned downtime per shift" type="pain" />
                  <StateItem text="4.8% scrap rate (140% above target)" type="pain" />
                  <StateItem text="No cross-shift visibility or handoff protocol" type="pain" />
                  <StateItem text="$180K/month in lost productivity" type="pain" />
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold mb-4 text-emerald-400">Future State</h3>
                <div className="space-y-3">
                  <StateItem text="Automated revision sync (real-time)" type="opportunity" />
                  <StateItem text="Real-time quality alerts (<5 min detection)" type="opportunity" />
                  <StateItem text="<30 min downtime per shift (85% reduction)" type="opportunity" />
                  <StateItem text="2.0% or lower scrap rate (target achieved)" type="opportunity" />
                  <StateItem text="Digital task tracking with full traceability" type="opportunity" />
                  <StateItem text="$140K/month savings (projected)" type="opportunity" />
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Process Flow Visualization</h2>
            <div className="space-y-4">
              <ProcessStep
                phase="1. Issue Detection"
                description="Real-time sensors detect quality deviation or assembly delay"
                systems={['MES Integration', 'Quality Sensors', 'Alert Engine']}
              />
              <ProcessStep
                phase="2. Automated Analysis"
                description="AI analyzes root cause, checks drawing revisions, reviews shift history"
                systems={['AI Analytics', 'Drawing Database', 'Historical Data']}
              />
              <ProcessStep
                phase="3. Team Notification"
                description="Relevant teams (production, maintenance, quality) alerted based on issue type"
                systems={['Notification System', 'Escalation Workflow', 'Mobile App']}
              />
              <ProcessStep
                phase="4. Collaborative Resolution"
                description="Cross-functional team resolves issue using shared visibility and digital handoff"
                systems={['Task Tracker', 'Communication Hub', 'Approval Workflow']}
              />
              <ProcessStep
                phase="5. Continuous Improvement"
                description="Pattern analysis identifies recurring issues for preventive action"
                systems={['Analytics Dashboard', 'Trend Detection', 'Reporting']}
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Phased Implementation Roadmap</h2>
            <div className="space-y-4">
              <PhaseCard
                phase="Phase 1"
                duration="Weeks 1-6"
                budget="$80K"
                deliverables={[
                  'Real-time quality monitoring system',
                  'MES integration for production data',
                  'Automated alert system (email + mobile)',
                  'Initial analytics dashboard'
                ]}
                status="in-planning"
              />
              <PhaseCard
                phase="Phase 2"
                duration="Weeks 7-12"
                budget="$60K"
                deliverables={[
                  'Drawing revision sync automation',
                  'Cross-shift digital handoff system',
                  'Root cause analysis module',
                  'Mobile app for shop floor access'
                ]}
                status="pending"
              />
              <PhaseCard
                phase="Phase 3"
                duration="Weeks 13-18"
                budget="$40K"
                deliverables={[
                  'AI-powered predictive maintenance',
                  'Supplier quality integration',
                  'Advanced pattern detection',
                  'Executive reporting dashboard'
                ]}
                status="pending"
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">ROI & Business Impact</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-sm font-semibold">Costs</h3>
                <CostItem label="Phase 1 Implementation" amount="$80,000" />
                <CostItem label="Phase 2 Implementation" amount="$60,000" />
                <CostItem label="Phase 3 Implementation" amount="$40,000" />
                <CostItem label="Annual Support & Licensing" amount="$24,000" />
                <div className="pt-3 border-t border-white/10">
                  <CostItem label="Total Year 1 Investment" amount="$204,000" bold />
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-sm font-semibold">Benefits (Annual)</h3>
                <BenefitItem label="Reduced Scrap Waste" amount="$420,000" />
                <BenefitItem label="Increased Throughput" amount="$280,000" />
                <BenefitItem label="Reduced Downtime" amount="$180,000" />
                <BenefitItem label="Labor Efficiency Gains" amount="$75,000" />
                <div className="pt-3 border-t border-white/10">
                  <BenefitItem label="Total Annual Benefit" amount="$955,000" bold />
                </div>
              </div>
            </div>
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Net ROI (Year 1)</span>
                <span className="text-2xl font-bold text-emerald-400">+320%</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Payback period: 3.2 months</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Document Status</h3>
            <div className="space-y-3">
              <StatusItem label="Completeness" value={94} />
              <StatusItem label="Stakeholder Alignment" value={88} />
              <StatusItem label="Data Quality" value={91} />
              <StatusItem label="Risk Assessment" value={86} />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Key Stakeholders</h3>
            <div className="space-y-2">
              <StakeholderBadge name="James Miller" role="Executive Sponsor" />
              <StakeholderBadge name="Sarah Chen" role="Implementation Lead" />
              <StakeholderBadge name="Tom Anderson" role="Budget Approval" />
              <StakeholderBadge name="David Kim" role="Technical Liaison" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Risk Register</h3>
            <div className="space-y-2">
              <RiskBadge risk="Vendor Delays" severity="medium" mitigation="Pre-qualified vendors" />
              <RiskBadge risk="User Adoption" severity="medium" mitigation="Training program" />
              <RiskBadge risk="Integration Issues" severity="low" mitigation="Phased rollout" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Source Traceability</h3>
            <div className="space-y-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <FileText className="w-3 h-3 text-cyan-400" />
                <span>Meeting transcript (Apr 14)</span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="w-3 h-3 text-purple-400" />
                <span>Requirements analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="w-3 h-3 text-emerald-400" />
                <span>Financial data (Q1 2026)</span>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Version Control</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Version</span>
                <span className="font-mono">1.2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Updated</span>
                <span>Apr 14, 2026</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Author</span>
                <span>Business Architect AI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GoalCard({ title, metrics, icon: Icon }: any) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5 text-cyan-400" />
        </div>
        <h3 className="text-sm font-semibold flex-1">{title}</h3>
      </div>
      <div className="ml-13 space-y-1">
        {metrics.map((metric: string, i: number) => (
          <div key={i} className="flex items-start gap-2">
            <div className="w-1 h-1 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
            <p className="text-sm text-muted-foreground">{metric}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function StateItem({ text, type }: any) {
  const config = type === 'pain'
    ? { icon: '×', color: 'text-red-400', bg: 'bg-red-500/5' }
    : { icon: '✓', color: 'text-emerald-400', bg: 'bg-emerald-500/5' };

  return (
    <div className={`flex items-start gap-2 p-2 rounded-lg ${config.bg}`}>
      <span className={`${config.color} font-bold`}>{config.icon}</span>
      <p className="text-sm text-muted-foreground flex-1">{text}</p>
    </div>
  );
}

function ProcessStep({ phase, description, systems }: any) {
  return (
    <div className="relative pl-8 pb-4 last:pb-0">
      <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center">
        <GitBranch className="w-3 h-3 text-white" />
      </div>
      <div className="absolute left-3 top-6 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 to-purple-500/50"></div>
      <div className="p-4 rounded-xl bg-white/5 border border-white/10">
        <h4 className="text-sm font-semibold mb-2">{phase}</h4>
        <p className="text-sm text-muted-foreground mb-3">{description}</p>
        <div className="flex flex-wrap gap-2">
          {systems.map((sys: string) => (
            <span key={sys} className="px-2 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs">
              {sys}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function PhaseCard({ phase, duration, budget, deliverables, status }: any) {
  const statusConfig = {
    'in-planning': { bg: 'from-cyan-500/20 to-purple-500/20', border: 'border-cyan-500/30' },
    'pending': { bg: 'from-white/5 to-white/5', border: 'border-white/10' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];

  return (
    <div className={`p-5 rounded-xl bg-gradient-to-br ${config.bg} border ${config.border}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold mb-1">{phase}</h3>
          <p className="text-sm text-muted-foreground">{duration} • {budget}</p>
        </div>
        {status === 'in-planning' && (
          <span className="px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs font-medium">
            In Planning
          </span>
        )}
      </div>
      <div className="space-y-2">
        {deliverables.map((item: string, i: number) => (
          <div key={i} className="flex items-start gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 flex-shrink-0"></div>
            <p className="text-sm text-muted-foreground">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CostItem({ label, amount, bold }: any) {
  return (
    <div className="flex items-center justify-between">
      <span className={`text-sm ${bold ? 'font-semibold' : 'text-muted-foreground'}`}>{label}</span>
      <span className={`text-sm ${bold ? 'font-bold text-red-400' : 'text-muted-foreground'}`}>{amount}</span>
    </div>
  );
}

function BenefitItem({ label, amount, bold }: any) {
  return (
    <div className="flex items-center justify-between">
      <span className={`text-sm ${bold ? 'font-semibold' : 'text-muted-foreground'}`}>{label}</span>
      <span className={`text-sm ${bold ? 'font-bold text-emerald-400' : 'text-muted-foreground'}`}>{amount}</span>
    </div>
  );
}

function StatusItem({ label, value }: any) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="text-sm font-bold text-cyan-400">{value}%</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
}

function StakeholderBadge({ name, role }: any) {
  return (
    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
      <p className="text-sm font-medium">{name}</p>
      <p className="text-xs text-muted-foreground">{role}</p>
    </div>
  );
}

function RiskBadge({ risk, severity, mitigation }: any) {
  const severityConfig = {
    low: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400' },
    medium: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400' },
  };

  const config = severityConfig[severity as keyof typeof severityConfig];

  return (
    <div className={`p-3 rounded-lg ${config.bg} border ${config.border}`}>
      <div className="flex items-center justify-between mb-1">
        <p className="text-sm font-medium">{risk}</p>
        <span className={`text-xs ${config.text} uppercase`}>{severity}</span>
      </div>
      <p className="text-xs text-muted-foreground">{mitigation}</p>
    </div>
  );
}

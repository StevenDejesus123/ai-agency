import { Link } from 'react-router';
import { FileText, AlertTriangle, CheckCircle, Users, ArrowRight, Activity, Link as LinkIcon } from 'lucide-react';

export function IntakeAnalysis() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">AI Intake Analysis</h1>
          <p className="text-muted-foreground">Plant 4 Assembly Delay and Quality Loss Review</p>
        </div>
        <Link
          to="/clarification/1"
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          Continue to Clarification
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">Project Brief Summary</h2>
              <div className="flex items-center gap-2">
                <div className="px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs font-medium">
                  Analysis Complete
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h3 className="text-sm font-semibold mb-2">Problem Statement</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Plant 4 is experiencing recurring assembly delays with an average of 2.5 hours per shift,
                  increased scrap rates from 2.1% to 4.8% over the past quarter, and unclear accountability
                  between maintenance, production, and supplier quality teams. The financial impact is estimated
                  at $180K/month in lost productivity and material waste.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h3 className="text-sm font-semibold mb-2">Primary Objectives</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    Reduce assembly delays to &lt;30 minutes per shift
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    Return scrap rate to target of 2.0% or below
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    Establish clear ownership and escalation protocols
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    Implement preventive measures to avoid recurrence
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h3 className="text-sm font-semibold mb-2">Relevant Departments</h3>
                <div className="flex flex-wrap gap-2">
                  {['Manufacturing Operations', 'Maintenance', 'Quality Assurance', 'Supplier Management', 'Production Planning'].map((dept) => (
                    <span key={dept} className="px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-sm">
                      {dept}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Extracted Requirements</h2>

            <div className="space-y-3">
              <RequirementCard
                id="REQ-001"
                text="Real-time visibility into assembly line status and bottleneck locations"
                category="Operational"
                confidence={94}
              />
              <RequirementCard
                id="REQ-002"
                text="Integration with existing MES system for production data capture"
                category="Technical"
                confidence={87}
              />
              <RequirementCard
                id="REQ-003"
                text="Automated alert system for quality deviations exceeding 3%"
                category="Quality"
                confidence={91}
              />
              <RequirementCard
                id="REQ-004"
                text="Root cause analysis capability for recurring failure patterns"
                category="Analytics"
                confidence={88}
              />
              <RequirementCard
                id="REQ-005"
                text="Role-based access control for maintenance, production, and quality teams"
                category="Security"
                confidence={85}
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Detected Risks</h2>

            <div className="space-y-3">
              <RiskCard
                title="Data Integration Complexity"
                description="Multiple legacy systems (MES, ERP, QMS) may require custom integration work"
                severity="high"
                impact="Technical implementation timeline may extend by 2-3 weeks"
              />
              <RiskCard
                title="Stakeholder Alignment"
                description="Production and maintenance teams have historically had different priorities and metrics"
                severity="medium"
                impact="May require executive sponsorship to ensure cross-functional cooperation"
              />
              <RiskCard
                title="Budget Constraints"
                description="No explicit budget allocation mentioned for automation or system upgrades"
                severity="medium"
                impact="Solution scope may need to be phased based on available funding"
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Source Traceability</h2>

            <div className="space-y-3">
              <SourceCard
                source="Production Meeting - April 10.txt"
                excerpts={[
                  "Line 4 had 3 unplanned stops yesterday, totaling 2.5 hours downtime",
                  "Scrap rate has been climbing - we're at 4.8% this week",
                  "Need better communication between shifts about ongoing issues"
                ]}
                references={["REQ-001", "REQ-003"]}
              />
              <SourceCard
                source="Maintenance Review Call.txt"
                excerpts={[
                  "We don't get notified about quality issues until end of shift",
                  "Current system doesn't track which components are causing most failures"
                ]}
                references={["REQ-003", "REQ-004"]}
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-medium mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" />
              AI Confidence Score
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Overall</span>
                  <span className="text-2xl font-bold text-cyan-400">87%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[87%] bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"></div>
                </div>
              </div>

              <div className="pt-4 space-y-3 border-t border-white/10">
                <ConfidenceItem label="Requirements Extraction" score={94} />
                <ConfidenceItem label="Risk Identification" score={86} />
                <ConfidenceItem label="Department Mapping" score={91} />
                <ConfidenceItem label="Source Attribution" score={78} />
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-medium mb-4 flex items-center gap-2">
              <Users className="w-4 h-4 text-purple-400" />
              Active Agents
            </h3>
            <div className="space-y-3">
              <AgentCard name="Intake Analyst" status="completed" task="Requirements extraction" />
              <AgentCard name="Department Mapper" status="completed" task="Stakeholder identification" />
              <AgentCard name="Reviewer" status="in-progress" task="Validating findings" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-medium mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Missing Information
            </h3>
            <div className="space-y-3">
              <MissingItem text="Target production volume per shift" />
              <MissingItem text="Current MES/ERP system versions" />
              <MissingItem text="Supplier SLA agreements" />
              <MissingItem text="Quality acceptance criteria" />
              <MissingItem text="Drawing version control ownership" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-medium mb-4">Suggested Next Steps</h3>
            <div className="space-y-2">
              <NextStepItem step="Address 5 missing information items" />
              <NextStepItem step="Schedule cross-functional discovery meeting" />
              <NextStepItem step="Review requirements with stakeholders" />
              <NextStepItem step="Proceed to business & technical design" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RequirementCard({ id, text, category, confidence }: any) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-muted-foreground">{id}</span>
          <span className="px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-400 text-xs">
            {category}
          </span>
        </div>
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
      <p className="text-sm leading-relaxed">{text}</p>
    </div>
  );
}

function RiskCard({ title, description, severity, impact }: any) {
  const severityConfig = {
    high: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400' },
    medium: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400' },
    low: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400' },
  };

  const config = severityConfig[severity as keyof typeof severityConfig];

  return (
    <div className={`p-4 rounded-xl ${config.bg} border ${config.border}`}>
      <div className="flex items-start justify-between mb-2">
        <h4 className={`text-sm font-semibold ${config.text}`}>{title}</h4>
        <span className={`px-2 py-0.5 rounded-full ${config.bg} border ${config.border} ${config.text} text-xs uppercase`}>
          {severity}
        </span>
      </div>
      <p className="text-sm text-muted-foreground mb-2">{description}</p>
      <p className="text-xs text-muted-foreground/80 italic">Impact: {impact}</p>
    </div>
  );
}

function SourceCard({ source, excerpts, references }: any) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-center gap-2 mb-3">
        <FileText className="w-4 h-4 text-cyan-400" />
        <h4 className="text-sm font-semibold">{source}</h4>
      </div>
      <div className="space-y-2 mb-3">
        {excerpts.map((excerpt: string, i: number) => (
          <div key={i} className="pl-3 border-l-2 border-cyan-500/30">
            <p className="text-xs text-muted-foreground italic">"{excerpt}"</p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <LinkIcon className="w-3 h-3 text-purple-400" />
        <div className="flex gap-1">
          {references.map((ref: string) => (
            <span key={ref} className="text-xs text-purple-400 font-mono">{ref}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ConfidenceItem({ label, score }: any) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-xs font-medium">{score}%</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
          style={{ width: `${score}%` }}
        ></div>
      </div>
    </div>
  );
}

function AgentCard({ name, status, task }: any) {
  const statusConfig = {
    completed: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400' },
    'in-progress': { bg: 'bg-cyan-500/10', border: 'border-cyan-500/30', text: 'text-cyan-400' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];

  return (
    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-medium">{name}</p>
        <div className={`px-2 py-0.5 rounded-full ${config.bg} border ${config.border} ${config.text} text-xs`}>
          {status === 'completed' ? 'Done' : 'Active'}
        </div>
      </div>
      <p className="text-xs text-muted-foreground">{task}</p>
    </div>
  );
}

function MissingItem({ text }: any) {
  return (
    <div className="flex items-start gap-2 p-2 rounded-lg bg-amber-500/5">
      <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
      <p className="text-sm text-muted-foreground">{text}</p>
    </div>
  );
}

function NextStepItem({ step }: any) {
  return (
    <div className="flex items-start gap-2">
      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
      <p className="text-sm text-muted-foreground">{step}</p>
    </div>
  );
}

import { Link } from 'react-router';
import { CheckCircle, AlertCircle, Users, FileText, ArrowRight, Quote } from 'lucide-react';

export function MeetingSummary() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Meeting Summary</h1>
          <p className="text-muted-foreground">Cross-Functional Discovery Session • April 14, 2026</p>
        </div>
        <Link
          to="/business-design/1"
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          Generate Artifacts
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Executive Summary</h2>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                The cross-functional team identified three primary root causes for Plant 4 assembly delays and quality issues:
                (1) Drawing revision mismatch between engineering and shop floor, (2) Lack of real-time quality monitoring and alerting,
                and (3) Insufficient cross-shift communication protocols. The team aligned on a phased implementation approach with
                an approved budget of up to $150K for Phase 1 automation improvements.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4">
                <StatBox label="Duration" value="90 min" />
                <StatBox label="Participants" value="6/8" />
                <StatBox label="Decisions Made" value="8" />
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Confirmed Requirements</h2>
            <div className="space-y-3">
              <RequirementItem
                id="REQ-001"
                text="Real-time quality monitoring system with automated alerts when scrap exceeds 3%"
                status="confirmed"
                source="Lisa Wang, Mike Torres"
              />
              <RequirementItem
                id="REQ-002"
                text="Automated drawing revision synchronization between engineering and production floor"
                status="confirmed"
                source="David Kim, Sarah Chen"
              />
              <RequirementItem
                id="REQ-003"
                text="Integration with existing Siemens MES (Opcenter v2021.2) and SAP S/4HANA"
                status="confirmed"
                source="Emma Davis (via email)"
              />
              <RequirementItem
                id="REQ-004"
                text="Cross-shift handoff protocol with digital task tracking and escalation workflow"
                status="confirmed"
                source="Sarah Chen, Mike Torres"
              />
              <RequirementItem
                id="REQ-005"
                text="Root cause analysis dashboard showing failure patterns by line, shift, and component"
                status="confirmed"
                source="James Miller, Lisa Wang"
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Decisions Made</h2>
            <div className="space-y-3">
              <DecisionItem
                decision="Engineering owns drawing version control and distribution to production"
                owner="David Kim (Engineering Manager)"
                deadline="Immediate"
                impact="Resolves current Revision C/D mismatch causing quality issues"
              />
              <DecisionItem
                decision="Implement Phase 1: Real-time quality monitoring with MES integration"
                owner="Sarah Chen + IT Team"
                deadline="6 weeks"
                impact="Reduce detection lag from 8 hours to <5 minutes"
              />
              <DecisionItem
                decision="Budget approval for $150K CAPEX (automated monitoring + drawing sync system)"
                owner="Tom Anderson (Finance) + James Miller"
                deadline="Approved"
                impact="Enables automated solution vs. manual process improvements"
              />
              <DecisionItem
                decision="Establish weekly cross-functional review until metrics stabilize"
                owner="James Miller"
                deadline="Starting next week"
                impact="Ensures accountability and rapid issue resolution"
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Unresolved Items</h2>
            <div className="space-y-3">
              <UnresolvedItem
                item="Selection of quality monitoring system vendor (3 vendors under consideration)"
                action="IT team to complete vendor evaluation by April 21"
                priority="high"
              />
              <UnresolvedItem
                item="Detailed network infrastructure assessment for real-time data transmission"
                action="Network team to provide latency analysis by April 18"
                priority="medium"
              />
              <UnresolvedItem
                item="Training plan for production and maintenance staff on new systems"
                action="HR + Operations to draft training curriculum"
                priority="medium"
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Key Quotes & Evidence</h2>
            <div className="space-y-3">
              <QuoteItem
                speaker="Lisa Wang"
                role="Quality Engineer"
                quote="We're still using Revision C drawings on the floor, but suppliers switched to Revision D last month. That mismatch is causing some of the quality variance."
                context="Identified during bottleneck discussion at 10:17 AM"
              />
              <QuoteItem
                speaker="Mike Torres"
                role="Maintenance Manager"
                quote="We don't get alerted to quality issues until the end of shift. By then, we've already produced hundreds of defective units."
                context="Highlighted need for real-time monitoring at 10:16 AM"
              />
              <QuoteItem
                speaker="Tom Anderson"
                role="Finance Director"
                quote="The financial impact is significant - we're looking at $180K per month in lost productivity and scrap."
                context="Established business case urgency at 10:21 AM"
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Action Items</h2>
            <div className="space-y-3">
              <ActionItem
                task="Complete vendor evaluation for quality monitoring system"
                owner="Emma Davis (IT Manager)"
                deadline="April 21"
                status="pending"
              />
              <ActionItem
                task="Implement drawing revision sync process (manual interim solution)"
                owner="David Kim (Engineering)"
                deadline="April 18"
                status="in-progress"
              />
              <ActionItem
                task="Provide network latency analysis for MES integration"
                owner="Network Engineering Team"
                deadline="April 18"
                status="pending"
              />
              <ActionItem
                task="Draft Phase 1 technical specification"
                owner="Technical Designer (AI Agent)"
                deadline="April 17"
                status="scheduled"
              />
              <ActionItem
                task="Schedule executive CAPEX approval meeting"
                owner="Tom Anderson"
                deadline="April 16"
                status="completed"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Meeting Metrics</h3>
            <div className="space-y-4">
              <MetricItem label="Attendance" value="75%" detail="6 of 8 attendees" />
              <MetricItem label="Objectives Met" value="100%" detail="All agenda items covered" />
              <MetricItem label="Requirements Confirmed" value="5" detail="All critical items" />
              <MetricItem label="Decisions Recorded" value="8" detail="4 major, 4 minor" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">AI Review Status</h3>
            <div className="space-y-3">
              <ReviewStatusItem label="Transcript Accuracy" status="verified" score={98} />
              <ReviewStatusItem label="Requirement Extraction" status="verified" score={94} />
              <ReviewStatusItem label="Decision Capture" status="verified" score={96} />
              <ReviewStatusItem label="Action Item Assignment" status="pending" score={null} />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Impact on Downstream Design</h3>
            <div className="space-y-3">
              <ImpactItem
                area="Business Design"
                impact="Ready to proceed - all business objectives clarified"
                status="ready"
              />
              <ImpactItem
                area="Technical Design"
                impact="Can begin with confirmed MES/ERP integration requirements"
                status="ready"
              />
              <ImpactItem
                area="Financial Analysis"
                impact="Budget approved, ROI model can be finalized"
                status="ready"
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Next Steps</h3>
            <div className="space-y-2">
              <NextStepButton text="Generate Business Design" variant="primary" />
              <NextStepButton text="Generate Technical Design" variant="primary" />
              <NextStepButton text="Export Meeting Notes (PDF)" variant="secondary" />
              <NextStepButton text="Send Summary to Participants" variant="secondary" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatBox({ label, value }: any) {
  return (
    <div className="p-3 rounded-xl bg-white/5 border border-white/10">
      <p className="text-2xl font-bold text-cyan-400 mb-1">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

function RequirementItem({ id, text, status, source }: any) {
  return (
    <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
      <div className="flex items-start justify-between mb-2">
        <span className="text-xs font-mono text-muted-foreground">{id}</span>
        <CheckCircle className="w-4 h-4 text-emerald-400" />
      </div>
      <p className="text-sm mb-2">{text}</p>
      <p className="text-xs text-muted-foreground">Source: {source}</p>
    </div>
  );
}

function DecisionItem({ decision, owner, deadline, impact }: any) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-all">
      <div className="flex items-start gap-3 mb-3">
        <div className="w-6 h-6 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
          <CheckCircle className="w-4 h-4 text-purple-400" />
        </div>
        <p className="text-sm flex-1">{decision}</p>
      </div>
      <div className="ml-9 space-y-1">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Users className="w-3 h-3" />
          <span>{owner}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium">Deadline:</span>
          <span>{deadline}</span>
        </div>
        <p className="text-xs text-muted-foreground italic">Impact: {impact}</p>
      </div>
    </div>
  );
}

function UnresolvedItem({ item, action, priority }: any) {
  const priorityConfig = {
    high: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400' },
    medium: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400' },
  };

  const config = priorityConfig[priority as keyof typeof priorityConfig];

  return (
    <div className={`p-4 rounded-xl ${config.bg} border ${config.border}`}>
      <div className="flex items-start justify-between mb-2">
        <p className="text-sm flex-1">{item}</p>
        <span className={`px-2 py-0.5 rounded-full ${config.bg} border ${config.border} ${config.text} text-xs uppercase flex-shrink-0`}>
          {priority}
        </span>
      </div>
      <p className="text-xs text-muted-foreground">Action: {action}</p>
    </div>
  );
}

function QuoteItem({ speaker, role, quote, context }: any) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-start gap-3">
        <Quote className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-1" />
        <div className="flex-1">
          <p className="text-sm italic mb-3 leading-relaxed">"{quote}"</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium">{speaker}</p>
              <p className="text-xs text-muted-foreground">{role}</p>
            </div>
            <p className="text-xs text-muted-foreground">{context}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionItem({ task, owner, deadline, status }: any) {
  const statusConfig = {
    completed: { icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
    'in-progress': { icon: AlertCircle, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/30' },
    pending: { icon: AlertCircle, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
    scheduled: { icon: FileText, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/30' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];
  const Icon = config.icon;

  return (
    <div className={`p-3 rounded-xl ${config.bg} border ${config.border}`}>
      <div className="flex items-start gap-3">
        <Icon className={`w-4 h-4 ${config.color} mt-0.5 flex-shrink-0`} />
        <div className="flex-1">
          <p className="text-sm mb-2">{task}</p>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{owner}</span>
            <span>Due: {deadline}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricItem({ label, value, detail }: any) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="text-lg font-bold text-cyan-400">{value}</span>
      </div>
      <p className="text-xs text-muted-foreground">{detail}</p>
    </div>
  );
}

function ReviewStatusItem({ label, status, score }: any) {
  return (
    <div className="flex items-center justify-between p-2 rounded-lg bg-white/5">
      <span className="text-sm text-muted-foreground">{label}</span>
      {status === 'verified' ? (
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-emerald-400">{score}%</span>
          <CheckCircle className="w-4 h-4 text-emerald-400" />
        </div>
      ) : (
        <span className="text-xs text-amber-400">Pending</span>
      )}
    </div>
  );
}

function ImpactItem({ area, impact, status }: any) {
  const statusConfig = {
    ready: { icon: CheckCircle, color: 'text-emerald-400' },
    blocked: { icon: AlertCircle, color: 'text-amber-400' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];
  const Icon = config.icon;

  return (
    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
      <div className="flex items-start gap-2 mb-2">
        <Icon className={`w-4 h-4 ${config.color} mt-0.5 flex-shrink-0`} />
        <p className="text-sm font-medium flex-1">{area}</p>
      </div>
      <p className="text-xs text-muted-foreground ml-6">{impact}</p>
    </div>
  );
}

function NextStepButton({ text, variant }: any) {
  return (
    <button
      className={`
        w-full px-4 py-2 rounded-xl text-sm font-medium transition-all
        ${variant === 'primary'
          ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 hover:from-cyan-500/30 hover:to-purple-500/30'
          : 'bg-white/5 border border-white/10 hover:bg-white/10'
        }
      `}
    >
      {text}
    </button>
  );
}

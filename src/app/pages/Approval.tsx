import { Link } from 'react-router';
import { Shield, CheckCircle, Clock, Users, FileText, ArrowRight, AlertCircle } from 'lucide-react';

export function Approval() {
  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Approval & Governance</h1>
          <p className="text-muted-foreground">Stakeholder Review & Sign-Off Process</p>
        </div>
        <Link
          to="/export/1"
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          Continue to Export
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Approval Workflow</h2>

            <div className="space-y-4">
              <ApprovalStage
                stage="1. Technical Review"
                status="approved"
                approvers={[
                  { name: 'David Kim', role: 'Engineering Manager', status: 'approved', timestamp: 'Apr 14, 10:30 AM' },
                  { name: 'Emma Davis', role: 'IT Manager', status: 'approved', timestamp: 'Apr 14, 11:15 AM' },
                ]}
                comments="Technical architecture approved. Integration approach is sound."
              />

              <ApprovalStage
                stage="2. Business & Financial Review"
                status="approved"
                approvers={[
                  { name: 'James Miller', role: 'Plant Manager', status: 'approved', timestamp: 'Apr 14, 2:00 PM' },
                  { name: 'Tom Anderson', role: 'Finance Director', status: 'approved', timestamp: 'Apr 14, 2:45 PM' },
                ]}
                comments="Business case is strong. CAPEX approval granted for Phase 1 ($80K)."
              />

              <ApprovalStage
                stage="3. Quality & Compliance Review"
                status="pending"
                approvers={[
                  { name: 'Lisa Wang', role: 'Quality Engineer', status: 'pending', timestamp: null },
                  { name: 'Rachel Adams', role: 'Supplier Quality Manager', status: 'approved', timestamp: 'Apr 14, 3:20 PM' },
                ]}
                comments="Awaiting final sign-off from Quality Engineering on drawing review process."
              />

              <ApprovalStage
                stage="4. Executive Approval"
                status="pending"
                approvers={[
                  { name: 'Michael Chen', role: 'VP Operations', status: 'pending', timestamp: null },
                ]}
                comments="Scheduled for review on Apr 15. Pending completion of Stage 3."
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Governance Policies</h2>
            <div className="space-y-3">
              <PolicyCard
                title="CAPEX Approval Threshold"
                description="Investments over $100K require VP approval. Investments over $500K require executive committee approval."
                status="compliant"
                details="Total CAPEX: $180K (requires VP approval - in progress)"
              />
              <PolicyCard
                title="Cross-Functional Sign-Off"
                description="Projects impacting multiple departments require sign-off from all affected department heads."
                status="compliant"
                details="5 of 6 department heads have approved. Quality pending."
              />
              <PolicyCard
                title="Risk Acknowledgment"
                description="All identified risks must be documented and acknowledged by project sponsor."
                status="compliant"
                details="4 risks documented and acknowledged by James Miller"
              />
              <PolicyCard
                title="Technical Traceability"
                description="All requirements must be traceable from source to implementation."
                status="warning"
                details="24 of 26 requirements fully traced. 2 gaps identified in consistency check."
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Risk Acknowledgment</h2>
            <div className="space-y-3">
              <RiskAckCard
                risk="Implementation Delays"
                impact="Medium"
                acknowledged={true}
                acknowledgedBy="James Miller"
                date="Apr 14, 2026"
              />
              <RiskAckCard
                risk="Integration Complexity"
                impact="Medium"
                acknowledged={true}
                acknowledgedBy="Tom Anderson"
                date="Apr 14, 2026"
              />
              <RiskAckCard
                risk="User Adoption Challenges"
                impact="Low"
                acknowledged={true}
                acknowledgedBy="Sarah Chen"
                date="Apr 14, 2026"
              />
              <RiskAckCard
                risk="Vendor Licensing Increases"
                impact="Low"
                acknowledged={true}
                acknowledgedBy="Tom Anderson"
                date="Apr 14, 2026"
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Comments & Requested Changes</h2>
            <div className="space-y-4">
              <CommentThread
                author="Lisa Wang"
                role="Quality Engineer"
                timestamp="Apr 14, 4:15 PM"
                comment="Before I can approve, I need confirmation that the drawing revision sync process includes notification to supplier quality team. This is critical for our supplier management workflow."
                status="open"
              />
              <CommentThread
                author="David Kim"
                role="Engineering Manager"
                timestamp="Apr 14, 4:45 PM"
                comment="@Lisa Wang - Confirmed. The drawing sync service includes automated notifications to supplier portal. See Technical Design Section 4.2 'Integration Points'."
                status="resolved"
                resolvedBy="System"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4 text-cyan-400" />
              Overall Status
            </h3>
            <div className="text-center mb-6">
              <div className="text-4xl font-bold text-amber-400 mb-2">In Review</div>
              <p className="text-xs text-muted-foreground">2 approvals pending</p>
            </div>

            <div className="space-y-3">
              <StatusMetric label="Approved" value="6/8" color="emerald" />
              <StatusMetric label="Pending" value="2" color="amber" />
              <StatusMetric label="Rejected" value="0" color="red" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Final Readiness Score</h3>
            <div className="text-center mb-4">
              <div className="text-4xl font-bold text-cyan-400 mb-2">89%</div>
              <p className="text-xs text-muted-foreground">Ready for final approval</p>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full w-[89%] bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"></div>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Will reach 95%+ when all approvals complete
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Approval Timeline</h3>
            <div className="space-y-3">
              <TimelineItem date="Apr 14" event="Technical reviews completed" status="completed" />
              <TimelineItem date="Apr 14" event="Business & financial approved" status="completed" />
              <TimelineItem date="Apr 14-15" event="Quality sign-off pending" status="in-progress" />
              <TimelineItem date="Apr 15" event="Executive review scheduled" status="pending" />
              <TimelineItem date="Apr 16" event="Target final approval" status="pending" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Audit Log</h3>
            <div className="space-y-2 text-xs">
              <AuditEntry time="4:45 PM" action="Comment added by D. Kim" />
              <AuditEntry time="4:15 PM" action="Comment added by L. Wang" />
              <AuditEntry time="3:20 PM" action="Approved by R. Adams" />
              <AuditEntry time="2:45 PM" action="Approved by T. Anderson" />
              <AuditEntry time="2:00 PM" action="Approved by J. Miller" />
              <AuditEntry time="11:15 AM" action="Approved by E. Davis" />
              <AuditEntry time="10:30 AM" action="Approved by D. Kim" />
              <AuditEntry time="10:00 AM" action="Workflow submitted for approval" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Actions</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm hover:bg-white/10 transition-all">
                Send Reminder to Pending Approvers
              </button>
              <button className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm hover:bg-white/10 transition-all">
                View Full Approval History
              </button>
              <button className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm hover:bg-white/10 transition-all">
                Export Approval Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ApprovalStage({ stage, status, approvers, comments }: any) {
  const statusConfig = {
    approved: { bg: 'from-emerald-500/20 to-emerald-500/5', border: 'border-emerald-500/30', icon: CheckCircle, iconColor: 'text-emerald-400' },
    pending: { bg: 'from-amber-500/20 to-amber-500/5', border: 'border-amber-500/30', icon: Clock, iconColor: 'text-amber-400' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];
  const Icon = config.icon;

  return (
    <div className={`p-5 rounded-xl bg-gradient-to-br ${config.bg} border ${config.border}`}>
      <div className="flex items-start gap-4">
        <Icon className={`w-6 h-6 ${config.iconColor} flex-shrink-0 mt-1`} />
        <div className="flex-1">
          <h3 className="text-sm font-semibold mb-4">{stage}</h3>
          <div className="space-y-3 mb-4">
            {approvers.map((approver: any) => (
              <ApproverStatus key={approver.name} {...approver} />
            ))}
          </div>
          {comments && (
            <div className="p-3 rounded-lg bg-white/5 border border-white/10">
              <p className="text-xs text-muted-foreground italic">{comments}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ApproverStatus({ name, role, status, timestamp }: any) {
  const statusConfig = {
    approved: { icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
    pending: { icon: Clock, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];
  const Icon = config.icon;

  return (
    <div className={`flex items-center justify-between p-3 rounded-lg ${config.bg} border ${config.border}`}>
      <div className="flex-1">
        <p className="text-sm font-medium mb-1">{name}</p>
        <p className="text-xs text-muted-foreground">{role}</p>
      </div>
      <div className="text-right">
        <Icon className={`w-5 h-5 ${config.color} ml-auto mb-1`} />
        {timestamp && <p className="text-xs text-muted-foreground">{timestamp}</p>}
      </div>
    </div>
  );
}

function PolicyCard({ title, description, status, details }: any) {
  const statusConfig = {
    compliant: { icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
    warning: { icon: AlertCircle, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];
  const Icon = config.icon;

  return (
    <div className={`p-4 rounded-xl ${config.bg} border ${config.border}`}>
      <div className="flex items-start gap-3 mb-2">
        <Icon className={`w-5 h-5 ${config.color} flex-shrink-0 mt-0.5`} />
        <div className="flex-1">
          <h4 className="text-sm font-semibold mb-1">{title}</h4>
          <p className="text-xs text-muted-foreground mb-2">{description}</p>
          <p className="text-xs text-foreground">{details}</p>
        </div>
      </div>
    </div>
  );
}

function RiskAckCard({ risk, impact, acknowledged, acknowledgedBy, date }: any) {
  return (
    <div className="p-3 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-start justify-between mb-2">
        <h4 className="text-sm font-medium">{risk}</h4>
        <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs">
          {impact}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span className="text-xs text-muted-foreground">Acknowledged by {acknowledgedBy}</span>
        </div>
        <span className="text-xs text-muted-foreground">{date}</span>
      </div>
    </div>
  );
}

function CommentThread({ author, role, timestamp, comment, status, resolvedBy }: any) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-sm font-medium mb-1">{author}</p>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
        <div className="text-right">
          {status === 'resolved' ? (
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs mb-1 inline-block">
              Resolved
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs mb-1 inline-block">
              Open
            </span>
          )}
          <p className="text-xs text-muted-foreground">{timestamp}</p>
        </div>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">{comment}</p>
    </div>
  );
}

function StatusMetric({ label, value, color }: any) {
  const colors = {
    emerald: 'text-emerald-400',
    amber: 'text-amber-400',
    red: 'text-red-400',
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={`text-lg font-bold ${colors[color as keyof typeof colors]}`}>{value}</span>
    </div>
  );
}

function TimelineItem({ date, event, status }: any) {
  const statusConfig = {
    completed: { icon: CheckCircle, color: 'text-emerald-400' },
    'in-progress': { icon: Clock, color: 'text-cyan-400' },
    pending: { icon: Clock, color: 'text-muted-foreground' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];
  const Icon = config.icon;

  return (
    <div className="flex items-start gap-3">
      <Icon className={`w-4 h-4 ${config.color} mt-0.5 flex-shrink-0`} />
      <div className="flex-1">
        <p className="text-sm font-medium">{event}</p>
        <p className="text-xs text-muted-foreground">{date}</p>
      </div>
    </div>
  );
}

function AuditEntry({ time, action }: any) {
  return (
    <div className="flex items-center justify-between p-2 rounded-lg bg-white/5">
      <span className="text-muted-foreground">{action}</span>
      <span className="text-muted-foreground/60">{time}</span>
    </div>
  );
}

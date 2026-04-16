import { useNavigate } from 'react-router';
import { Bot, AlertTriangle, CheckCircle, ArrowRight, Shield } from 'lucide-react';

export function ReviewApproval() {
  const navigate = useNavigate();

  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Review & Approval</h1>
          <p className="text-muted-foreground">AI Review Complete - Awaiting Human Approval</p>
        </div>
        <button
          onClick={() => navigate('/projects/1')}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          Approve & Start Project
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      <div className="glass-card rounded-2xl p-6 border border-white/10 mb-6">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center flex-shrink-0">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-cyan-400 mb-2">Reviewer</p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              I've completed a comprehensive review of all artifacts. Found 2 items that need attention before final approval.
              Overall consistency score is 94% - excellent quality from the team!
            </p>
            <div className="grid grid-cols-3 gap-4">
              <StatBox label="Items Reviewed" value="47" color="cyan" />
              <StatBox label="Passed" value="45" color="emerald" />
              <StatBox label="Need Attention" value="2" color="amber" />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <ReviewFinding
          severity="medium"
          title="Minor inconsistency in budget allocation"
          description="Business design mentions $150K for Phase 1, but technical design details add up to $155K. This 3% variance should be reconciled."
          agent="Reviewer"
          suggestion="Business Architect and Technical Designer should align on final Phase 1 budget number."
          resolved={false}
        />

        <ReviewFinding
          severity="low"
          title="Missing stakeholder in approval chain"
          description="Lisa Wang (Quality Engineer) should be added to the formal approval list given her involvement in drawing review process."
          agent="Reviewer"
          suggestion="Add Lisa Wang as an approver before finalizing."
          resolved={false}
        />

        <div className="glass-card rounded-2xl p-6 border border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 to-emerald-500/5">
          <div className="flex items-start gap-4">
            <CheckCircle className="w-6 h-6 text-emerald-400 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-emerald-400 mb-2">All Other Checks Passed</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>All 24 requirements traced to implementation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>All meeting decisions documented in designs</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>Stakeholder approvals collected</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>Technical feasibility confirmed</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>Financial projections validated</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6 border border-white/10">
        <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
          <Shield className="w-4 h-4 text-purple-400" />
          Approval Workflow
        </h3>
        <div className="space-y-3">
          <ApprovalItem name="Sarah Chen" role="Production Manager" status="approved" />
          <ApprovalItem name="David Kim" role="Engineering Manager" status="approved" />
          <ApprovalItem name="Tom Anderson" role="Finance Director" status="approved" />
          <ApprovalItem name="You (Alex Chen)" role="Operations Lead" status="pending" />
        </div>
      </div>
    </div>
  );
}

function StatBox({ label, value, color }: any) {
  const colors = {
    cyan: 'text-cyan-400',
    emerald: 'text-emerald-400',
    amber: 'text-amber-400',
  };

  return (
    <div className="text-center p-3 rounded-lg bg-white/5">
      <p className={`text-2xl font-bold ${colors[color as keyof typeof colors]} mb-1`}>{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

function ReviewFinding({ severity, title, description, agent, suggestion, resolved }: any) {
  const severityConfig = {
    medium: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400' },
    low: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400' },
  };

  const config = severityConfig[severity as keyof typeof severityConfig];

  return (
    <div className={`glass-card rounded-2xl p-6 border ${config.border} ${config.bg}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className={`w-5 h-5 ${config.text} mt-0.5 flex-shrink-0`} />
          <div className="flex-1">
            <h4 className={`text-sm font-semibold ${config.text} mb-1`}>{title}</h4>
            <span className={`px-2 py-0.5 rounded-full ${config.bg} border ${config.border} ${config.text} text-xs uppercase`}>
              {severity}
            </span>
          </div>
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-3 ml-8">{description}</p>

      <div className="ml-8 p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
        <p className="text-xs font-medium text-cyan-400 mb-1">{agent} suggests:</p>
        <p className="text-xs text-muted-foreground">{suggestion}</p>
      </div>

      <div className="ml-8 mt-3 flex gap-2">
        <button className="px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-sm font-medium hover:bg-emerald-500/30 transition-colors">
          Mark Resolved
        </button>
        <button className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-muted-foreground text-sm font-medium hover:bg-white/10 transition-colors">
          Discuss with AI
        </button>
      </div>
    </div>
  );
}

function ApprovalItem({ name, role, status }: any) {
  const statusConfig = {
    approved: { icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
    pending: { icon: AlertTriangle, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];
  const Icon = config.icon;

  return (
    <div className={`flex items-center justify-between p-3 rounded-lg ${config.bg} border ${config.border}`}>
      <div>
        <p className="text-sm font-medium">{name}</p>
        <p className="text-xs text-muted-foreground">{role}</p>
      </div>
      <Icon className={`w-5 h-5 ${config.color}`} />
    </div>
  );
}

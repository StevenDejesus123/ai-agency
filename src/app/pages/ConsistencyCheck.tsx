import { Link } from 'react-router';
import { CheckCircle, AlertTriangle, XCircle, FileText, ArrowRight, Link as LinkIcon } from 'lucide-react';

export function ConsistencyCheck() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Consistency & Validation Check</h1>
          <p className="text-muted-foreground">Cross-Artifact Validation & Traceability Review</p>
        </div>
        <Link
          to="/approval/1"
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          Continue to Approval
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <StatusCard label="Total Checks" value="47" status="info" />
        <StatusCard label="Passed" value="38" status="success" />
        <StatusCard label="Warnings" value="7" status="warning" />
        <StatusCard label="Blockers" value="2" status="error" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Validation Summary</h2>
            <div className="p-4 rounded-xl bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-500/30 mb-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-amber-400 mb-1">Action Required</p>
                  <p className="text-sm text-muted-foreground">
                    2 blocking issues must be resolved before proceeding to final approval. 7 warnings are recommended to address but non-blocking.
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <ValidationSection
                title="Requirements Traceability"
                passed={23}
                total={26}
                issues={[
                  { severity: 'blocker', text: 'REQ-004 not mapped to any technical component' },
                  { severity: 'blocker', text: 'REQ-009 missing in business design document' },
                  { severity: 'warning', text: 'REQ-011 partially addressed but no acceptance criteria defined' },
                ]}
              />
              <ValidationSection
                title="Decision Implementation"
                passed={8}
                total={8}
                issues={[]}
              />
              <ValidationSection
                title="Stakeholder Alignment"
                passed={7}
                total={9}
                issues={[
                  { severity: 'warning', text: 'Lisa Wang (Quality) has not approved drawing review' },
                  { severity: 'warning', text: 'Sarah Chen (Production) pending business design review' },
                ]}
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Detailed Findings</h2>

            <div className="space-y-4">
              <FindingCard
                severity="blocker"
                category="Requirements Traceability"
                finding="Requirement REQ-004 Not Mapped to Technical Design"
                description="REQ-004 'Root cause analysis dashboard showing failure patterns by line, shift, and component' was confirmed in meeting but does not appear in technical design specification."
                location="Technical Design Document, Component Inventory section"
                recommendation="Add Analytics Dashboard component to technical design with traceability link to REQ-004"
                references={['Meeting Summary (Apr 14)', 'Requirements REQ-004', 'Technical Design v1.2']}
              />

              <FindingCard
                severity="blocker"
                category="Requirements Traceability"
                finding="Requirement REQ-009 Missing from Business Design"
                description="REQ-009 'Automated escalation workflow for critical alerts' is in requirements list but not reflected in business process flows or phased roadmap."
                location="Business Design Document, Process Flow section"
                recommendation="Update business design Phase 1 deliverables to include escalation workflow capability"
                references={['Requirements REQ-009', 'Business Design v1.2']}
              />

              <FindingCard
                severity="warning"
                category="Stakeholder Approval"
                finding="Quality Engineer Has Not Approved Drawing Review"
                description="Lisa Wang (Quality Engineer) has pending approval status for drawing review. Her input is critical for quality acceptance criteria."
                location="Drawing Review Document"
                recommendation="Send reminder and schedule brief review session with Lisa Wang"
                references={['Drawing Review', 'Stakeholder Matrix']}
              />

              <FindingCard
                severity="warning"
                category="Data Consistency"
                finding="Scrap Rate Variance Across Documents"
                description="Current scrap rate cited as 4.8% in business design but 5.0% in financial analysis. Minor discrepancy but should be reconciled."
                location="Business Design and Financial Review documents"
                recommendation="Verify actual data and update all documents to use consistent value"
                references={['Business Design p.3', 'Financial Review p.2']}
              />

              <FindingCard
                severity="warning"
                category="Assumptions"
                finding="Conflicting Timeline Assumptions"
                description="Technical design assumes 6-week Phase 1 completion but financial analysis uses 8 weeks for budget calculations."
                location="Technical Design and Financial documents"
                recommendation="Align on single timeline (recommend 6-8 weeks with contingency)"
                references={['Technical Design Implementation Phases', 'Financial Review Budget Tracking']}
              />

              <FindingCard
                severity="warning"
                category="Budget Allocation"
                finding="Phase 2 Budget Not Explicitly Approved"
                description="Phase 1 has CAPEX approval but Phase 2 and 3 budgets show 'planned' status without formal approval trail."
                location="Financial Review, Approval section"
                recommendation="Clarify if Phase 2/3 are contingent on Phase 1 success or pre-approved"
                references={['Financial Review', 'Approval Workflow']}
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Traceability Matrix</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left p-3 text-muted-foreground font-medium">Requirement</th>
                    <th className="text-left p-3 text-muted-foreground font-medium">Meeting</th>
                    <th className="text-left p-3 text-muted-foreground font-medium">Business</th>
                    <th className="text-left p-3 text-muted-foreground font-medium">Technical</th>
                    <th className="text-left p-3 text-muted-foreground font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <TraceabilityRow req="REQ-001" meeting="✓" business="✓" technical="✓" status="complete" />
                  <TraceabilityRow req="REQ-002" meeting="✓" business="✓" technical="✓" status="complete" />
                  <TraceabilityRow req="REQ-003" meeting="✓" business="✓" technical="✓" status="complete" />
                  <TraceabilityRow req="REQ-004" meeting="✓" business="✓" technical="—" status="missing" />
                  <TraceabilityRow req="REQ-005" meeting="✓" business="✓" technical="✓" status="complete" />
                  <TraceabilityRow req="REQ-009" meeting="✓" business="—" technical="✓" status="missing" />
                </tbody>
              </table>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Artifact Completeness</h2>
            <div className="space-y-3">
              <CompletenessBar label="Meeting Summary" score={100} />
              <CompletenessBar label="Business Design" score={94} />
              <CompletenessBar label="Technical Design" score={92} />
              <CompletenessBar label="Drawing Review" score={88} />
              <CompletenessBar label="Financial Analysis" score={96} />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Review Status</h3>
            <div className="space-y-3">
              <ReviewStatusItem label="Requirements Coverage" score={92} status="good" />
              <ReviewStatusItem label="Decision Traceability" score={100} status="excellent" />
              <ReviewStatusItem label="Stakeholder Approvals" score={78} status="warning" />
              <ReviewStatusItem label="Data Consistency" score={94} status="good" />
              <ReviewStatusItem label="Completeness" score={94} status="good" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Active Reviewers</h3>
            <div className="space-y-2">
              <ReviewerStatus name="Reviewer Agent" status="completed" />
              <ReviewerStatus name="Business Architect" status="completed" />
              <ReviewerStatus name="Technical Designer" status="completed" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Coverage Analysis</h3>
            <div className="space-y-3">
              <CoverageItem category="Requirements" covered={24} total={26} />
              <CoverageItem category="Decisions" covered={8} total={8} />
              <CoverageItem category="Action Items" covered={5} total={5} />
              <CoverageItem category="Stakeholders" covered={6} total={8} />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Recommended Actions</h3>
            <div className="space-y-2">
              <ActionItem priority="high" text="Map REQ-004 to Analytics Dashboard component" />
              <ActionItem priority="high" text="Add REQ-009 to Business Design Phase 1" />
              <ActionItem priority="medium" text="Obtain Quality Engineer drawing approval" />
              <ActionItem priority="low" text="Reconcile scrap rate data discrepancy" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Confidence Score</h3>
            <div className="text-center mb-4">
              <div className="text-4xl font-bold text-cyan-400 mb-2">87%</div>
              <p className="text-xs text-muted-foreground">Overall Workflow Confidence</p>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full w-[87%] bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"></div>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              After resolving 2 blockers, confidence will increase to 94%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusCard({ label, value, status }: any) {
  const statusConfig = {
    info: { bg: 'from-cyan-500/20 to-cyan-500/5', border: 'border-cyan-500/30', text: 'text-cyan-400' },
    success: { bg: 'from-emerald-500/20 to-emerald-500/5', border: 'border-emerald-500/30', text: 'text-emerald-400' },
    warning: { bg: 'from-amber-500/20 to-amber-500/5', border: 'border-amber-500/30', text: 'text-amber-400' },
    error: { bg: 'from-red-500/20 to-red-500/5', border: 'border-red-500/30', text: 'text-red-400' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];

  return (
    <div className={`glass-card rounded-2xl p-6 border bg-gradient-to-br ${config.bg} ${config.border}`}>
      <p className={`text-3xl font-bold mb-2 ${config.text}`}>{value}</p>
      <p className="text-sm text-foreground">{label}</p>
    </div>
  );
}

function ValidationSection({ title, passed, total, issues }: any) {
  const percentage = Math.round((passed / total) * 100);

  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold">{title}</h3>
        <span className="text-sm text-muted-foreground">{passed}/{total} passed</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-3">
        <div
          className={`h-full rounded-full ${issues.length === 0 ? 'bg-gradient-to-r from-emerald-500 to-emerald-600' : 'bg-gradient-to-r from-amber-500 to-amber-600'}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      {issues.length > 0 && (
        <div className="space-y-1">
          {issues.map((issue: any, i: number) => (
            <div key={i} className="flex items-start gap-2 text-xs">
              {issue.severity === 'blocker' ? (
                <XCircle className="w-3 h-3 text-red-400 mt-0.5 flex-shrink-0" />
              ) : (
                <AlertTriangle className="w-3 h-3 text-amber-400 mt-0.5 flex-shrink-0" />
              )}
              <span className="text-muted-foreground">{issue.text}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function FindingCard({ severity, category, finding, description, location, recommendation, references }: any) {
  const severityConfig = {
    blocker: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400', icon: XCircle },
    warning: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', icon: AlertTriangle },
  };

  const config = severityConfig[severity as keyof typeof severityConfig];
  const Icon = config.icon;

  return (
    <div className={`p-5 rounded-xl ${config.bg} border ${config.border}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3">
          <Icon className={`w-5 h-5 ${config.text} mt-0.5`} />
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h4 className={`text-sm font-semibold ${config.text}`}>{finding}</h4>
            </div>
            <span className="text-xs text-muted-foreground">{category}</span>
          </div>
        </div>
        <span className={`px-2 py-0.5 rounded-full ${config.bg} border ${config.border} ${config.text} text-xs uppercase`}>
          {severity}
        </span>
      </div>

      <div className="ml-8 space-y-3">
        <div>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>

        <div>
          <p className="text-xs text-muted-foreground mb-1"><span className="font-medium">Location:</span> {location}</p>
        </div>

        <div className="p-3 rounded-lg bg-cyan-500/5 border border-cyan-500/20">
          <p className="text-xs text-cyan-400 mb-1 font-medium">Recommendation:</p>
          <p className="text-xs text-muted-foreground">{recommendation}</p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <LinkIcon className="w-3 h-3 text-purple-400" />
          {references.map((ref: string) => (
            <span key={ref} className="px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs">
              {ref}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function TraceabilityRow({ req, meeting, business, technical, status }: any) {
  const statusConfig = {
    complete: { bg: 'bg-emerald-500/10', text: 'text-emerald-400' },
    missing: { bg: 'bg-red-500/10', text: 'text-red-400' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];

  return (
    <tr className="border-b border-white/10">
      <td className="p-3 font-mono text-xs">{req}</td>
      <td className="p-3 text-center">{meeting}</td>
      <td className="p-3 text-center">{business}</td>
      <td className="p-3 text-center">{technical}</td>
      <td className="p-3">
        <span className={`px-2 py-0.5 rounded-full ${config.bg} ${config.text} text-xs`}>
          {status}
        </span>
      </td>
    </tr>
  );
}

function CompletenessBar({ label, score }: any) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="text-sm font-bold text-cyan-400">{score}%</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
          style={{ width: `${score}%` }}
        ></div>
      </div>
    </div>
  );
}

function ReviewStatusItem({ label, score, status }: any) {
  const statusConfig = {
    excellent: 'text-emerald-400',
    good: 'text-cyan-400',
    warning: 'text-amber-400',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className={`text-sm font-bold ${statusConfig[status as keyof typeof statusConfig]}`}>{score}%</span>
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

function ReviewerStatus({ name, status }: any) {
  return (
    <div className="flex items-center justify-between p-2 rounded-lg bg-white/5">
      <span className="text-sm text-muted-foreground">{name}</span>
      <CheckCircle className="w-4 h-4 text-emerald-400" />
    </div>
  );
}

function CoverageItem({ category, covered, total }: any) {
  const percentage = Math.round((covered / total) * 100);

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-muted-foreground">{category}</span>
        <span className="text-sm">{covered}/{total}</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}

function ActionItem({ priority, text }: any) {
  const priorityConfig = {
    high: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400' },
    medium: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400' },
    low: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400' },
  };

  const config = priorityConfig[priority as keyof typeof priorityConfig];

  return (
    <div className={`p-2 rounded-lg ${config.bg} border ${config.border}`}>
      <div className="flex items-start gap-2">
        <span className={`text-xs ${config.text} uppercase font-medium flex-shrink-0`}>{priority}</span>
        <p className="text-xs text-muted-foreground flex-1">{text}</p>
      </div>
    </div>
  );
}

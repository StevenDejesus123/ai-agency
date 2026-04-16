import { Link } from 'react-router';
import { FileText, AlertTriangle, CheckCircle, MessageSquare, ArrowRight, Image as ImageIcon } from 'lucide-react';

export function DrawingReview() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Drawing & Document Review</h1>
          <p className="text-muted-foreground">Engineering Drawing Revision Analysis</p>
        </div>
        <Link
          to="/financial-review/1"
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          Continue to Financial Review
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold">Drawing Comparison View</h2>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-all">
                  Side-by-Side
                </button>
                <button className="px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-sm">
                  Overlay
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold">Revision C (Current)</h3>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs">
                    Active on Floor
                  </span>
                </div>
                <div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-white/5 to-white/10 border border-white/10 flex items-center justify-center">
                  <ImageIcon className="w-12 h-12 text-muted-foreground/30" />
                </div>
                <div className="mt-3 space-y-1 text-xs text-muted-foreground">
                  <p>Part: ASM-4742-A</p>
                  <p>Date: Feb 12, 2026</p>
                  <p>Approved by: D. Kim</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold">Revision D (Latest)</h3>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs">
                    Engineering Master
                  </span>
                </div>
                <div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-white/5 to-white/10 border border-white/10 flex items-center justify-center">
                  <ImageIcon className="w-12 h-12 text-muted-foreground/30" />
                </div>
                <div className="mt-3 space-y-1 text-xs text-muted-foreground">
                  <p>Part: ASM-4742-A</p>
                  <p>Date: Mar 18, 2026</p>
                  <p>Approved by: D. Kim</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">AI-Detected Issues</h2>
            <div className="space-y-3">
              <IssueCard
                severity="critical"
                title="Dimension Mismatch Detected"
                description="Hole diameter changed from 12.5mm (Rev C) to 12.0mm (Rev D). Supplier tooling may not reflect this change."
                location="Detail View A, Coordinate (142, 88)"
                impact="May explain quality variance in assembly fit"
                recommendation="Verify supplier received Rev D and updated tooling"
              />
              <IssueCard
                severity="high"
                title="Missing Tolerance Note"
                description="Surface finish tolerance removed in Rev D. Previous spec: Ra 3.2 µm"
                location="General Notes Section"
                impact="Ambiguity in supplier quality acceptance criteria"
                recommendation="Add tolerance note or confirm intentional removal"
              />
              <IssueCard
                severity="medium"
                title="Material Specification Update"
                description="Material changed from 'Steel AISI 1045' to 'Steel AISI 1050'. Hardness requirements adjusted."
                location="Title Block"
                impact="Supplier material procurement and certification"
                recommendation="Notify supplier quality team and procurement"
              />
              <IssueCard
                severity="low"
                title="Reference Drawing Link Broken"
                description="Cross-reference to drawing ASM-4740 removed in Rev D"
                location="Related Documents Section"
                impact="Minor - may affect assembly documentation completeness"
                recommendation="Verify if intentional or restore cross-reference"
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Revision History</h2>
            <div className="space-y-3">
              <RevisionHistoryItem
                revision="D"
                date="Mar 18, 2026"
                author="David Kim"
                changes={['Hole diameter: 12.5mm → 12.0mm', 'Material: AISI 1045 → AISI 1050', 'Removed surface finish tolerance note']}
                status="approved"
              />
              <RevisionHistoryItem
                revision="C"
                date="Feb 12, 2026"
                author="David Kim"
                changes={['Added Detail View A', 'Updated BOM reference', 'Corrected thread specification']}
                status="superseded"
              />
              <RevisionHistoryItem
                revision="B"
                date="Jan 8, 2026"
                author="Previous Engineer"
                changes={['Initial production release', 'Added GD&T callouts']}
                status="superseded"
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">BOM Comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left p-3 text-muted-foreground font-medium">Item</th>
                    <th className="text-left p-3 text-muted-foreground font-medium">Part Number</th>
                    <th className="text-left p-3 text-muted-foreground font-medium">Rev C</th>
                    <th className="text-left p-3 text-muted-foreground font-medium">Rev D</th>
                    <th className="text-left p-3 text-muted-foreground font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <BOMRow item="1" part="BRK-2201" revC="Steel AISI 1045" revD="Steel AISI 1050" status="changed" />
                  <BOMRow item="2" part="BSH-8842" revC="M12 x 1.75" revD="M12 x 1.75" status="unchanged" />
                  <BOMRow item="3" part="WSH-3304" revC="φ12.5" revD="φ12.0" status="changed" />
                  <BOMRow item="4" part="NUT-7721" revC="M12 Hex" revD="M12 Hex" status="unchanged" />
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Review Summary</h3>
            <div className="space-y-3">
              <SummaryItem label="Total Issues" value="4" color="amber" />
              <SummaryItem label="Critical" value="1" color="red" />
              <SummaryItem label="High Priority" value="1" color="amber" />
              <SummaryItem label="Medium/Low" value="2" color="emerald" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Compliance Checks</h3>
            <div className="space-y-2">
              <ComplianceItem label="Drawing Standards (ASME Y14.5)" status="pass" />
              <ComplianceItem label="GD&T Completeness" status="pass" />
              <ComplianceItem label="Material Specification" status="warning" />
              <ComplianceItem label="Approval Signatures" status="pass" />
              <ComplianceItem label="Revision Control" status="warning" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Distribution Status</h3>
            <div className="space-y-2">
              <DistributionItem department="Production Floor" status="outdated" revision="C" />
              <DistributionItem department="Engineering Master" status="current" revision="D" />
              <DistributionItem department="Quality Archive" status="current" revision="D" />
              <DistributionItem department="Supplier Portal" status="pending" revision="D" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Reviewer Assignments</h3>
            <div className="space-y-2">
              <ReviewerBadge name="David Kim" role="Engineering Manager" status="approved" />
              <ReviewerBadge name="Lisa Wang" role="Quality Engineer" status="pending" />
              <ReviewerBadge name="Sarah Chen" role="Production Manager" status="pending" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Comments & Markup</h3>
            <div className="space-y-3">
              <CommentItem
                author="Lisa Wang"
                time="2 hours ago"
                text="The dimension change needs supplier confirmation. Have we contacted them?"
              />
              <CommentItem
                author="David Kim"
                time="4 hours ago"
                text="Material change was approved by metallurgy team. See email thread #4421."
              />
            </div>
            <button className="w-full mt-3 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm hover:bg-white/10 transition-all">
              Add Comment
            </button>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Actions</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-xl text-sm font-medium hover:from-cyan-500/30 hover:to-purple-500/30 transition-all">
                Approve for Distribution
              </button>
              <button className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm hover:bg-white/10 transition-all">
                Request Changes
              </button>
              <button className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm hover:bg-white/10 transition-all">
                Export Comparison Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IssueCard({ severity, title, description, location, impact, recommendation }: any) {
  const severityConfig = {
    critical: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400' },
    high: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400' },
    medium: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400' },
    low: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400' },
  };

  const config = severityConfig[severity as keyof typeof severityConfig];

  return (
    <div className={`p-4 rounded-xl ${config.bg} border ${config.border}`}>
      <div className="flex items-start justify-between mb-3">
        <h4 className={`text-sm font-semibold ${config.text}`}>{title}</h4>
        <span className={`px-2 py-0.5 rounded-full ${config.bg} border ${config.border} ${config.text} text-xs uppercase`}>
          {severity}
        </span>
      </div>
      <p className="text-sm text-muted-foreground mb-2">{description}</p>
      <div className="space-y-1 text-xs text-muted-foreground">
        <p><span className="font-medium">Location:</span> {location}</p>
        <p><span className="font-medium">Impact:</span> {impact}</p>
        <p className="text-cyan-400"><span className="font-medium">Recommendation:</span> {recommendation}</p>
      </div>
    </div>
  );
}

function RevisionHistoryItem({ revision, date, author, changes, status }: any) {
  const statusConfig = {
    approved: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400' },
    superseded: { bg: 'bg-muted/10', border: 'border-white/10', text: 'text-muted-foreground' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];

  return (
    <div className={`p-4 rounded-xl ${config.bg} border ${config.border}`}>
      <div className="flex items-center justify-between mb-2">
        <div>
          <span className="text-sm font-semibold">Revision {revision}</span>
          <span className="text-xs text-muted-foreground ml-2">{date}</span>
        </div>
        <span className={`text-xs ${config.text} uppercase`}>{status}</span>
      </div>
      <p className="text-xs text-muted-foreground mb-2">By: {author}</p>
      <div className="space-y-1">
        {changes.map((change: string, i: number) => (
          <div key={i} className="flex items-start gap-2">
            <div className="w-1 h-1 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
            <p className="text-xs text-muted-foreground">{change}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function BOMRow({ item, part, revC, revD, status }: any) {
  const isChanged = status === 'changed';

  return (
    <tr className="border-b border-white/10">
      <td className="p-3">{item}</td>
      <td className="p-3 font-mono text-xs">{part}</td>
      <td className={`p-3 ${isChanged ? 'text-red-400' : 'text-muted-foreground'}`}>{revC}</td>
      <td className={`p-3 ${isChanged ? 'text-emerald-400' : 'text-muted-foreground'}`}>{revD}</td>
      <td className="p-3">
        {isChanged ? (
          <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs">
            Changed
          </span>
        ) : (
          <span className="text-xs text-muted-foreground">—</span>
        )}
      </td>
    </tr>
  );
}

function SummaryItem({ label, value, color }: any) {
  const colors = {
    red: 'text-red-400',
    amber: 'text-amber-400',
    emerald: 'text-emerald-400',
  };

  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className={`text-xl font-bold ${colors[color as keyof typeof colors]}`}>{value}</span>
    </div>
  );
}

function ComplianceItem({ label, status }: any) {
  const statusConfig = {
    pass: { icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
    warning: { icon: AlertTriangle, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];
  const Icon = config.icon;

  return (
    <div className={`flex items-center justify-between p-2 rounded-lg ${config.bg} border ${config.border}`}>
      <span className="text-xs text-muted-foreground">{label}</span>
      <Icon className={`w-4 h-4 ${config.color}`} />
    </div>
  );
}

function DistributionItem({ department, status, revision }: any) {
  const statusConfig = {
    current: { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
    outdated: { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30' },
    pending: { color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];

  return (
    <div className={`p-2 rounded-lg ${config.bg} border ${config.border}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{department}</span>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono">{revision}</span>
          <span className={`text-xs ${config.color} uppercase`}>{status}</span>
        </div>
      </div>
    </div>
  );
}

function ReviewerBadge({ name, role, status }: any) {
  const statusConfig = {
    approved: { icon: CheckCircle, color: 'text-emerald-400' },
    pending: { icon: AlertTriangle, color: 'text-amber-400' },
  };

  const config = statusConfig[status as keyof typeof statusConfig];
  const Icon = config.icon;

  return (
    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
      <div className="flex items-center justify-between mb-1">
        <p className="text-sm font-medium">{name}</p>
        <Icon className={`w-4 h-4 ${config.color}`} />
      </div>
      <p className="text-xs text-muted-foreground">{role}</p>
    </div>
  );
}

function CommentItem({ author, time, text }: any) {
  return (
    <div className="p-3 rounded-lg bg-white/5 border border-white/10">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-medium">{author}</p>
        <span className="text-xs text-muted-foreground">{time}</span>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">{text}</p>
    </div>
  );
}

import { Download, FileText, Mail, Archive, Package, CheckCircle } from 'lucide-react';

export function Export() {
  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Final Export & Delivery</h1>
        <p className="text-muted-foreground">Package and Deliver Workflow Artifacts</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-8 border border-white/10">
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Delivery Package Preview
            </h2>

            <div className="p-6 rounded-xl bg-white/5 border border-white/10 mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-20 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-8 h-8 text-cyan-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-2">Plant 4 Assembly Improvement Initiative</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Complete workflow package including business design, technical specifications, financial analysis, and approval documentation
                  </p>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-muted-foreground">Version:</span>
                      <span className="ml-2 font-medium">1.0 Final</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Date:</span>
                      <span className="ml-2 font-medium">Apr 14, 2026</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Status:</span>
                      <span className="ml-2 font-medium text-emerald-400">Approved</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Pages:</span>
                      <span className="ml-2 font-medium">87 pages</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h3 className="text-lg font-bold mb-4">Included Documents</h3>
            <div className="space-y-2">
              <DocumentItem
                title="Executive Summary"
                pages="4 pages"
                description="High-level overview, business case, and recommendations"
                included={true}
              />
              <DocumentItem
                title="Meeting Summary"
                pages="8 pages"
                description="Full transcript analysis, decisions, and action items"
                included={true}
              />
              <DocumentItem
                title="Business Design"
                pages="18 pages"
                description="Process flows, stakeholder analysis, ROI model, implementation roadmap"
                included={true}
              />
              <DocumentItem
                title="Technical Design"
                pages="24 pages"
                description="System architecture, component specifications, integration details"
                included={true}
              />
              <DocumentItem
                title="Drawing Review Analysis"
                pages="12 pages"
                description="Revision comparison, detected issues, compliance checks"
                included={true}
              />
              <DocumentItem
                title="Financial Analysis"
                pages="15 pages"
                description="Cost breakdown, benefit projections, scenario modeling"
                included={true}
              />
              <DocumentItem
                title="Consistency Check Report"
                pages="6 pages"
                description="Validation findings, traceability matrix, completeness scores"
                included={true}
              />
              <DocumentItem
                title="Approval Documentation"
                pages="8 pages"
                description="Stakeholder sign-offs, governance compliance, audit log"
                included={true}
              />
              <DocumentItem
                title="Appendices"
                pages="12 pages"
                description="Source documents, meeting transcripts, reference materials"
                included={false}
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Export Options</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ExportFormatCard
                icon={FileText}
                format="PDF Document"
                description="Professional report with table of contents, headers, and footers"
                fileSize="~8.5 MB"
                recommended={true}
              />
              <ExportFormatCard
                icon={FileText}
                format="Microsoft Word"
                description="Editable DOCX format for customization"
                fileSize="~12.3 MB"
                recommended={false}
              />
              <ExportFormatCard
                icon={FileText}
                format="Markdown Archive"
                description="Plain text format with embedded images"
                fileSize="~6.8 MB"
                recommended={false}
              />
              <ExportFormatCard
                icon={Package}
                format="Complete Package (ZIP)"
                description="All documents, source files, and attachments"
                fileSize="~24.5 MB"
                recommended={false}
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-lg font-bold mb-6">Delivery Recipients</h2>
            <div className="space-y-2 mb-4">
              <RecipientItem name="James Miller" role="Plant Manager" email="james.miller@company.com" selected={true} />
              <RecipientItem name="Tom Anderson" role="Finance Director" email="tom.anderson@company.com" selected={true} />
              <RecipientItem name="David Kim" role="Engineering Manager" email="david.kim@company.com" selected={true} />
              <RecipientItem name="Sarah Chen" role="Production Manager" email="sarah.chen@company.com" selected={true} />
              <RecipientItem name="Lisa Wang" role="Quality Engineer" email="lisa.wang@company.com" selected={true} />
              <RecipientItem name="Emma Davis" role="IT Manager" email="emma.davis@company.com" selected={false} />
            </div>
            <button className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm hover:bg-white/10 transition-all">
              + Add Recipients
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Package Status</h3>
            <div className="space-y-3">
              <StatusItem label="Document Generation" status="completed" />
              <StatusItem label="Quality Checks" status="completed" />
              <StatusItem label="Version Control" status="completed" />
              <StatusItem label="Approval Verification" status="completed" />
            </div>
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                <span className="text-sm font-medium text-emerald-400">Ready to Export</span>
              </div>
              <p className="text-xs text-muted-foreground">All artifacts validated and approved</p>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Export Actions</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
                <Download className="w-5 h-5" />
                Download Package (PDF)
              </button>
              <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm hover:bg-white/10 transition-all">
                <Mail className="w-4 h-4" />
                Email to Recipients
              </button>
              <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm hover:bg-white/10 transition-all">
                <Archive className="w-4 h-4" />
                Archive Workflow
              </button>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Version History</h3>
            <div className="space-y-2">
              <VersionItem version="1.0 Final" date="Apr 14, 2026" status="current" />
              <VersionItem version="0.9 Draft" date="Apr 14, 2026" status="superseded" />
              <VersionItem version="0.5 Initial" date="Apr 13, 2026" status="superseded" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Archive Options</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked />
                  <span>Include source transcripts</span>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked />
                  <span>Include meeting recordings</span>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked />
                  <span>Include audit logs</span>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  <span>Include draft versions</span>
                </label>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Final Decision Record</h3>
            <div className="space-y-2 text-sm">
              <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                <p className="text-xs text-muted-foreground mb-1">Approved By</p>
                <p className="font-medium">Michael Chen (VP Operations)</p>
              </div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                <p className="text-xs text-muted-foreground mb-1">Approval Date</p>
                <p className="font-medium">Apr 15, 2026</p>
              </div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                <p className="text-xs text-muted-foreground mb-1">Total Investment</p>
                <p className="font-medium text-cyan-400">$180,000 CAPEX</p>
              </div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                <p className="text-xs text-muted-foreground mb-1">Expected ROI</p>
                <p className="font-medium text-emerald-400">320% (Year 1)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DocumentItem({ title, pages, description, included }: any) {
  return (
    <div className={`p-4 rounded-xl border transition-all ${included ? 'bg-cyan-500/5 border-cyan-500/20' : 'bg-white/5 border-white/10 opacity-60'}`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <h4 className="text-sm font-medium mb-1">{title}</h4>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
        <div className="text-right ml-4">
          {included ? (
            <CheckCircle className="w-5 h-5 text-emerald-400 mb-1" />
          ) : (
            <div className="w-5 h-5 mb-1"></div>
          )}
          <p className="text-xs text-muted-foreground whitespace-nowrap">{pages}</p>
        </div>
      </div>
    </div>
  );
}

function ExportFormatCard({ icon: Icon, format, description, fileSize, recommended }: any) {
  return (
    <div className={`p-4 rounded-xl border cursor-pointer transition-all ${recommended ? 'bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border-cyan-500/30 hover:from-cyan-500/30 hover:to-purple-500/30' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}>
      <div className="flex items-start gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5 text-cyan-400" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-sm font-semibold">{format}</h4>
            {recommended && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs">
                Recommended
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>File size: {fileSize}</span>
      </div>
    </div>
  );
}

function RecipientItem({ name, role, email, selected }: any) {
  return (
    <div className={`p-3 rounded-lg border transition-all ${selected ? 'bg-cyan-500/5 border-cyan-500/20' : 'bg-white/5 border-white/10'}`}>
      <div className="flex items-center gap-3">
        <input type="checkbox" checked={selected} readOnly className="rounded" />
        <div className="flex-1">
          <p className="text-sm font-medium">{name}</p>
          <p className="text-xs text-muted-foreground">{role} • {email}</p>
        </div>
      </div>
    </div>
  );
}

function StatusItem({ label, status }: any) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
      <span className="text-sm text-muted-foreground">{label}</span>
      <CheckCircle className="w-4 h-4 text-emerald-400" />
    </div>
  );
}

function VersionItem({ version, date, status }: any) {
  return (
    <div className={`p-3 rounded-lg ${status === 'current' ? 'bg-cyan-500/5 border border-cyan-500/20' : 'bg-white/5 border border-white/10'}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium">{version}</p>
          <p className="text-xs text-muted-foreground">{date}</p>
        </div>
        {status === 'current' && (
          <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-xs">
            Current
          </span>
        )}
      </div>
    </div>
  );
}

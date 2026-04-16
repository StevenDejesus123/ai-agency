import { Download, FileText, CheckCircle, Package } from 'lucide-react';

export function ProjectExport() {
  return (
    <div className="max-w-[1000px] mx-auto space-y-6">
      <div className="text-center mb-8">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border-2 border-emerald-500/30 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-emerald-400" />
        </div>
        <h1 className="text-3xl font-bold mb-2">Project Complete!</h1>
        <p className="text-muted-foreground">Plant 4 Assembly Improvement - Ready for Export</p>
      </div>

      <div className="glass-card rounded-2xl p-8 border border-white/10">
        <h2 className="text-xl font-bold mb-6">Final Package</h2>

        <div className="space-y-4 mb-8">
          <DocumentItem title="Executive Summary" pages="4 pages" included />
          <DocumentItem title="Business Design" pages="18 pages" included />
          <DocumentItem title="Technical Specification" pages="24 pages" included />
          <DocumentItem title="Meeting Summary" pages="8 pages" included />
          <DocumentItem title="Requirements Traceability" pages="6 pages" included />
          <DocumentItem title="Financial Analysis" pages="12 pages" included />
          <DocumentItem title="Approval Documentation" pages="5 pages" included />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
            <Download className="w-5 h-5" />
            Download PDF Package
          </button>
          <button className="flex items-center justify-center gap-2 px-6 py-4 bg-white/5 border border-white/10 rounded-xl font-medium hover:bg-white/10 transition-all">
            <Package className="w-5 h-5" />
            Download All Files (ZIP)
          </button>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6 border border-white/10">
        <h3 className="text-sm font-semibold mb-4">Project Summary</h3>
        <div className="grid grid-cols-3 gap-4">
          <SummaryItem label="Total Documents" value="77 pages" />
          <SummaryItem label="Requirements" value="24/24" />
          <SummaryItem label="AI Contributions" value="156" />
        </div>
      </div>
    </div>
  );
}

function DocumentItem({ title, pages, included }: any) {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/20">
      <div className="flex items-center gap-3">
        <FileText className="w-5 h-5 text-cyan-400" />
        <div>
          <p className="text-sm font-medium">{title}</p>
          <p className="text-xs text-muted-foreground">{pages}</p>
        </div>
      </div>
      <CheckCircle className="w-5 h-5 text-emerald-400" />
    </div>
  );
}

function SummaryItem({ label, value }: any) {
  return (
    <div className="text-center p-3 rounded-lg bg-white/5">
      <p className="text-lg font-bold text-cyan-400 mb-1">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

import { Link } from 'react-router';
import { MessageSquare, ArrowRight, CheckCircle, Users, Clock } from 'lucide-react';

export function Clarification() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Clarification Questions</h1>
          <p className="text-muted-foreground">Plant 4 Assembly Delay and Quality Loss Review</p>
        </div>
        <Link
          to="/meeting-proposal/1"
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
        >
          Proceed to Meeting
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="flex items-center gap-4 glass-card rounded-2xl p-4 border border-white/10">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
            <MessageSquare className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <p className="text-2xl font-bold">24</p>
            <p className="text-sm text-muted-foreground">Total Questions</p>
          </div>
        </div>

        <div className="flex items-center gap-4 glass-card rounded-2xl p-4 border border-white/10">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 flex items-center justify-center">
            <CheckCircle className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <p className="text-2xl font-bold text-emerald-400">16</p>
            <p className="text-sm text-muted-foreground">Resolved</p>
          </div>
        </div>

        <div className="flex items-center gap-4 glass-card rounded-2xl p-4 border border-white/10">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-500/5 flex items-center justify-center">
            <Clock className="w-6 h-6 text-amber-400" />
          </div>
          <div>
            <p className="text-2xl font-bold text-amber-400">8</p>
            <p className="text-sm text-muted-foreground">Pending</p>
          </div>
        </div>

        <div className="flex items-center gap-4 glass-card rounded-2xl p-4 border border-white/10">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-500/5 flex items-center justify-center">
            <Users className="w-6 h-6 text-purple-400" />
          </div>
          <div>
            <p className="text-2xl font-bold text-purple-400">5</p>
            <p className="text-sm text-muted-foreground">For Meeting</p>
          </div>
        </div>
      </div>

      <div className="flex gap-3 border-b border-white/10">
        <CategoryTab label="All Questions" count={24} active />
        <CategoryTab label="Business" count={8} />
        <CategoryTab label="Technical" count={7} />
        <CategoryTab label="Manufacturing" count={5} />
        <CategoryTab label="Compliance" count={2} />
        <CategoryTab label="Finance" count={2} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <QuestionCard
            id="Q-001"
            category="Manufacturing"
            priority="high"
            question="What is the current daily production target and actual throughput for Plant 4 Assembly Line?"
            status="resolved"
            answer="Target: 480 units/shift. Current actual: 420-445 units/shift (12-15% below target)"
            assignedTo="Production Manager"
            impact="Critical for baseline measurement and ROI calculation"
          />

          <QuestionCard
            id="Q-002"
            category="Technical"
            priority="high"
            question="Which MES, ERP, or CRM systems are currently in use and what are their versions?"
            status="resolved"
            answer="MES: Siemens Opcenter v2021.2, ERP: SAP S/4HANA 2022, No CRM for manufacturing"
            assignedTo="IT Manager"
            impact="Determines integration approach and technical feasibility"
          />

          <QuestionCard
            id="Q-003"
            category="Manufacturing"
            priority="high"
            question="Which drawing revision is currently active on the shop floor for the affected components?"
            status="pending"
            assignedTo="Engineering Manager"
            impact="May explain quality variance if outdated revisions are in use"
          />

          <QuestionCard
            id="Q-004"
            category="Manufacturing"
            priority="medium"
            question="What is the current scrap percentage by line and shift over the past 30 days?"
            status="resolved"
            answer="Day shift: 4.2%, Night shift: 5.4%, Weekend: 3.8%. Line 4 is highest contributor."
            assignedTo="Quality Engineer"
            impact="Identifies shift-specific patterns and root causes"
          />

          <QuestionCard
            id="Q-005"
            category="Compliance"
            priority="medium"
            question="Are there compliance requirements for traceability or audit logs in this process?"
            status="meeting"
            assignedTo="Compliance Officer"
            impact="Affects system architecture and data retention requirements"
          />

          <QuestionCard
            id="Q-006"
            category="Business"
            priority="medium"
            question="Who approves supplier drawing deviations and what is the typical turnaround time?"
            status="pending"
            assignedTo="Supplier Quality Manager"
            impact="Important for workflow automation and approval routing"
          />

          <QuestionCard
            id="Q-007"
            category="Finance"
            priority="high"
            question="Is there a financial threshold for CAPEX approval that would trigger executive review?"
            status="resolved"
            answer="CAPEX >$100K requires VP approval, >$500K requires executive committee"
            assignedTo="Finance Director"
            impact="Determines approval workflow and solution scope limits"
          />

          <QuestionCard
            id="Q-008"
            category="Technical"
            priority="low"
            question="What is the network infrastructure between plant floor and data center?"
            status="meeting"
            assignedTo="Network Engineer"
            impact="May affect real-time data transmission and latency"
          />
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-medium mb-4">Question Filters</h3>
            <div className="space-y-3">
              <FilterSection title="Status">
                <FilterOption label="Resolved" count={16} active />
                <FilterOption label="Pending" count={8} />
                <FilterOption label="For Meeting" count={5} />
              </FilterSection>

              <FilterSection title="Priority">
                <FilterOption label="High" count={9} />
                <FilterOption label="Medium" count={11} />
                <FilterOption label="Low" count={4} />
              </FilterSection>

              <FilterSection title="Assigned To">
                <FilterOption label="Production Manager" count={3} />
                <FilterOption label="IT Manager" count={2} />
                <FilterOption label="Quality Engineer" count={4} />
                <FilterOption label="Unassigned" count={6} />
              </FilterSection>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-medium mb-4">Confidence Impact</h3>
            <p className="text-xs text-muted-foreground mb-4">
              Resolving pending questions will increase overall workflow confidence
            </p>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Current</span>
                  <span className="text-xl font-bold text-cyan-400">78%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[78%] bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">After Resolution</span>
                  <span className="text-xl font-bold text-emerald-400">94%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[94%] bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-medium mb-4">Suggested Actions</h3>
            <div className="space-y-3">
              <ActionButton text="Send all pending questions via email" variant="secondary" />
              <ActionButton text="Schedule clarification meeting" variant="secondary" />
              <ActionButton text="Mark low-priority for async follow-up" variant="secondary" />
              <ActionButton text="Auto-assign questions by department" variant="primary" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CategoryTab({ label, count, active }: any) {
  return (
    <button
      className={`
        px-4 py-3 text-sm font-medium transition-all border-b-2
        ${active
          ? 'border-cyan-500 text-cyan-400'
          : 'border-transparent text-muted-foreground hover:text-foreground'
        }
      `}
    >
      {label} <span className="text-xs opacity-70">({count})</span>
    </button>
  );
}

function QuestionCard({ id, category, priority, question, status, answer, assignedTo, impact }: any) {
  const statusConfig = {
    resolved: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400', label: 'Resolved' },
    pending: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', label: 'Pending' },
    meeting: { bg: 'bg-purple-500/10', border: 'border-purple-500/30', text: 'text-purple-400', label: 'For Meeting' },
  };

  const priorityConfig = {
    high: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400' },
    medium: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400' },
    low: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400' },
  };

  const statusCfg = statusConfig[status as keyof typeof statusConfig];
  const priorityCfg = priorityConfig[priority as keyof typeof priorityConfig];

  return (
    <div className="glass-card rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-muted-foreground">{id}</span>
          <span className="px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-400 text-xs">
            {category}
          </span>
          <span className={`px-2 py-0.5 rounded-full ${priorityCfg.bg} border ${priorityCfg.border} ${priorityCfg.text} text-xs uppercase`}>
            {priority}
          </span>
        </div>
        <div className={`px-3 py-1 rounded-full ${statusCfg.bg} border ${statusCfg.border} ${statusCfg.text} text-xs font-medium`}>
          {statusCfg.label}
        </div>
      </div>

      <p className="text-sm font-medium mb-4 leading-relaxed">{question}</p>

      {answer && (
        <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20 mb-4">
          <p className="text-xs text-muted-foreground mb-1 font-medium">Answer:</p>
          <p className="text-sm text-emerald-400">{answer}</p>
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <Users className="w-3 h-3" />
          <span>{assignedTo}</span>
        </div>
        <span className="italic">Impact: {impact}</span>
      </div>
    </div>
  );
}

function FilterSection({ title, children }: any) {
  return (
    <div className="pb-3 border-b border-white/10 last:border-0">
      <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">{title}</p>
      <div className="space-y-1">
        {children}
      </div>
    </div>
  );
}

function FilterOption({ label, count, active }: any) {
  return (
    <label className={`flex items-center justify-between p-2 rounded-lg cursor-pointer hover:bg-white/5 ${active ? 'bg-white/5' : ''}`}>
      <div className="flex items-center gap-2">
        <input type="checkbox" checked={active} className="rounded" readOnly />
        <span className="text-sm">{label}</span>
      </div>
      <span className="text-xs text-muted-foreground">{count}</span>
    </label>
  );
}

function ActionButton({ text, variant }: any) {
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

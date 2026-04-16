import { Link } from 'react-router';
import { Calendar, Users, Clock, ArrowRight, Target, AlertCircle } from 'lucide-react';

export function MeetingProposal() {
  return (
    <div className="max-w-[1200px] mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Meeting Proposal</h1>
          <p className="text-muted-foreground">AI-Generated Meeting Recommendation</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl font-medium hover:bg-white/10 transition-all">
            Edit Proposal
          </button>
          <Link
            to="/live-meeting/1"
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
          >
            Approve & Schedule
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h2 className="text-xl font-bold mb-6">Cross-Functional Discovery Session for Assembly Delay Root Cause</h2>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <p className="text-xs text-muted-foreground">Duration</p>
                </div>
                <p className="text-lg font-bold">90 minutes</p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4 text-purple-400" />
                  <p className="text-xs text-muted-foreground">Participants</p>
                </div>
                <p className="text-lg font-bold">8 people</p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-4 h-4 text-emerald-400" />
                  <p className="text-xs text-muted-foreground">Issues to Resolve</p>
                </div>
                <p className="text-lg font-bold">12 items</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold mb-3">Meeting Objective</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Conduct a cross-functional discovery session to identify root causes of recurring assembly delays
                  and quality issues at Plant 4. The session will align production, maintenance, and quality teams
                  on priorities, clarify accountability, and establish a path forward for process improvements.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-3">Proposed Agenda</h3>
                <div className="space-y-3">
                  <AgendaItem
                    time="0-15 min"
                    title="Opening & Context Setting"
                    description="Review current state: delays, scrap rates, financial impact. Present AI analysis findings."
                    owner="Meeting Facilitator"
                  />
                  <AgendaItem
                    time="15-35 min"
                    title="Production Bottleneck Discussion"
                    description="Deep dive into assembly line delays, shift patterns, and throughput variance."
                    owner="Production Manager"
                  />
                  <AgendaItem
                    time="35-55 min"
                    title="Maintenance Downtime & Prevention"
                    description="Review unplanned stops, preventive maintenance gaps, and communication protocols."
                    owner="Maintenance Manager"
                  />
                  <AgendaItem
                    time="55-70 min"
                    title="Drawing Revision & Supplier Quality"
                    description="Clarify drawing version control, supplier deviation approval process, and quality tracking."
                    owner="Quality Engineer / Engineering Manager"
                  />
                  <AgendaItem
                    time="70-85 min"
                    title="Financial Impact & Mitigation Options"
                    description="Discuss cost of delays, potential CAPEX needs, and prioritization of improvements."
                    owner="Finance Director / Plant Manager"
                  />
                  <AgendaItem
                    time="85-90 min"
                    title="Decisions & Next Steps"
                    description="Capture decisions, assign action items, schedule follow-ups."
                    owner="Meeting Facilitator"
                  />
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold mb-3">Unresolved Issues to Discuss</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <IssueCard text="Which drawing revision is currently active on shop floor?" priority="high" />
                  <IssueCard text="Who approves supplier drawing deviations?" priority="high" />
                  <IssueCard text="Network infrastructure for real-time data?" priority="medium" />
                  <IssueCard text="Compliance requirements for audit logs?" priority="medium" />
                  <IssueCard text="Target timeline for improvements?" priority="medium" />
                  <IssueCard text="Budget allocation for automation?" priority="high" />
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">AI Rationale for This Meeting</h3>
            <div className="space-y-3">
              <RationaleItem
                icon={AlertCircle}
                text="8 critical questions remain unresolved and require synchronous discussion"
                color="amber"
              />
              <RationaleItem
                icon={Users}
                text="Cross-functional alignment needed between production, maintenance, and quality teams"
                color="cyan"
              />
              <RationaleItem
                icon={Target}
                text="Conflicting priorities detected that require stakeholder negotiation"
                color="purple"
              />
              <RationaleItem
                icon={Calendar}
                text="Scheduling early will accelerate downstream design and implementation phases"
                color="emerald"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Recommended Participants</h3>
            <div className="space-y-3">
              <ParticipantCard name="Sarah Chen" role="Production Manager" department="Manufacturing" required />
              <ParticipantCard name="Mike Torres" role="Maintenance Manager" department="Maintenance" required />
              <ParticipantCard name="Lisa Wang" role="Quality Engineer" department="Quality" required />
              <ParticipantCard name="James Miller" role="Plant Manager" department="Operations" required />
              <ParticipantCard name="David Kim" role="Engineering Manager" department="Engineering" />
              <ParticipantCard name="Rachel Adams" role="Supplier Quality Manager" department="Procurement" />
              <ParticipantCard name="Tom Anderson" role="Finance Director" department="Finance" />
              <ParticipantCard name="Emma Davis" role="IT Manager" department="IT" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Proposed Time Slots</h3>
            <div className="space-y-3">
              <TimeSlot date="Tomorrow" time="10:00 AM - 11:30 AM" availability="7/8 available" recommended />
              <TimeSlot date="Apr 15" time="2:00 PM - 3:30 PM" availability="6/8 available" />
              <TimeSlot date="Apr 16" time="9:00 AM - 10:30 AM" availability="8/8 available" />
              <TimeSlot date="Apr 16" time="1:00 PM - 2:30 PM" availability="5/8 available" />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-white/10">
            <h3 className="text-sm font-semibold mb-4">Alternative Actions</h3>
            <div className="space-y-3">
              <button className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm hover:bg-white/10 transition-all text-left">
                <p className="font-medium mb-1">Skip Meeting</p>
                <p className="text-xs text-muted-foreground">Continue workflow asynchronously with assumptions</p>
              </button>
              <button className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm hover:bg-white/10 transition-all text-left">
                <p className="font-medium mb-1">Schedule Later</p>
                <p className="text-xs text-muted-foreground">Save proposal and schedule at different time</p>
              </button>
              <button className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm hover:bg-white/10 transition-all text-left">
                <p className="font-medium mb-1">Modify Agenda</p>
                <p className="text-xs text-muted-foreground">Customize topics and participants</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AgendaItem({ time, title, description, owner }: any) {
  return (
    <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono text-muted-foreground">{time}</span>
            <span className="text-sm font-medium">{title}</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-2">
        <Users className="w-3 h-3 text-purple-400" />
        <span className="text-xs text-purple-400">{owner}</span>
      </div>
    </div>
  );
}

function IssueCard({ text, priority }: any) {
  const priorityConfig = {
    high: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400' },
    medium: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400' },
  };

  const config = priorityConfig[priority as keyof typeof priorityConfig];

  return (
    <div className={`p-3 rounded-lg ${config.bg} border ${config.border}`}>
      <div className="flex items-start gap-2">
        <AlertCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${config.text}`} />
        <p className="text-sm text-muted-foreground flex-1">{text}</p>
      </div>
    </div>
  );
}

function RationaleItem({ icon: Icon, text, color }: any) {
  const colors = {
    amber: 'text-amber-400',
    cyan: 'text-cyan-400',
    purple: 'text-purple-400',
    emerald: 'text-emerald-400',
  };

  return (
    <div className="flex items-start gap-3 p-3 rounded-lg bg-white/5">
      <Icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${colors[color as keyof typeof colors]}`} />
      <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
    </div>
  );
}

function ParticipantCard({ name, role, department, required }: any) {
  return (
    <div className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-purple-500/30 transition-all">
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <p className="text-sm font-medium">{name}</p>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
        {required && (
          <span className="px-2 py-0.5 rounded-full bg-red-500/20 border border-red-500/30 text-red-400 text-xs">
            Required
          </span>
        )}
      </div>
      <p className="text-xs text-purple-400">{department}</p>
    </div>
  );
}

function TimeSlot({ date, time, availability, recommended }: any) {
  return (
    <button
      className={`
        w-full p-4 rounded-xl border transition-all text-left
        ${recommended
          ? 'bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border-cyan-500/30 hover:from-cyan-500/30 hover:to-purple-500/30'
          : 'bg-white/5 border-white/10 hover:bg-white/10'
        }
      `}
    >
      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="text-sm font-medium">{date}</p>
          <p className="text-xs text-muted-foreground">{time}</p>
        </div>
        {recommended && (
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs">
            Best
          </span>
        )}
      </div>
      <p className="text-xs text-muted-foreground">{availability}</p>
    </button>
  );
}
